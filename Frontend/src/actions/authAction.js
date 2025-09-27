import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAIL, LOGOUT ,LOGIN_DATA} from '../constants/auth';
import AuthService from '../services/authService';

export const loadUserFromStorage = () => (dispatch) => {
  const token = localStorage.getItem('token');
  const id = localStorage.getItem('id');
  const username = localStorage.getItem('username');

  if (token && id && username) {
    dispatch({
      type: LOGIN_DATA,
      payload: {
        id,
        username,
        token,
      },
    });
  }
};

export const login = (username, password) => async (dispatch) => {
  try {
    dispatch({ type: LOGIN_REQUEST });

    const data = await AuthService.login(username, password);

    // save token in localStorag
    
     if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('id', data.id);
      localStorage.setItem('username', data.username);
    }

    // save id and username in Redux state
    dispatch({
      type: LOGIN_SUCCESS,
      payload: {
        id: data.id,
        username: data.username,
        token: data.token,
      },
    });

  } catch (error) {
    dispatch({
      type: LOGIN_FAIL,
      payload: error.response?.data?.message || 'Login failed',
    });
  }
};


export const register = (username, password) => async (dispatch) => {
  try {
    dispatch({ type: LOGIN_REQUEST });

    const data = await AuthService.register(username, password);

    // save token if returned from backend
    
     if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('id', data.id);
      localStorage.setItem('username', data.username);
    }
    dispatch({
      type: LOGIN_SUCCESS,
      payload: {
        id: data.id,
        username: data.username,
        token: data.token,
      },
    });

  } catch (error) {
    dispatch({
      type: LOGIN_FAIL,
      payload: error.response?.data?.message || 'Registration failed',
    });
  }
};

export const logout = () => (dispatch) => {
  AuthService.logout();
  dispatch({ type: LOGOUT });
};

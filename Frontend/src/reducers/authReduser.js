import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAIL, LOGOUT, LOGIN_DATA } from '../constants/auth';

const initialState = {
  loading: false,
  id: null,
  username: null,
  token: localStorage.getItem('token') || null,
  error: null,
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        id: action.payload.id,
        username: action.payload.username,
        token: action.payload.token,
      };
    case LOGIN_FAIL:
      return { ...state, loading: false, error: action.payload };
    case LOGOUT:
      return { ...state, id: null, username: null, token: null, error: null };
    case LOGIN_DATA:
      return {
        ...state,
        loading: false,
        id: action.payload.id,
        username: action.payload.username,
        token: action.payload.token,
      };
    default:
      return state;
  }
};

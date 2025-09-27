import axios from 'axios';

const API_URL = 'http://localhost:5000'; // your backend URL

const AuthService = {
  // login function
  register: async (username, password) => {
    const response = await axios.post(`${API_URL}/api/users/register`, { username, password });
    //  console.log(response.data)
    return response.data; 
   // backend can return id, username, token
  },

  login: async (username, password) => {
    const response = await axios.post(`${API_URL}/api/users/login`, { username, password });
    return response.data; // contains token
    
  },

  // logout function
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('id');
    localStorage.removeItem('username');
  }
};

export default AuthService;


import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import uiReducer from "./reducers/uiReducer.js"
import { authReducer } from './reducers/authReduser.js';

const rootReducer = combineReducers({
   ui: uiReducer,
   auth:authReducer,
});

const middleware = [thunk];
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(...middleware))
);
export default store;
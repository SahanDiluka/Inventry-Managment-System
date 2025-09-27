import { UI_TOGGLE_DARK } from "../constants/ui";

const initialState = {
  darkMode: false, 
};

export default function uiReducer(state = initialState, action) {
  switch (action.type) {
    case UI_TOGGLE_DARK:
      return {
        ...state,
        darkMode: !state.darkMode,
      };

    default:
      return state;
  }
}

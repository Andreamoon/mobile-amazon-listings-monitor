import { combineReducers } from "redux";
import {
  localized,
  checkCurrentLocaleEpic,
  loadLocaleEpic,
  loadToken,
} from "ssw-reducers";
interface AuthState {
  isAuthenticated: boolean;
  user: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

type AuthAction =
  | { type: "AUTH_LOGIN_SUCCESS"; payload: string }
  | { type: "AUTH_LOGOUT" };

function authReducer(
  state: AuthState = initialState,
  action: AuthAction,
): AuthState {
  switch (action.type) {
    case "AUTH_LOGIN_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };

    case "AUTH_LOGOUT":
      return initialState;

    default:
      return state;
  }
}

export const rootReducer = combineReducers({
  auth: authReducer,
  localized,
  loadToken,
});

export type RootState = ReturnType<typeof rootReducer>;

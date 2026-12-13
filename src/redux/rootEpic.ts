import { combineEpics, ofType } from "redux-observable";
import { map } from "rxjs/operators";
import type { Epic } from "redux-observable";
import type { UnknownAction } from "redux";

const authEpic: Epic<UnknownAction, UnknownAction> = (action$) =>
  action$.pipe(
    ofType("AUTH_LOGIN_REQUEST"),
    map((action) => ({
      type: "AUTH_LOGIN_SUCCESS",
      payload: String(
        (action as UnknownAction & { payload?: string }).payload ?? "",
      ),
    })),
  );

export const rootEpic = combineEpics(authEpic);

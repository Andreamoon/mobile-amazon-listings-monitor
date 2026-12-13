import { applyMiddleware, legacy_createStore as createStore } from "redux";
import { createEpicMiddleware } from "redux-observable";

import { rootReducer } from "./rootReducer";
import { rootEpic } from "./rootEpic";
import { createLogger } from "redux-logger";

const epicMiddleware = createEpicMiddleware<any, any, any, any>();

const logger = createLogger({
  collapsed: true,
  duration: true,
  timestamp: true,
});
export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(epicMiddleware, logger),
);

epicMiddleware.run(rootEpic);

export type AppDispatch = typeof store.dispatch;

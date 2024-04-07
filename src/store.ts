import { createStore, applyMiddleware, UnknownAction } from "redux";

import rootReducer from "./reducers";
import { thunk, ThunkAction } from "redux-thunk";

import { composeWithDevTools } from "@redux-devtools/extension";

const composedEnchancer = composeWithDevTools(applyMiddleware(thunk));
const store = createStore(rootReducer, composedEnchancer);

export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType> = ThunkAction<
  ReturnType,
  RootState,
  undefined,
  UnknownAction
>;

export type RootState = ReturnType<typeof store.getState>;

export default store;

import {combineReducers} from "redux";
import {userReducer} from "./userReducer.ts";
import {todoReducer} from "./todoReducer.ts";
import {cashReducer} from "./cashReducer.ts";


export const rootReducer = combineReducers({
  user: userReducer,
  todo: todoReducer,
  cash: cashReducer,
})

export type RootState = ReturnType<typeof rootReducer>;
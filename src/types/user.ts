export interface UserState {
  users: any[],
  loading: boolean,
  error: string | null,
}

// @ts-ignore
export enum UserActionTypes {
  FETCH_USERS_SUCCESS = "FETCH_USERS_SUCCESS",
  FETCH_USERS_ERROR = "FETCH_USERS_ERROR",
  FETCH_USERS = "FETCH_USERS",
}

interface FetchUserAction {
  type: UserActionTypes.FETCH_USERS
}

interface FetchUserSuccessAction {
  type: UserActionTypes.FETCH_USERS_SUCCESS
  payload: any[]
}

interface FetchUserErrorAction {
  type: UserActionTypes.FETCH_USERS_ERROR
  payload: string;
}

export type UserAction = FetchUserAction | FetchUserSuccessAction | FetchUserErrorAction
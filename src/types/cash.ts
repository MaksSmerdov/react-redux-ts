export interface CashState {
  cash: number,
  isShow: boolean,
}

// @ts-ignore
export enum CashActionType {
  SET_CASH = "SET_CASH",
  GET_CASH = "GET_CASH",
  TOGGLE_CASH_SHOW = "TOGGLE_CASH_SHOW",
}

interface SetCashType {
  type: CashActionType.SET_CASH,
  payload: number,
}

interface GetCashType {
  type: CashActionType.GET_CASH,
  payload: number,
}

interface ToggleCashType {
  type: CashActionType.TOGGLE_CASH_SHOW,
}

export type CashAction = SetCashType
  | GetCashType
  | ToggleCashType
import {CashActionType} from "../../types/cash.ts";

export const addCash = (cash: number) => {
  return {type: CashActionType.GET_CASH, payload: cash}
}

export const removeCash = (cash: number) => {
  return {type: CashActionType.SET_CASH, payload: cash}
}

export const toggleCash = () => {
  return {type: CashActionType.TOGGLE_CASH_SHOW}
}
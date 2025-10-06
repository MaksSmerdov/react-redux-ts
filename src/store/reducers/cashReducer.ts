import {type CashAction, CashActionType, type CashState} from "../../types/cash.ts";

const initState: CashState = {
  cash: 0,
  isShow: false,
}

export const cashReducer = (state = initState, action: CashAction): CashState => {
  switch (action.type) {
    case CashActionType.GET_CASH:
      return {...state, cash: state.cash + action.payload};
    case CashActionType.SET_CASH:
      return {...state, cash: state.cash - action.payload};
    case CashActionType.TOGGLE_CASH_SHOW:
      return {...state, isShow: !state.isShow};
    default:
      return state;
  }
}
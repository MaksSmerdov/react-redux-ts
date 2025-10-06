import * as UserActionCreators from './user.ts'
import * as TodoActionCreators from './todo.ts'
import * as CashActionCreators from './cash.ts'

export default {
  ...UserActionCreators,
  ...TodoActionCreators,
  ...CashActionCreators,
}
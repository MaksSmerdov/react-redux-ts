import * as React from "react";
import {useTypedSelector} from "../hooks/useTypedSelector.ts";
import {useActions} from "../hooks/useActions.ts";

const CashList: React.FC = () => {
  const {cash, isShow} = useTypedSelector(state => state.cash)
  const {addCash, removeCash, toggleCash} = useActions()

  return (
    <div>
      {isShow ?
        <div>
          <span>{cash}</span>
          <button onClick={() => addCash(Number(prompt()))}>Добавить</button>
          <button onClick={() => removeCash(Number(prompt()))}>Снять</button>
        </div>
        :
        <span>Счет скрыт</span>
      }
      <div>
        <button onClick={() => toggleCash()}>{isShow ? 'Скрыть' : 'Показать'}</button>
      </div>
    </div>
  )
}

export default CashList
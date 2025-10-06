import './App.css'
import UserList from "./components/UserList.tsx";
import TodoList from "./components/TodoList.tsx";
import CashList from "./components/CashList.tsx";

function App() {

  return (
    <div>
      <UserList/>
      <hr/>
      <TodoList/>
      <hr/>
      <CashList/>
    </div>
  )
}

export default App

import * as React from "react";
import {useTypedSelector} from "../hooks/useTypedSelector.ts";
import {useActions} from "../hooks/useActions.ts";
import {useEffect} from "react";

const TodoList: React.FC = () => {
  const {todos, limit, page, loading, error} = useTypedSelector(state => state.todo)
  const {fetchTodo, setTodoPage} = useActions()

  const pages = [1, 2, 3, 4, 5]

  useEffect(() => {
    fetchTodo(page, limit);
  }, [page]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error...</p>;

  return (
    <div>
      {todos.map((todo) =>
        <div key={todo.id}>{todo.id} - {todo.title}</div>
      )}
      <div style={{display: 'flex', justifyContent: 'center'}}>
        {pages.map((p) =>
          <div key={p} onClick={() => setTodoPage(p)}
               style={{border: p === page ? '2px solid green' : '1px solid grey', padding: '10px'}}>
            {p}
          </div>
        )}
      </div>
    </div>
  )
}

export default TodoList
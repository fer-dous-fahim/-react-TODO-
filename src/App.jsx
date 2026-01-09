import React from 'react';

import { useState } from "react";
import initialTodo from "./data/initialTodo";
import generateNextId from "./utils/generateNextId";
import AddTodo from './TodoList/AddTodo';
import TodoList from './TodoList/TodoList';

function App() {

   const [todos, setTodos] = useState(initialTodo);

    const handleChangeTodo = (ChangeTodo) => {
        const newTodos = todos.map((todo) => {
            if (todo.id === ChangeTodo.id) {
                return {
                    ...todo,
                    title: ChangeTodo.title,
                    done: ChangeTodo.done,
                };
            } else {
                return todo;
            }
        })
        setTodos(newTodos);
    }

    const handleDeleteTodo = (todoId) => {
        const newTodos = todos.filter((todo) => {
            return todo.id !== todoId;
        })
        setTodos(newTodos);
    }
    
    const handleAddTodo = (addTodo) => {
        const newTodos = [
            ...todos,
            {
                id: generateNextId(todos),
                title: addTodo,
                done: false,
            }
        ]
        setTodos(newTodos);
    }

  return (
    <>
      <AddTodo onAddTodo={handleAddTodo} />
      <TodoList 
      todos= {todos}
      onChangeTodo= {handleChangeTodo}
      onDeleteTodo= {handleDeleteTodo}
      />
    </>
  )
}

export default App;

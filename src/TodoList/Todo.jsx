import React, { useState } from 'react';

export default function Todo({ todo, onChangeTodo, onDeleteTodo }) {
    const [isEditing, setIsEditing] = useState(false);

    const todoEditing = isEditing ? ( <>
        <input
        type="text"
        value={todo.title}
        onChange={(e) => onChangeTodo(
          {
            ...todo,
            title: e.target.value,
            done: todo.done,
          }
        )}
      />
        <button type="button" onClick={() => setIsEditing(false)}>Save</button>
        
    </> ) : (
    <>
        {todo.title}
        <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
    </> );

    return (
        <div>
            <input type="checkbox" 
            checked={todo.done}
            onChange={(e) => onChangeTodo(
              {
                ...todo,
                done: e.target.checked,
              }
            )}
            />
            {todoEditing}
            <button type="button" 
            onClick={() => {
              onDeleteTodo(todo.id)
            }}
            >Delete</button>
        </div>
    );
}

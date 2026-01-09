import { useState } from "react";

export default function AddTodo({onAddTodo}) {
  const [title, setTitle] = useState("");

    return (
    <div>
      <h2>Simple Todo App</h2>
      <input type="text" 
      placeholder="Add Task" 
      value={title} 
      onChange={(e) => setTitle(e.target.value)} />
      <button onClick={() => onAddTodo(title)}>Add</button>
    </div>
  )
}
import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("todo");

    if (name.trim() === "") return;
    setTodos([...todos, name]);
    e.target.reset();
  };

  const removeTodo = (indexToRemove) => {
    setTodos(todos.filter((_, index) => index !== indexToRemove));
  };

  return (
    <main className="container">
      <h1>Todo List</h1>
      <form onSubmit={addTodo} className="todo-form">
        <input placeholder='Add todo' name='todo' className="todo-input" />
        <button type='submit' className="add-btn">Add</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            <span>{todo}</span>
            <button onClick={() => removeTodo(index)} className="remove-btn">X</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;

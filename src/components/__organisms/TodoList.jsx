import { useState, useEffect } from "react";
import Input from "../__atoms/Input";
import TodoItem from "../__molecules/TodoItem";
import "./TodoList.scss";

import flowers from "../../assets/flowers.png";
import plus from "../../assets/plus.png";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    function updateTime() {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();

      if (minutes < 10) {
        minutes = "0" + minutes;
      }

      setTime(hours + ":" + minutes);
    }

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  function addTodo() {
    if (inputValue === "") return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }


  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  return (
    <div className="todo-card">
      <div className="top-image">
        <img src={flowers} alt="" />
        <div className="time">
          <p>{time}</p>
        </div>
      </div>

      <div className="add-section">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className="plus-btn" onClick={addTodo}>
          <img src={plus} alt="" />
        </button>
      </div>

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
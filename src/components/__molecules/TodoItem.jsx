import "./TodoItem.scss";
import arrow from "../../assets/arrow.png";
import thrash from "../../assets/thrash.png";

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  return (
    <div className="todo-item">
      <div className="left">
        <img
          src={arrow}
          alt=""
          className={todo.completed ? "done" : ""}
          onClick={() => toggleTodo(todo.id)}
        />
        <span className={todo.completed ? "completed" : ""}>
          {todo.text}
        </span>
      </div>

      <img
        src={thrash}
        alt=""
        className="trash"
        onClick={() => deleteTodo(todo.id)}
      />
    </div>
  );
}

export default TodoItem;
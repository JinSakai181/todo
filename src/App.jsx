import TodoList from "./components/__organisms/TodoList";
import "./App.scss";

function App() {
  return (
    <div className="app">
      <h1 className="title">Todo</h1>
      <TodoList />
    </div>
  );
}

export default App;
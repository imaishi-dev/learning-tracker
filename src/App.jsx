import { useEffect, useReducer } from "react";
import Form from "./components/Form";
import TodoList from "./components/TodoList";
import todoApi from "./components/api/Api";

const todoReducer = (state, action) => {
  switch (action.type) {
    case "todo/init":
      return action.payload;
    case "todo/add":
      return [...state, action.payload];
    case "todo/delete":
      return state.filter((todo) => {
        return todo.id !== action.payload.id;
      });

    default:
      throw new Error("不明なactionです");
  }
};

const App = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  useEffect(() => {
    todoApi.getAll().then((todos) => {
      dispatch({
        type: "todo/init",
        payload: todos,
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">英語学習トラッカー</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <Form todos={todos} dispatch={dispatch} />
          <TodoList todos={todos} dispatch={dispatch} />
        </div>
      </div>
    </div>
  );
};

export default App;

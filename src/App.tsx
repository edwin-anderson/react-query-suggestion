import { Routes, Route } from "react-router-dom";
import LoginPage from "./features/auth/LoginPage";
import TodoList from "./features/todos/TodoList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/todos" element={<TodoList />} />
    </Routes>
  );
}

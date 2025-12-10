import { useGetTodos } from "./hooks";

export default function TodoList() {
  const { todos, isFetching, error } = useGetTodos({
    page: 1,
    limit: 10,
  });

  if (isFetching) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading todos: {error.message}</div>;
  }

  return (
    <div>
      <h1>Todo List</h1>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

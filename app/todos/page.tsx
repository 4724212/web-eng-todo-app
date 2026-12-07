import { todos } from "@/lib/todos-data";
import { AddTodoForm } from "./components/AddTodoForm";
import { TodoList } from "./components/TodoList";

export default function TodosPage() {
  return (
    <main>
      <h1>TODO</h1>
      <AddTodoForm />
      <TodoList todos={todos} />
    </main>
  );
}

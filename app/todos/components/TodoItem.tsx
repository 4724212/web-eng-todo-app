import type { Todo } from "@/lib/types";
import { ToggleButton } from "./ToggleButton";

type TodoItemProps = { todo: Todo };

export function TodoItem({ todo }: TodoItemProps) {
  return (
    <li>
      <span>{todo.title}：{todo.completed ? "完了" : "未完了"}</span>
      <ToggleButton id={todo.id} completed={todo.completed} />
    </li>
  );
}

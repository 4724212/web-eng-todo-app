"use client";

import { useState } from "react";

type AddTodoFormProps = { onAdd: (title: string) => Promise<void> };

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [title, setTitle] = useState<string>("");
  const [error, setError] = useState<string>("");
  return (
    <form onSubmit={async (event) => {
      event.preventDefault();
      setError("");
      try {
        await onAdd(title);
        setTitle("");
      } catch {
        setError("追加できなかった");
      }
    }}>
      <label>新しいTODO
        <input value={title} required
          onChange={(event) => setTitle(event.target.value)} />
      </label>
      <button type="submit">追加</button>
      {error && <p>{error}</p>}
    </form>
  );
}

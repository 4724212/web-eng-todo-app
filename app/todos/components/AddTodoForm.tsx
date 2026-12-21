"use client";

import { useState } from "react";

export function AddTodoForm() {
  const [title, setTitle] = useState<string>("");
  return (
    <section>
      <label>新しいTODO
        <input value={title} disabled
          onChange={(event) => setTitle(event.target.value)} />
      </label>
      <p>TODOの追加は課題で実装する。</p>
    </section>
  );
}

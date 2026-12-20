"use client";

import { useState } from "react";

export function AddTodoForm() {
  const [title, setTitle] = useState<string>("");

  return (
    <section>
      <label>新しいTODO
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <p>入力中：{title}</p>
      <p>追加は第13回の課題で実装する。</p>
    </section>
  );
}

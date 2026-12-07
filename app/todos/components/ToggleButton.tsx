"use client";

type ToggleButtonProps = {
  id: number;
  completed: boolean;
};

export function ToggleButton({ id, completed }: ToggleButtonProps) {
  const label = completed ? "未完了に戻す" : "完了にする";

  return (
    <button type="button" onClick={() => console.log(id)}>
      {label}
    </button>
  );
}

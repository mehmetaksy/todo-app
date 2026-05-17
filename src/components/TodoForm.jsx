import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError(true);
      return;
    }
    onAdd(text);
    setText("");
    setError(false);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError(false);
          }}
          placeholder="What needs to be done?"
          aria-label="New task"
          className={`flex-1 px-4 py-3 rounded-xl border text-sm font-medium
            bg-white placeholder-slate-400 text-slate-800
            outline-none transition-all duration-200
            focus:ring-2 focus:ring-violet-400 focus:border-violet-400
            ${error ? "border-red-400 ring-2 ring-red-200" : "border-slate-200"}`}
        />
        <button
          type="submit"
          className="px-5 py-3 bg-violet-600 hover:bg-violet-700 active:bg-violet-800
            text-white text-sm font-semibold rounded-xl transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2"
        >
          Add Task
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500 pl-1">
          Task cannot be empty. Please type something.
        </p>
      )}
    </form>
  );
}

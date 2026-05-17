import { useState, useRef, useEffect } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  // Focus the edit input as soon as it appears
  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  function handleEditSubmit() {
    if (!editText.trim()) {
      // Revert to original if user clears the field
      setEditText(todo.text);
    } else {
      onEdit(todo.id, editText);
    }
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleEditSubmit();
    if (e.key === "Escape") {
      setEditText(todo.text); // cancel edit
      setIsEditing(false);
    }
  }

  return (
    <li
      className={`group flex items-center gap-3 px-4 py-3 bg-white rounded-xl border
        transition-all duration-200
        ${todo.completed ? "border-slate-100 opacity-70" : "border-slate-200 hover:border-violet-200 hover:shadow-sm"}`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "Mark as active" : "Mark as completed"}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center
          transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-violet-400
          ${todo.completed
            ? "bg-emerald-500 border-emerald-500 text-white"
            : "border-slate-300 hover:border-violet-400"
          }`}
      >
        {todo.completed && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Task text or edit input */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={handleKeyDown}
            className="w-full text-sm text-slate-800 bg-slate-50 border border-violet-300
              rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-violet-400"
          />
        ) : (
          <span
            className={`block text-sm truncate transition-all duration-200
              ${todo.completed ? "line-through text-slate-400" : "text-slate-700"}`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Action buttons — visible on hover (or always on touch devices) */}
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
        {!todo.completed && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            aria-label="Edit task"
            title="Edit"
            className="p-1.5 text-slate-400 hover:text-violet-600 hover:bg-violet-50
              rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-violet-400"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2.414a2 2 0 01.586-1.414z" />
            </svg>
          </button>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          aria-label="Delete task"
          title="Delete"
          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50
            rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </li>
  );
}

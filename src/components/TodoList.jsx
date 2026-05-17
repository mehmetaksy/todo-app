import TodoItem from "./TodoItem";

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return <EmptyState filter={filter} />;
  }

  return (
    <ul className="flex flex-col gap-2 todo-scroll overflow-y-auto max-h-[420px] pr-0.5">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

function EmptyState({ filter }) {
  const messages = {
    all: { emoji: "✅", text: "No tasks yet. Add one above!" },
    active: { emoji: "🎉", text: "No active tasks. You're all caught up!" },
    completed: { emoji: "📋", text: "No completed tasks yet." },
  };

  const { emoji, text } = messages[filter] ?? messages.all;

  return (
    <div className="flex flex-col items-center justify-center py-14 text-slate-400 gap-3">
      <span className="text-4xl" role="img" aria-hidden>
        {emoji}
      </span>
      <p className="text-sm font-medium">{text}</p>
    </div>
  );
}

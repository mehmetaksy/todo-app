import { useTodos } from "./hooks/useTodos";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import TodoStats from "./components/TodoStats";

export default function App() {
  const {
    todos,
    filter,
    setFilter,
    stats,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-slate-50 to-emerald-50 flex items-start justify-center pt-16 pb-12 px-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight mb-1">
            My Tasks
          </h1>
          <p className="text-slate-500 text-sm">Stay focused, one task at a time.</p>
        </header>

        {/* Main card */}
        <main className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 p-6">
          <TodoForm onAdd={addTodo} />
          <TodoStats stats={stats} onClearCompleted={clearCompleted} />
          <TodoFilters current={filter} onChange={setFilter} />
          <TodoList
            todos={todos}
            filter={filter}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </main>

        {/* Footer */}
        <footer className="mt-6 text-center text-xs text-slate-400">
          Tasks are saved automatically in your browser.
        </footer>
      </div>
    </div>
  );
}

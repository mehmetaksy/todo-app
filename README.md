# TodoApp

A clean, modern, and fully responsive To-Do web application built with React and Vite. Designed as a portfolio project to demonstrate component-based architecture, custom React hooks, and local data persistence.

---

## Features

- **Add tasks** — Type and submit to instantly add a new task
- **Complete tasks** — Click the circle to toggle completion
- **Edit tasks** — Click the pencil icon to rename any active task (Enter to save, Escape to cancel)
- **Delete tasks** — Remove any task with the trash icon
- **Filter tasks** — Switch between All, Active, and Completed views
- **Clear completed** — Remove all completed tasks at once
- **Task counters** — Live counts for total, active, and completed tasks
- **Persistent storage** — All tasks are saved to localStorage and survive page refreshes
- **Input validation** — Empty or whitespace-only tasks are rejected with a helpful message
- **Responsive design** — Works on mobile, tablet, and desktop

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI component library |
| [Vite](https://vitejs.dev/) | Build tool and dev server |
| [Tailwind CSS v3](https://tailwindcss.com/) | Utility-first styling |
| JavaScript (ES2022) | Application logic |
| localStorage | Client-side data persistence |

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/todo-app.git
cd todo-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

The output goes into the `dist/` folder, ready to deploy to GitHub Pages, Vercel, or Netlify.

---

## Project Structure

```
todo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx      # Input form for adding new tasks
│   │   ├── TodoList.jsx      # Renders the task list or empty state
│   │   ├── TodoItem.jsx      # Single task row with toggle/edit/delete
│   │   ├── TodoFilters.jsx   # All / Active / Completed tab bar
│   │   └── TodoStats.jsx     # Counters and "Clear completed" button
│   ├── hooks/
│   │   └── useTodos.js       # Custom hook — all state logic + localStorage sync
│   ├── App.jsx               # Root component, composes everything
│   ├── main.jsx              # React DOM entry point
│   └── index.css             # Tailwind directives + global styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Usage

| Action | How |
|---|---|
| Add a task | Type in the input and press **Enter** or click **Add Task** |
| Complete a task | Click the **circle** on the left |
| Edit a task | Hover over a task and click the **pencil** icon |
| Delete a task | Hover over a task and click the **trash** icon |
| Filter tasks | Click **All**, **Active**, or **Completed** |
| Clear done tasks | Click **Clear completed** (appears when tasks are done) |

---

## Possible Future Improvements

- Drag-and-drop reordering of tasks
- Due dates and priority levels
- Dark mode toggle
- Task categories / tags
- Cloud sync with a backend API
- Smooth add/delete animations
- PWA support for offline use

---

## License

MIT — free to use, modify, and share.

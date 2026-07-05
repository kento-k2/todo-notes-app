# DevFlow | Premium To-Do & Notes Dashboard

A highly responsive, visual, and modern single-page dashboard featuring a **To-Do Planner** and an **Idea Organizer** (Notes App) built using **React.js** and **Advanced JavaScript (ES6+)**.

Developed as a Week 04 Minor Project under learning objectives for component-based architecture, state management, and React hooks.

**Creator/Developer**: Ketan Bhoye

---

## 🚀 Project Overview

**DevFlow** integrates two essential productivity utilities into a single premium interface:
1. **To-Do App**: Task management featuring status filtering, inline editing, and color-coded due-date badges (overdue, due today, upcoming).
2. **Notes App**: Visual idea canvas with note cards featuring custom backgrounds (Google Keep style), category labeling (Work, Personal, Idea, Study, Other), timestamps (Created/Edited), and note pinning.

A cohesive **Workspace Dashboard** aggregates statistics (completion rates, urgent tasks, category distribution) and provides links and recent activity logs.

---

## ✨ Features Implemented

### 1. Workspace Dashboard (Overview)
- **Task Completion Progress**: A visual bar showing the percentage of completed tasks.
- **Notes Summary**: Aggregates notes count and tags category-wise.
- **Urgency Detector**: Identifies overdue tasks and tasks due today.
- **Quick Links**: Access tools directly from the dashboard view.

### 2. Project 1: To-Do App
- **Create & Add Tasks**: Fill title and assign optional due dates.
- **Mark Status**: Simple custom checkboxes toggling between Completed and Pending.
- **Delete Tasks**: Remove items instantly from the list.
- **Inline Editing**: Modifies task title and due date within the list (supports Enter to save and Escape to cancel).
- **Due Date Badges**: Color-coded date warnings:
  - 🔴 **Overdue**: Due date is in the past.
  - 🟡 **Due Today**: Due date is today.
  - 🟢 **Upcoming**: Due date is in the future.
- **Task Filtering**: Toggle list view between *All*, *Pending*, and *Completed*.
- **Data Persistence**: Synced with browser `localStorage`.

### 3. Project 2: Notes App
- **Google Keep-Style Input**: A collapsible creation bar that expands on focus to select title, content, category, and background color.
- **Note Editing Modal**: Modify titles, content, categories, and colors in a visual modal overlay.
- **Delete Notes**: Remove notes permanently.
- **Color Selection**: Choose from 6 different color themes for notes (Default, Blue, Green, Yellow, Purple, Red).
- **Categories**: Label notes as *Work*, *Personal*, *Idea*, *Study*, or *Other*.
- **Note Pinning**: Pin crucial notes so they sit in a dedicated "Pinned Notes" section at the top.
- **Search Functionality**: Instantly filter notes by typing a query matching their title, description, or category.
- **Timestamps**: Indicates "Created at" or "Edited at" date/time.
- **Data Persistence**: Synced with browser `localStorage`.

### 4. Extra Core Features
- **Dark Mode / Light Mode**: Beautiful custom transition toggle using CSS variables (Dark mode is default for a premium appearance).
- **Responsive Layout**: Designed with fluid CSS flexbox/grid layout and media queries. Works on mobile, tablet, and desktop screens. Collapsible sidebar on mobile viewports.

---

## 🛠️ Technologies Used

### Frontend & Core:
- **React 18** (Functional Components, Hooks)
- **Vite** (Build Tool & Development Server)
- **JavaScript (ES6+)**
- **Vanilla CSS** (Custom CSS variables, Glassmorphism, animations)
- **Lucide React** (Vector icons library)

### React Hooks Demonstrated:
- `useState`: Manages current view, lists, filters, toggles, form entries, modal states.
- `useEffect`: Manages local storage synchronization and sets dark mode styling.

### JavaScript Concepts Demonstrated:
- **ES6+ Features**: Arrow Functions, Template Literals, Destructuring, Spread Operator, Let & Const.
- **Array Methods**: `map()`, `filter()`, `reduce()`.
- **Object Manipulation**: Direct property updates, object copying using spread (`{...object}`).

---

## 📁 Project Structure

```
todo-notes-app/
├── public/
│   └── vite.svg           # Application logo icon
├── src/
│   ├── assets/            # Project static assets
│   ├── components/
│   │   ├── Dashboard.jsx  # Productivity metrics & urgent alerts
│   │   ├── Sidebar.jsx    # Sidebar navigation & Creator branding
│   │   ├── TodoApp.jsx    # To-Do App core interface
│   │   ├── TodoItem.jsx   # Individual task row with inline editing
│   │   ├── NotesApp.jsx   # Notes App grid canvas & editing modal
│   │   └── NoteCard.jsx   # Note card component with theme templates
│   ├── App.jsx            # Main app shell, themes, state coordinator
│   ├── App.css            # Cleared default CSS file
│   ├── index.css          # Premium style guide and animation declarations
│   └── main.jsx           # Entrypoint mounting App component
├── index.html             # Page shell with meta descriptions & Google Fonts
├── package.json           # Scripts and dependency versions
├── vite.config.js         # Development devServer config
└── README.md              # Project documentation
```

---

## 💻 Setup Instructions

To run this project locally, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 16 or higher recommended).

### Installation

1. **Navigate to the project folder**:
   ```bash
   cd todo-notes-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Open in your browser**:
   Click on the local address printed by Vite in your terminal (usually `http://localhost:5173`).

---

## 🏗️ Production Build

To compile a production bundle:
```bash
npm run build
```
This output is saved to the `dist/` directory, optimized and ready for hosting on GitHub Pages, Netlify, or Vercel.

---

*Developed by **Ketan Bhoye** for Web Development Module Week 04 Minor Project.*

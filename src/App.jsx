import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="site">
      <header className="topbar">
        <div className="brand">
          <div className="logo">TM</div>
          <div>
            <h1 className="brandTitle">Task Management Dashboard</h1>
            <p className="brandTag">Search • Filter • Prioritize • Finish</p>
          </div>
        </div>

        <nav className="nav">
          <a className="navLink active" href="#dashboard">Dashboard</a>
          <a className="navLink" href="#tasks">Tasks</a>
          <a className="navLink" href="#tips">Tips</a>
        </nav>
      </header>

      <section className="hero" id="dashboard">
        <div className="heroText">
          <h2>Stay on top of your work</h2>
          <p>
            Manage tasks with priorities, due dates, editing, filters, search, and persistent storage.
            Everything is built using functional components and React Hooks only.
          </p>
          <div className="heroBadges">
            <span className="badge">React Hooks</span>
            <span className="badge">localStorage</span>
            <span className="badge">Search & Filters</span>
            <span className="badge">Editable Tasks</span>
          </div>
        </div>

        <div className="heroCard" id="tips">
          <h3>Quick tips</h3>
          <ul>
            <li>Use <b>High</b> priority for urgent tasks</li>
            <li>Add a <b>Due Date</b> to sort by deadlines</li>
            <li>Use filters to focus on Pending tasks</li>
            <li>Clear completed tasks to keep the list clean</li>
          </ul>
        </div>
      </section>

      <Dashboard />

      <footer className="footer">
        <p>© {new Date().getFullYear()} Task Dashboard • Built with React</p>
      </footer>
    </div>
  );
}

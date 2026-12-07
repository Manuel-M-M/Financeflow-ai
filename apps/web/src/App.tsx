export function App() {
  return (
    <main className="app-shell">
      <header>
        <p className="eyebrow">Personal finance workspace</p>
        <h1>FinanceFlow AI</h1>
        <p className="introduction">
          A clearer view of your finances starts with trustworthy foundations.
        </p>
      </header>

      <section
        className="project-status"
        aria-labelledby="project-status-title"
      >
        <p className="stage">In development · Engineering foundation</p>
        <h2 id="project-status-title">Building the foundation</h2>
        <p>
          This initial release establishes the web application and its quality
          checks. Financial features are not available yet.
        </p>
        <p>
          Bank imports, account storage, financial dashboards, and the AI
          copilot are planned for later milestones.
        </p>
      </section>

      <footer>
        <p>This version does not collect or store financial information.</p>
      </footer>
    </main>
  );
}

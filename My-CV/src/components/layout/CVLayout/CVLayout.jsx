import './CVLayout.css';

export default function CVLayout({ sidebar, mainContent }) {
  return (
    <div className="cv-container">
      <aside className="sidebar">
        {sidebar}
      </aside>
      <main className="main-content">
        {mainContent}
      </main>
    </div>
  );
}
// src/components/Header/Header.jsx
import './Header.css'; // Đừng quên tạo file css này

export default function Header() {
  return (
    <header className="header-container">
      <div className="logo">
        <h2>Võ Công Trí</h2>
      </div>
      <nav>
        <ul className="nav-links">
          <li><a href="#about">Về tôi</a></li>
          <li><a href="#experience">Dự án</a></li>
          <li><a href="#contact">Liên hệ</a></li>
        </ul>
      </nav>
    </header>
  );
}
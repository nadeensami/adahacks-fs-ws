import '../styles/header.css';

export default function Header() {
  return (
    <header>
      <nav className="nav">
        <h1>ns.</h1>
        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="4" width="6" height="6" rx="1.5" fill="#5CC8FF" />
            <rect x="14" y="4" width="6" height="6" rx="1.5" stroke="#7EE787" />
            <rect x="4" y="14" width="6" height="6" rx="1.5" stroke="#FFCC66" />
            <rect x="14" y="14" width="6" height="6" rx="1.5" fill="#243345" stroke="#5CC8FF" />
          </svg>
        </span>
        <span>Project Hub</span>
      </div>
      <ul>
        <li><a href="#projects">Browse projects</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;

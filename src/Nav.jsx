function Navbar({ items }) {
  return (
    <header className="navbar">
      <h1 className="logo">GOPI</h1>

      <nav className="nav-link">
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a href={item.link}>{item.name}</a>
            </li>
          ))}
        </ul>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}
    

export default Navbar;


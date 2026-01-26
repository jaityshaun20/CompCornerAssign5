import './Header.css';

function Header({ cartCount }) {
  return (
    <header className="app-header">
      <h1 className="logo">dinoTech</h1>

      <nav className="nav-menu">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link">Explore</a>
        <a href="#" className="nav-link">Messages</a>
        <a href="#" className="nav-link">Profile</a>
      </nav>

      <div className="header-actions">
        <div className="cart-container">
          <span className="cart-icon">🛒</span>
          <span className="cart-badge">{cartCount}</span>
        </div>

        <button className="post-btn">New Post</button>
      </div>
    </header>
  );
}

export default Header;
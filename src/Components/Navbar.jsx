function Navbar({ currentPage, onNavigate, user, onLogout }) {
  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    onNavigate('home', sectionId);
  };

  return (
    <nav className="navbar">
      <a
        href="#home"
        className="nav-brand"
        onClick={(e) => handleSectionClick(e, 'home')}
      >
        My Website
      </a>

      <div className="nav-links">
        <a
          href="#home"
          className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
          onClick={(e) => handleSectionClick(e, 'home')}
        >
          Home
        </a>
        <a
          href="#about"
          className="nav-link"
          onClick={(e) => handleSectionClick(e, 'about')}
        >
          About
        </a>
        <a
          href="#contact"
          className="nav-link"
          onClick={(e) => handleSectionClick(e, 'contact')}
        >
          Contact
        </a>

        {user ? (
          <div className="nav-user">
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt={user.name || 'User'}
                className="nav-user-avatar"
                referrerPolicy="no-referrer"
              />
            )}
            <span className="nav-user-email">{user.name || user.email}</span>
            <button
              type="button"
              className="nav-login-btn"
              onClick={onLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={
              currentPage === 'login' ? 'nav-login-btn active' : 'nav-login-btn'
            }
            onClick={() => onNavigate('login')}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

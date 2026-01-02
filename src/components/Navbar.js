function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-sm">
      <div className="container">

        {/* Brand Logo */}
<a className="navbar-brand" href="#Home">
  <img
    src="/logo.png"
    alt="Portfolio Logo"
    className="navbar-logo"
  />
</a>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link" href="#Home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#About">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#Education">Education</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#Skills">Skills</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#Projects">Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#Certificates">Certificates</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#Contact">Contact</a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;

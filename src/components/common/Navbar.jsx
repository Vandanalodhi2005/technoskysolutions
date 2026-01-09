const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark position-absolute w-100 px-5 py-4">
      <a className="navbar-brand fw-bold fs-3 text-info" href="#">
        Technosky
      </a>

      <ul className="navbar-nav ms-auto gap-4 fw-semibold">
        <li className="nav-item"><a className="nav-link text-info">Home</a></li>
        <li className="nav-item"><a className="nav-link">About</a></li>
        <li className="nav-item"><a className="nav-link">Services</a></li>
        <li className="nav-item"><a className="nav-link">Contact</a></li>
      </ul>

      <button className="btn btn-primary ms-4 px-4">Get Started</button>
    </nav>
  );
};

export default Navbar;

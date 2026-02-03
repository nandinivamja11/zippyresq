import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">
        <img src={logo} alt="ZippyResq Logo" />
      </div>

      <nav>
        <a href="/">Home</a>
        <a href="/services">Services</a>
        <a href="/how-it-works">How it works</a>
        <a href="/about">About</a>
      </nav>
    </header>
  );
};

export default Navbar;

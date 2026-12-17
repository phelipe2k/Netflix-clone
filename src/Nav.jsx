import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Nav.css';

function Nav() {
  const [show, handleShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const transitionNavBar = () => {
      handleShow(window.scrollY > 100);
    };

    window.addEventListener("scroll", transitionNavBar);
    transitionNavBar();

    return () => window.removeEventListener("scroll", transitionNavBar);
  }, []);

  return (
    <div className={`nav ${show ? "nav_black" : ""}`}>
      <div className="nav_contents">
        <img
          onClick={() => navigate("/")}
          src={`${import.meta.env.BASE_URL}assets/logo.png`}
          className="nav__logo"
          alt="Netflix Logo"
        />
        <img
          onClick={() => navigate("/profile")}
          src="https://loodibee.com/wp-content/uploads/Netflix-avatar-6.png"
          className="nav__avatar"
          alt="User Avatar"
        />
      </div>
    </div>
  );
}

export default Nav;

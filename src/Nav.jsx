import './Nav.css';
import logo from '/public/assets/logo.png';

function Nav() {
  return <div className="nav">
          <div className="nav_contents">
            <img src={logo} 
           className="nav__logo"
            alt="Netflix Logo "
          />  
          <img src="https://loodibee.com/wp-content/uploads/Netflix-avatar-6.png"
            className="nav__avatar"
            alt="User Avatar"
          />
          </div>
          
          <h1>This is the navigation bar</h1>
    </div>
};

  export default Nav;
import './Nav.css';
import logo from '/public/assets/logo.png';

function Nav() {
  return <div className="nav">
          <img src={logo} 
            alt="Netflix Logo "
          />  
         <h1>This is the navigation bar</h1>
    </div>
};

  export default Nav;
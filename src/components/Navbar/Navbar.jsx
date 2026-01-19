import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GiHamburgerMenu } from 'react-icons/gi';
import { MdOutlineRestaurantMenu } from 'react-icons/md';
import images from '../../constants/images';
import './Navbar.css';

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);
  const location = useLocation();
  
  const handleNavClick = (section) => {
    if (location.pathname === '/' && section !== '/menu') {
      document.getElementById(section.substring(1))?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <nav className="app__navbar">
      <div className="app__navbar-logo">
        <Link to="/">
          <img src={images.gericht} alt="app__logo" />
        </Link>
      </div>
      <ul className="app__navbar-links">
        <li className="p__opensans">
          <Link to="/" onClick={() => handleNavClick('#home')}>Home</Link>
        </li>
        <li className="p__opensans">
          <Link to="/#about" onClick={() => handleNavClick('#about')}>About</Link>
        </li>
        <li className="p__opensans">
          <Link to="/menu">Full Menu</Link>
        </li>
        <li className="p__opensans">
          <Link to="/#awards" onClick={() => handleNavClick('#awards')}>Awards</Link>
        </li>
        <li className="p__opensans">
          <Link to="/#contact" onClick={() => handleNavClick('#contact')}>Contact</Link>
        </li>
      </ul>
      <div className="app__navbar-login">
        <Link to="/#contact" className="p__opensans" onClick={() => handleNavClick('#contact')}>Location|Find Us</Link>
        <div />
        <Link to="/" className="p__opensans">Book Table</Link>
      </div>
      <div className="app__navbar-smallscreen">
        <GiHamburgerMenu color="#fff" fontSize={27} onClick={() => setToggleMenu(true)} />
        {toggleMenu && (
          <div className="app__navbar-smallscreen_overlay flex__center slide-bottom">
            <MdOutlineRestaurantMenu fontSize={27} className="overlay__close" onClick={() => setToggleMenu(false)} />
            <ul className="app__navbar-smallscreen_links">
              <li>
                <Link to="/" onClick={() => { setToggleMenu(false); handleNavClick('#home'); }}>Home</Link>
              </li>
              <li>
                <Link to="/#about" onClick={() => { setToggleMenu(false); handleNavClick('#about'); }}>About</Link>
              </li>
              <li>
                <Link to="/menu" onClick={() => setToggleMenu(false)}>Full Menu</Link>
              </li>
              <li>
                <Link to="/#awards" onClick={() => { setToggleMenu(false); handleNavClick('#awards'); }}>Awards</Link>
              </li>
              <li>
                <Link to="/#contact" onClick={() => { setToggleMenu(false); handleNavClick('#contact'); }}>Contact</Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

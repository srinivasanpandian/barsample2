import React, { useState } from 'react';
import logo from '../assests/elysiumLogo.png';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    'Home',
    'About Us',
    'Menu',
    'Contact'
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="header-container">
        <div className="header-content">
          <div className="logo">
            <img src={logo} alt="Elysium Logo" />
          </div>
          
          <nav className="navigation">
            {navItems.map((item, index) => (
              <div key={index} className="nav-item">
                {item}
                {item === 'Menu' && <span className="dropdown-arrow">▼</span>}
              </div>
            ))}
          </nav>
          
          <button className="book-button">Book Table</button>
          
          <button className="mobile-menu-button" onClick={toggleMobileMenu}>
            ☰
          </button>
        </div>
      </header>
      
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        {navItems.map((item, index) => (
          <div key={index} className="mobile-nav-item">
            {item} {item === 'Menu' && '▼'}
          </div>
        ))}
      </div>
    </>
  );
};

export default Header;

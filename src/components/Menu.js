import React from 'react';
import './Menu.css';
import menu1 from '../assests/menu1.webp';
import menu2 from '../assests/menu2.jpg';
import menu3 from '../assests/menu3.jpg';
import menu4 from '../assests/menu4.jpg';
import menu5 from '../assests/menu5.jpg';
import menu6 from '../assests/menu6.jpeg';

const Menu = () => {
  const menuItems = [
    {
      id: 1,
      title: 'Pizza',
      description: 'Pizza with cheese and tomato',
      price: '$18',
      image: menu1
    },
    {
      id: 2,
      title: 'Shrip',
      description: 'Shrimp with garlic and butter',
      price: '$24',
      image: menu2
    },
    {
      id: 3,
      title: 'Fried Chicken',
      description: 'Fried chicken with garlic and butter',
      price: '$42',
      image: menu3
    },
    {
      id: 4,
      title: 'American BBQ',
      description: 'American BBQ with garlic and butter',
      price: '$16',
      image: menu4
    },
    {
      id: 5,
      title: 'Eggs Benedict',
      description: 'Eggs Benedict with garlic and butter',
      price: '$14',
      image: menu5
    },
    {
      id: 6,
      title: 'Negroni',
      description: 'Gin, vermouth, Campari, orange peel',
      price: '$15',
      image: menu6
    }
  ];

  return (
    <section className="menu-container">
      <div className="content-wrapper">
        <div className="section-header">
          <p className="sub-heading">Our Menu</p>
          <h2 className="main-heading">Culinary Excellence</h2>
          
          <div className="decorative-line">
            <span className="dot"></span>
            <div className="line"></div>
            <span className="dot"></span>
          </div>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-item">
              <div className="menu-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="menu-content">
                <h3 className="menu-title">{item.title}</h3>
                <p className="menu-description">{item.description}</p>
                <p className="menu-price">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;

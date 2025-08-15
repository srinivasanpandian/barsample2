import React from 'react';
import './AboutUs.css';
import about1 from '../assests/about1.jpeg';
import about2 from '../assests/about2.jpeg';
import about3 from '../assests/about3.jpg';
import about4 from '../assests/about4.jpg';
import about5 from '../assests/about5.jpg';
import about6 from '../assests/about6.jpg';

const AboutUs = () => {
  return (
    <section className="about-us-container">
      <div className="content-wrapper">
        <div className="image-collage">
          <div className="collage-image main-image">
            <img 
              src={about1}
              alt="Bar Interior" 
            />
          </div>
          <div className="collage-image">
            <img 
              src={about2}
              alt="Cocktails" 
            />
          </div>
          <div className="collage-image">
            <img 
              src={about3}
              alt="Bar Atmosphere" 
            />
          </div>
          <div className="collage-image">
            <img 
              src={about4}
              alt="Bar Setting" 
            />
          </div>
        </div>
        
        <div className="content-section">
          <p className="sub-heading">About Us</p>
          <h2 className="main-heading">Savor the Spirit of India in the Heart of Dallas</h2>
          
          <div className="decorative-line">
            <span className="dot"></span>
            <div className="line"></div>
            <span className="dot"></span>
          </div>
          
          <p className="description">
          Step into Meridian, where tradition dances with modern flair in every sip and bite. Located in the vibrant heart of Dallas, our bar and kitchen offer an unforgettable fusion of bold Indian spices and contemporary craft.
          </p>
          
          <p className="description">
          From aromatic cocktails inspired by centuries-old recipes to plates that reimagine regional favorites, every creation is designed to surprise and delight. Whether you’re enjoying a relaxed afternoon with friends or celebrating under the city lights, our space is crafted to elevate every moment
          </p>
          
          <div className="service-section">
            <div className="service-image">
              <img 
                src={about5}
                alt="Lunch Service" 
              />
            </div>
            <div className="service-content">
              <h3 className="service-title">Bar</h3>
              <p className="service-description">
                Enjoy our bar menu featuring light bites and refreshing beverages 
                in a relaxed, sophisticated atmosphere.
              </p>
            </div>
          </div>
          
          <div className="service-section">
            <div className="service-image">
              <img 
                src={about6}
                alt="Dinner Service" 
              />
            </div>
            <div className="service-content">
              <h3 className="service-title">Restaurant</h3>
              <p className="service-description">
                Experience our evening service with premium spirits, craft cocktails, 
                and an ambiance that transforms as the sun sets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;

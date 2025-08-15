import React from 'react';
import './Gallery.css';
import gallery1 from '../assests/about1.jpeg';
import gallery2 from '../assests/about2.jpeg';
import gallery3 from '../assests/about3.jpg';
import gallery4 from '../assests/about4.jpg';
import gallery5 from '../assests/about5.jpg';
import gallery6 from '../assests/about6.jpg';

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      image: gallery1,
      title: 'Bar Interior',
      subtitle: 'Elegant Atmosphere',
      featured: true
    },
    {
      id: 2,
      image: gallery2,
      title: 'Craft Cocktails',
      subtitle: 'Expert Mixology',
      tall: true
    },
    {
      id: 3,
      image: gallery3,
      title: 'Dining Area',
      subtitle: 'Sophisticated Setting',
      wide: true
    },
    {
      id: 4,
      image: gallery4,
      title: 'Wine Selection',
      subtitle: 'Premium Collection'
    },
    {
      id: 5,
      image: gallery5,
      title: 'Private Events',
      subtitle: 'Exclusive Venue'
    },
    {
      id: 6,
      image: gallery6,
      title: 'Live Music',
      subtitle: 'Entertainment'
    }
  ];

  return (
    <section className="gallery-container">
      <div className="content-wrapper">
        <div className="section-header">
          <p className="sub-heading">Gallery</p>
          <h2 className="main-heading">Visual Experience</h2>
          
          <div className="decorative-line">
            <span className="dot"></span>
            <div className="line"></div>
            <span className="dot"></span>
          </div>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className={`gallery-item ${item.featured ? 'featured' : ''} ${item.tall ? 'tall' : ''} ${item.wide ? 'wide' : ''}`}
            >
              <div className="gallery-image">
                <img src={item.image} alt={item.title} />
                <div className="overlay">
                  <div className="overlay-content">
                    <h3 className="overlay-title">{item.title}</h3>
                    <p className="overlay-subtitle">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

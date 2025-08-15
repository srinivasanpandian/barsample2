import React from 'react';
import './Events.css';
import event1 from '../assests/about1.jpeg';
import event2 from '../assests/event2.jpg';
import event3 from '../assests/about3.jpg';

const Events = () => {
  const events = [
    {
      id: 1,
      title: 'Jazz Night',
      date: 'Every Friday',
      time: '8:00 PM',
      description: 'Live jazz performances by local artists',
      image: event1
    },
    {
      id: 2,
      title: 'Wine & Dine',
      date: 'Monthly',
      time: '7:00 PM',
      description: 'Exclusive wine tasting with gourmet pairings',
      image: event2
    },
    {
      id: 3,
      title: 'Mixology Workshop',
      date: 'Every Saturday',
      time: '3:00 PM',
      description: 'Learn to craft signature cocktails from our experts',
      image: event3
    }
  ];

  return (
    <section className="events-container">
      <div className="content-wrapper">
        <div className="section-header">
          <p className="sub-heading">Events</p>
          <h2 className="main-heading">Upcoming Events</h2>
          
          <div className="decorative-line">
            <span className="dot"></span>
            <div className="line"></div>
            <span className="dot"></span>
          </div>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-image">
                <img src={event.image} alt={event.title} />
                <div className="event-date">{event.date}</div>
              </div>
              <div className="event-content">
                <h3 className="event-title">{event.title}</h3>
                <p className="event-time">{event.time}</p>
                <p className="event-description">{event.description}</p>
                <button className="event-button">Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;

import React from 'react';
import './MobilityEvents.css';

const MobilityEvents = () => {
    const currentEvents = [
        {
            title: "Global Tech Immersion",
            location: "Singapore",
            date: "Currently Ongoing",
            desc: "A 2-week deep dive into AI, Robotics, and Smart City infrastructure working alongside tech industry leaders.",
            status: "live"
        },
        {
            title: "Advanced Research Program",
            location: "Berlin, Germany",
            date: "Currently Ongoing",
            desc: "Students collaborating with top European laboratories exploring sustainable architecture and renewable energy.",
            status: "live"
        }
    ];

    const upcomingEvents = [
        {
            title: "Future Innovators Summit",
            location: "Tokyo, Japan",
            date: "August 15 - August 28, 2026",
            desc: "Explore Japan's cutting-edge bullet train technology, automated manufacturing operations, and deep cultural roots.",
            status: "upcoming"
        },
        {
            title: "Business Leadership Experience",
            location: "London, UK",
            date: "September 10 - September 24, 2026",
            desc: "A professional immersion focusing on global finance markets and modern business strategies from industry titans.",
            status: "upcoming"
        }
    ];

    return (
        <div className="events-wrapper">
            <div className="events-header fade-in">
                <h3>Mobility Programs Timeline</h3>
                <p>Stay updated on where our students are exploring the world</p>
            </div>

            <div className="events-grid">
                {/* Current Events Column */}
                <div className="event-column fade-in">
                    <h4>
                        <span className="live-dot"></span> Current Events
                    </h4>
                    {currentEvents.map((event, index) => (
                        <div key={index} className="event-card live">
                            <h5 className="event-title">{event.title}</h5>
                            <div className="event-meta">
                                <span>&#128205; {event.location}</span>
                                <span>&#128197; {event.date}</span>
                            </div>
                            <p className="event-desc">{event.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Upcoming Events Column */}
                <div className="event-column fade-in">
                    <h4>
                        &#128640; Upcoming Events
                    </h4>
                    {upcomingEvents.map((event, index) => (
                        <div key={index} className="event-card upcoming">
                            <h5 className="event-title">{event.title}</h5>
                            <div className="event-meta">
                                <span>&#128205; {event.location}</span>
                                <span>&#128197; {event.date}</span>
                            </div>
                            <p className="event-desc">{event.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MobilityEvents;

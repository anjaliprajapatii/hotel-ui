import React from 'react';

function Facilities() {
    const list = [
        {
            name: 'Private Workspace',
            icon: <i className="fas fa-briefcase"></i>, // example icon, use your preferred icon library
            description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            name: 'Parking Area',
            icon: <i className="fas fa-parking"></i>,
            description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            name: 'Free Wifi',
            icon: <i className="fas fa-wifi"></i>,
            description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
        {
            name: 'Breakfast',
            icon: <i className="fas fa-coffee"></i>,
            description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
        },
    ];

    return (
        <section className="facilities">
            <h3>Facilities & Service</h3>
            <a href="#" className="view-all">View All</a>
            <p className="subtitle">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy
            </p>
            <div className="facilities-list">
                {list.map((f, i) => (
                    <div key={i} className="facility-card">
                        <span>{f.icon}</span>
                        <p>{f.name}</p>
                        <p className="description">{f.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Facilities;

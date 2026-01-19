import React from 'react';
import ContactHeading from './ContactHeading';
import ContactContent from './ContactContent';
import './ContactMain.css';

const ContactMain = ({ heading }) => {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                <ContactHeading title="Let's Talk" />
                <ContactContent />
            </div>
        </section>
    );
};

export default ContactMain;

import React, { useEffect, useRef, useState } from 'react';
import './ContactHeading.css';

const ContactHeading = ({ title }) => {
    const [isAnimate, setIsAnimate] = useState(false);
    const headingRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsAnimate(true);
                } else {
                    setIsAnimate(false);
                }
            },
            { threshold: 0.1 }
        );

        if (headingRef.current) {
            observer.observe(headingRef.current);
        }

        return () => {
            if (headingRef.current) {
                observer.unobserve(headingRef.current);
            }
        };
    }, []);

    return (
        <div className="contact-heading-container" ref={headingRef}>
            <h2 className="contact-title">
                Let's <span className="contact-title-highlight">Talk</span>
            </h2>
            <div className={`contact-title-underline ${isAnimate ? "animate" : ""}`}></div>
        </div>
    );
};

export default ContactHeading;

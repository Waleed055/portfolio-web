import { useEffect, useRef, useState } from "react";
import "./AboutHeading.css";

export default function AboutHeading({ title }) {
    const [isAnimate, setIsAnimate] = useState(false);
    const headingRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsAnimate(true);
                } else {
                    setIsAnimate(false); // Reset animation when out of view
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
        <div className="about-heading-container" ref={headingRef}>
            <h2 className="about-title">{title}</h2>
            <div className={`about-title-underline ${isAnimate ? "animate" : ""}`}></div>
        </div>
    );
}


import { useEffect, useRef, useState } from "react";
import "./ExperienceHeading.css";

export default function ExperienceHeading({ title }) {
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

    // Split title to highlight the last word if needed, matching About style
    const words = title.split(" ");
    const mainTitle = words.slice(0, -1).join(" ");
    const highlightTitle = words[words.length - 1];

    return (
        <div className="exp-heading-container" ref={headingRef}>
            <h2 className="exp-title">
                {mainTitle} <span className="highlight">{highlightTitle}</span>
            </h2>
            <div className={`exp-title-underline ${isAnimate ? "animate" : ""}`}></div>
        </div>
    );
}

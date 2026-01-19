import { useEffect, useRef, useState } from "react";
import ExperienceHeading from "./ExperienceHeading";
import ExperienceItem from "./ExperienceItem";
import "./ExperienceMain.css";

export default function ExperienceMain({ heading, items }) {
    const [progressHeight, setProgressHeight] = useState(0);
    const [activeIndex, setActiveIndex] = useState(-1);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const container = containerRef.current;
            const containerRect = container.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate start point (when container enters viewport midpoint)
            // Adjust offset as needed to start drawing the line earlier or later
            const startOffset = windowHeight / 2;

            // Calculate how much of the container has passed the start point
            const scrolledDistance = startOffset - containerRect.top;

            // Clamp height between 0 and container height
            let newHeight = Math.max(0, Math.min(scrolledDistance, container.offsetHeight));

            setProgressHeight(newHeight);

            // Update active index based on scroll position relative to items
            const itemElements = Array.from(container.querySelectorAll(".exp-item"));
            let newActiveIndex = -1;

            itemElements.forEach((item, index) => {
                const itemRect = item.getBoundingClientRect();
                // If item top is above the "drawing point" (midpoint of screen roughly), it's active
                if (itemRect.top < startOffset + 50) {
                    newActiveIndex = index;
                }
            });

            setActiveIndex(newActiveIndex);
        };

        window.addEventListener("scroll", handleScroll);
        // Trigger once on mount
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <section id="experience" className="experience-section">
            <div className="experience-container">
                <ExperienceHeading title={heading} />
                <div className="experience-content" ref={containerRef}>
                    <div className="timeline-line-track">
                        <div
                            className="timeline-line-progress"
                            style={{ height: `${progressHeight}px` }}
                        ></div>
                    </div>
                    <div className="experience-list">
                        {items.map((item, index) => (
                            <ExperienceItem
                                key={index}
                                period={item.period}
                                location={item.location}
                                company={item.company}
                                role={item.role}
                                description={item.description}
                                isActive={index <= activeIndex}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

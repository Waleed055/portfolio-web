import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ title, image, description, link }) => {
    const cardRef = React.useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };

    const handleClick = (e) => {
        window.open(link, '_blank', 'noopener,noreferrer');
    };

    return (
        <div
            className="project-card-container"
            onMouseMove={handleMouseMove}
            onClick={handleClick}
            style={{ cursor: 'pointer' }}
        >
            <div className="link-pill-container">
                <div className="link-pill">
                    {link}
                </div>
                <div className="connection-line"></div>
                <div className="connection-dot"></div>
            </div>

            <div
                className="project-card"
                ref={cardRef}
            >
                <div className="project-card-border"></div>
                <div className="project-card-content">
                    <div className="project-image-container">
                        <img src={image} alt={title} className="project-image" />
                    </div>
                    <div className="title-container">
                        <h3 className="project-title">{title}</h3>
                    </div>
                    {description && <p className="project-description">{description}</p>}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;

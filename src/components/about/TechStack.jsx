import "./TechStack.css";

export default function TechStack({ items }) {
    return (
        <div className="tech-stacks-grid">
            {items.map((item, index) => (
                <div key={index} className="skill-chip">
                    <div className="skill-icon">
                        {item.icon ? (
                            <img src={item.icon} alt={item.name} />
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                            </svg>
                        )}
                    </div>
                    <span className="skill-name">{item.name}</span>
                </div>
            ))}
        </div>
    );
}


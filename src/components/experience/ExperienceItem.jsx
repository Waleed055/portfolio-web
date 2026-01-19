import "./ExperienceItem.css";

export default function ExperienceItem({ period, location, company, role, description, isActive }) {
    return (
        <div className="exp-item">
            <div className="exp-left">
                <span className="exp-info">{period} - {location}</span>
            </div>

            <div className="exp-center">
                <div className={`exp-dot ${isActive ? "active" : ""}`}></div>
            </div>

            <div className="exp-right">
                <h3 className="exp-company">{company}</h3>
                <h4 className="exp-role">{role}</h4>
                <p className="exp-description">{description}</p>
            </div>
        </div>
    );
}

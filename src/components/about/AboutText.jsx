import "./AboutText.css";

export default function AboutText({ bioParagraphs }) {
    return (
        <div className="about-text-container">
            <h3 className="section-subtitle">WHO AM I?</h3>
            {bioParagraphs.map((para, index) => (
                <p key={index} className="bio-paragraph" dangerouslySetInnerHTML={{ __html: para }}>
                </p>
            ))}
        </div>
    );
}


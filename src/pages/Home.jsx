import bgLines from "../assets/backgroudlines.svg";
import Navbar from "../components/navbar/Navbar";
import StatCard from "../components/statcard/StatCard";
import "./Home.css";
import profileImg from "../assets/cover image 1.svg";
import facebookIcon from "../assets/facebook.svg";
import instagramIcon from "../assets/instagram.svg";
import linkedinIcon from "../assets/linkedin .svg";
import githubIcon from "../assets/github.svg";

export default function Home() {
    const navLinks = [
        { label: "Home", url: "#home" },
        { label: "About", url: "#about" },
        { label: "Services", url: "#services" },
        { label: "Projects", url: "#projects" },
        { label: "Contact", url: "#contact" },
    ];


    const socialLinks = [
        { icon: facebookIcon, url: "https://www.facebook.com/waleed.hassan.96995238", alt: "Facebook" },
        { icon: instagramIcon, url: "https://www.instagram.com/waleeed_hasssan/", alt: "Instagram" },
        { icon: linkedinIcon, url: "https://www.linkedin.com/in/waleed-hassan-b211901bb/", alt: "LinkedIn" },
        { icon: githubIcon, url: "https://github.com/Waleed055", alt: "GitHub" },
    ];

    return (
        <div className="home-container">
            {/* Background Elements */}
            <div className="background-lines">
                <img src={bgLines} alt="Background Lines" />
            </div>

            <Navbar logo="Waleed Hassan" links={navLinks} />

            <main className="main-content">
                <div className="content-grid mt-35">
                    {/* Left Content */}
                    <div className="left-column">
                        <div className="INFO">
                            <h2 className="job-title">
                                Sr. Software Engineer
                            </h2>
                            <h1 className="headline">
                                {"Hello I'm".split("").map((letter, index) => (
                                    <span key={index} className="letter">
                                        {letter === " " ? "\u00A0" : letter}
                                    </span>
                                ))}
                                <br />
                                {"Waleed Hassan".split("").map((letter, index) => (
                                    <span key={index} className="letter name-gradient">
                                        {letter === " " ? "\u00A0" : letter}
                                    </span>
                                ))}
                            </h1>

                            <p className="description">
                                Web Development Specialist | Practical, efficient, and focused on
                                delivering real-world results
                            </p>

                            <div className="actions-wrapper">
                                <button className="resume-btn">
                                    Download Resume
                                </button>
                                {/* Social Icons */}
                                <div className="socials-wrapper">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            className="social-icon"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <img src={social.icon} alt={social.alt} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="stats-wrapper">
                            <StatCard
                                value="7"
                                label="Years of"
                                description="experience"
                            />
                            <StatCard
                                value="60+"
                                label="Projects worked"
                                description="on"
                            />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="right-column">
                        <div className="profile-outer-circle">
                            <div className="profile-inner-circle">
                                <div className="profile-placeholder">
                                    <img
                                        src={profileImg}
                                        alt="Waleed Hassan"
                                        className="profile-image" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

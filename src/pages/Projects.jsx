import React from 'react';
import ProjectCard from '../components/projects/ProjectCard';
import './Projects.css';
import hawknest from '../assets/hawknest.svg';
import adminPanel from '../assets/adminpannel.svg';
import portfolioWebsite from '../assets/portfoliowebsite.svg';
import ecommerce from '../assets/ecommerce.svg';
import website from '../assets/website.svg';

const Projects = () => {
    const [isAnimate, setIsAnimate] = React.useState(false);
    const headingRef = React.useRef(null);

    React.useEffect(() => {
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

    const projectsData = [
        {
            title: "Hawknest",
            description: "A specialized platform for hawk monitoring and management (Placeholder description).",
            image: hawknest,
            link: "https://hawknest.com"
        },
        {
            title: "Admin Panel",
            description: "Comprehensive administrative dashboard for managing site content and users.",
            image: adminPanel,
            link: "https://admin-panel.com"
        },
        {
            title: "Portfolio Website",
            description: "Personal portfolio showcasing professional skills and high-quality projects.",
            image: portfolioWebsite,
            link: "https://waleedhassan.com"
        },
        {
            title: "E-commerce",
            description: "Full-featured online store with complex layout and payment integration.",
            image: ecommerce,
            link: "https://ecommerce-store.com"
        },
        {
            title: "Website",
            description: "Modern, responsive website with dynamic content and animations.",
            image: website,
            link: "https://website.com"
        },
         {
            title: "Website",
            description: "Modern, responsive website with dynamic content and animations.",
            image: website,
            link: "https://website.com"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="projects-heading-container" ref={headingRef}>
                <h2 className="projects-heading">
                    Pro<span className="blue-text">jects</span>
                </h2>
                <div className={`projects-title-underline ${isAnimate ? "animate" : ""}`}></div>
            </div>
            <div className="projects-grid">
                {projectsData.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        link={project.link}
                    />
                ))}
            </div>
        </section>
    );
};

export default Projects;

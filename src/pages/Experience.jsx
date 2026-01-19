import ExperienceMain from "../components/experience/ExperienceMain";

export default function Experience() {
    const experienceData = [
        {
            period: "2023 - Present",
            location: "Lahore, Pakistan (Hybrid)",
            company: "elGrocer by Etisalat",
            role: "Sr. Software Engineer - Web",
            description: "As a Senior Software Engineer - Web, I lead the development of scalable, high-performance web applications using HTML, CSS, JavaScript, Java, Python, and modern web frameworks. I architect and implement clean, maintainable code while optimizing application performance, security, and user experience across platforms and devices."
        },
        {
            period: "2022 - 2023",
            location: "Lahore, Pakistan",
            company: "Ozi Technology",
            role: "Sr. Software Engineer - Web",
            description: "As a Senior Software Engineer - Web, I lead the development of scalable, high-performance web applications using HTML, CSS, JavaScript, Java, Python, and modern web frameworks. I architect and implement clean, maintainable code while optimizing application performance, security, and user experience across platforms and devices."
        },
        {
            period: "2021 - 2022",
            location: "Lahore, Pakistan (Hybrid)",
            company: "Digital Logic",
            role: "Full Stack Developer",
            description: "Focused on building robust backend services and interactive frontend components. Specialized in React and Node.js ecosystems to deliver end-to-end solutions for various clients."
        },
        {
            period: "2020 - 2021",
            location: "Lahore, Pakistan",
            company: "Software Solutions",
            role: "Web Developer",
            description: "Developed and maintained responsive websites and web applications. Collaborated with designers and project managers to ensure high-quality delivery."
        }
    ];

    return (
        <ExperienceMain
            heading="Professional Experience"
            items={experienceData}
        />
    );
}

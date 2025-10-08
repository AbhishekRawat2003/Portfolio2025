export default function Projects() {
    const skills = [
        {
            image1: 'javascript.png',
            title: 'Javascript',
        },
        {
            image1: 'react.png',
            title: 'React',
        },
        {
            image1: 'Next.js.png',
            title: 'Next.js',
        },
        {
            image1: 'python.png',
            title: 'Python',
        },
        {
            image1: 'django.png',
            title: 'Django',
        },
        {
            image1: 'html.png',
            title: 'HTML',
        },
        {
            image1: 'css.png',
            title: 'CSS',
        },
        {
            image1: 'Tailwind CSS.png',
            title: 'Tailwind CSS',
        },
        {
            image1: 'MySQL.png',
            title: 'MySQL',
        },
        {
            image1: 'Docker.png',
            title: 'Docker',
        },
        {
            image1: 'C++ (CPlusPlus).png',
            title: 'c++',
        },


    ];
    const projects = [
        {
            image: 'portfolio.jpg',
            title: 'Portfolio Website',
            description: 'A fully responsive personal portfolio built with Next.js, Tailwind CSS, and modern UI design. Features dark/light mode, smooth animations, and project showcases.',
            link: '#',
        },
        {
            image: 'kitab.png',
            title: 'KitabNote - Note Taking Application',
            description: 'A productivity-focused web app for managing notes efficiently. Includes rich text editing, category tagging, and secure authentication using Django REST API.',
            link: 'https://github.com/AbhishekRawat2003/KitabNote-Note-taking-Application',
        },
        {
            image: 'samrtHome.gif',
            title: 'Smart Home Dashboard',
            description: 'IoT-based Smart Home system using ESP32, Firebase, and Android app control. Supports voice commands, real-time device monitoring, and automation for lights, fans, and buzzer.',
            link: 'https://github.com/AbhishekRawat2003/IOT-based-smart-home-assistant',
        },
        {
            image: 'Edumanage.gif',
            title: 'AI Powered EduManage System',
            description: 'A smart learning management system integrating AI for personalized course recommendations, student performance tracking, and organization-level course creation tools.',
            link: 'https://github.com/AbhishekRawat2003/AI-powered-Edumanage-ERP',
        },
    ];


    return (
        <div className="project">
            <div className="mainscreen-1"></div>
            <div className="mainscreen-1">
                <section className="projects-section">
                    <div className="text">Skills & Projects</div>
                    <div className="skills">
                        <div className="skills-track">
                            {skills.map((skill, index) => (
                                <div key={index} className="skill glass">
                                    <img
                                        src={`/assets/${skill.image1}`}
                                        alt={skill.title}
                                        className="skill-icon"
                                    />
                                    <span>{skill.title}</span>
                                </div>
                            ))}
                            {/* duplicate set for seamless infinite scroll */}
                            {skills.map((skill, index) => (
                                <div key={`dup-${index}`} className="skill glass">
                                    <img
                                        src={`/assets/${skill.image1}`}
                                        alt={skill.title}
                                        className="skill-icon"
                                    />
                                    <span>{skill.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="projects">
                        {projects.map((project, index) => (
                            <div key={index} className="project-card">
                                <img
                                    src={`/assets/${project.image}`}
                                    alt={project.title}
                                    className="skill-icon"
                                />
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                    View Project
                                </a>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            <div className="mainscreen-1"></div>
        </div>
    )
}
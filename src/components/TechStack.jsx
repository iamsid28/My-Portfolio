import React from 'react';
import {
    FaJava, FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt, FaLeaf,
    FaServer, FaShieldAlt, FaFlag, FaLock, FaTools, FaNetworkWired, FaChartLine, FaRoute, FaLinux, FaUserSecret
} from 'react-icons/fa';

const techStackData = {
    Languages: [
        { name: 'Python', icon: <FaPython /> },
        { name: 'Java', icon: <FaJava /> },
        { name: 'JavaScript', icon: <FaJs /> }
    ],
    Frameworks: [
        { name: 'HTML', icon: <FaHtml5 /> },
        { name: 'CSS', icon: <FaCss3Alt /> },
        { name: 'React', icon: <FaReact /> },
        { name: 'Spring Boot', icon: <FaLeaf /> }
    ],
    'Technical Skills': [
        { name: 'Networking', icon: <FaServer /> },
        { name: 'Network Security', icon: <FaShieldAlt /> },
        { name: 'CTF Player', icon: <FaFlag /> },
        { name: 'System Security', icon: <FaLock /> }
    ],
    'Tools & Platforms': [
        { name: 'Burp Suite', icon: <FaTools /> },
        { name: 'Nmap', icon: <FaNetworkWired /> },
        { name: 'Wireshark', icon: <FaChartLine /> },
        { name: 'Cisco Packet Tracer', icon: <FaRoute /> },
        { name: 'Kali Linux', icon: <FaLinux /> },
        { name: 'TryHackMe', icon: <FaUserSecret /> }
    ]
};

const TechStack = () => {
    return (
        <section id="tech-stack">
            <h2>Technologies & Frameworks</h2>
            <div className="tech-container flex grid-cols-4">
                {Object.entries(techStackData).map(([category, techs], index) => (
                    <div key={index} className="tech-category">
                        <h3>{category}</h3>
                        <div className="tech-grid">
                            {techs.map((tech, i) => (
                                <div key={i} className="tech-item">
                                    {tech.icon}
                                    <span>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TechStack;

import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';

import cvFile from '../assets/Siddharth_CV.pdf';
import profileImg from '../assets/ProfilePhoto.jpeg';
import ImageModal from './ImageModal';

const Introduction = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="home" className="intro-section">
            <div className="intro-content">
                <h1 className="intro-name">Siddharth Bhardwaj</h1>
                <h2 className="intro-role">Computer Science Student | Cyber Security Analyst</h2>
                <p className="intro-summary">
                    Computer Science student at Lovely Professional University with a strong passion for Cyber Security, Networking, and Full-Stack Development. Experienced in building secure applications, participating in CTFs, and analyzing vulnerabilities. Proven track record on platforms like TryHackMe, demonstrating adaptability, problem-solving, and a focus on secure coding practices.
                </p>

                <div className="intro-links">
                    <a href="https://github.com/iamsid28" target="_blank" rel="noreferrer" className="social-link">
                        <FaGithub />
                    </a>
                    <a href="https://linkedin.com/in/siddharth-bhardwaj28" target="_blank" rel="noreferrer" className="social-link">
                        <FaLinkedin />
                    </a>
                    <a
                        href="mailto:siddharthbh9aug@gmail.com"
                        className="social-link"
                    >
                        <FaEnvelope />
                    </a>
                </div>

                <a href={cvFile} download="Siddharth_CV.pdf" className="btn btn-primary">
                    <FaDownload /> Download CV
                </a>
            </div>

            <div className="intro-image">
                <div
                    className="profile-img-container"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setIsModalOpen(true)}
                >
                    <img
                        src={profileImg}
                        alt="Siddharth Bhardwaj Profile"
                        onError={(e) => {
                            e.target.src = 'https://ui-avatars.com/api/?name=Siddharth+Bhardwaj&size=320&background=f3f4f6&color=3b82f6';
                        }}
                    />
                </div>
            </div>

            <ImageModal
                isOpen={isModalOpen}
                imageSrc={profileImg}
                onClose={() => setIsModalOpen(false)}
            />
        </section>
    );
};

export default Introduction;

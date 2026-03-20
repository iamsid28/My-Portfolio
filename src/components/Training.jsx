import React, { useState } from 'react';
import { FaCalendarAlt, FaCertificate } from 'react-icons/fa';
import ImageModal from './ImageModal';
import trainingCertImg from '../assets/Thitre Jeevan Singh - Certificate.png';

const trainingData = [
    {
        id: 1,
        title: "LINUX SYSTEM ADMINISTRATION | LOVELY PROFESSIONAL UNIVERSITY",
        type: "Summer Training",
        duration: "May 2025",
        certificate: null,
        details: [
            "RHSCA Summer Training with focused exposure to Linux system administration and server management concepts.",
            "Hands-on experience within RHEL environments involving command-line operations and core shell utilities.",
            "Practical knowledge of user and group management, file system configuration, and permission controls.",
            "Deployed an LVM-based storage system, combining multiple physical disks into flexible logical volumes for ondemand resizing and optimized performance"
        ]
    }
];

const Training = () => {
    const [modalImage, setModalImage] = useState(null);

    return (
        <section id="training">
            <h2>Training</h2>
            <div className="training-container">
                {trainingData.map((training) => (
                    <div
                        key={training.id}
                        className="training-card clickable-card"
                        onClick={() => {
                            if (training.certificate) {
                                setModalImage(training.certificate);
                            }
                        }}
                        style={{ cursor: training.certificate ? 'pointer' : 'default' }}
                    >
                        <div className="training-header">
                            <h3 className="training-title">{training.title}</h3>
                        </div>
                        <div className="training-meta">
                            <span className="training-type">
                                <FaCertificate className="meta-icon" /> {training.type}
                            </span>
                            <span className="training-divider">|</span>
                            <span className="training-duration">
                                <FaCalendarAlt className="meta-icon" /> {training.duration}
                            </span>
                        </div>
                        <ul className="training-details">
                            {training.details.map((detail, index) => (
                                <li key={index}>{detail}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <ImageModal
                isOpen={!!modalImage}
                imageSrc={modalImage}
                onClose={() => setModalImage(null)}
            />
        </section>
    );
};

export default Training;

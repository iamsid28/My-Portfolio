import React from 'react';
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaStar } from 'react-icons/fa';

const educationData = [
    {
        id: 1,
        institution: "Lovely Professional University",
        location: "Jalandhar, Punjab",
        degree: "Bachelor of Technology - Computer Science and Engineering",
        score: "CGPA: 7.12",
        duration: "Since August 2023"
    },
    {
        id: 2,
        institution: "Gurukul Vidyapeeth",
        location: "Hajipur, Bihar",
        degree: "Intermediate",
        score: "Percentage: 79%",
        duration: "Apr’2021 – Mar’2023"
    }
];

const Education = () => {
    return (
        <section id="education">
            <h2>Education</h2>
            <div className="education-grid">
                {educationData.map((edu) => (
                    <div key={edu.id} className="education-card">
                        <div className="edu-header">
                            <FaGraduationCap className="edu-icon" />
                            <h3 className="edu-institution">{edu.institution}</h3>
                        </div>
                        <h4 className="edu-degree">{edu.degree}</h4>

                        <div className="edu-details-grid">
                            <div className="edu-detail-item">
                                <FaStar className="detail-icon score-icon" />
                                <span>{edu.score}</span>
                            </div>
                            <div className="edu-detail-item">
                                <FaCalendarAlt className="detail-icon" />
                                <span>{edu.duration}</span>
                            </div>
                            <div className="edu-detail-item">
                                <FaMapMarkerAlt className="detail-icon" />
                                <span>{edu.location}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;

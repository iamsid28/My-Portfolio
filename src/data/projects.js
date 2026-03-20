import crypto1 from '../assets/crypto1.png';
import crytpo2 from '../assets/crytpo2.png';
import crytpo3 from '../assets/crytpo3.png';
import crytpo4 from '../assets/crytpo4.png';
import crypto5 from '../assets/crypto5.png';
import crypto6 from '../assets/crypto6.png';
import securePass1 from '../assets/SecurePass.png';
import securePass2 from '../assets/SecurePass2.png';

export const projectsData = [
    {
        id: "passwordchecker",
        title: "Password Strength Checker",
        description: "Password strength evaluation system mitigating weak credential risks and reducing vulnerability to brute-force and dictionary attacks.",
        features: [
            "Client-side validation analyzing entropy factors (length, character diversity)",
            "Password crack-time estimation across brute-force and dictionary models",
            "Spring Boot backend for secure server-side validation",
            "Secure coding practices to prevent injection attacks"
        ],
        tech: ["HTML", "CSS", "JavaScript", "Spring Boot"],
        images: [securePass1, securePass2],
        github: "https://github.com/iamsid28",
        demo: ""
    },
    {
        id: "cryptotrading",
        title: "Crypto Trading – Realtime Crypto Trading Platform",
        description: "Developed a secure Crypto Trading Backend with 2FA and JWT-based authentication.",
        features: [
            "Coin Gecko API integration fetching 10,000+ price updates per minute",
            "AI-powered chat-bot and real-time chat system",
            "Razorpay and Stripe payment gateways",
            "Peer-to-peer money transfer and crypto coin purchases"
        ],
        tech: ["Java", "Spring Boot", "MySQL", "Spring Security", "React"],
        images: [
            crypto1,
            crytpo2,
            crytpo3,
            crytpo4,
            crypto5,
            crypto6
        ],
        github: "https://github.com/iamsid28",
        demo: "https://cryptotrading-demo.vercel.app/"
    }
];

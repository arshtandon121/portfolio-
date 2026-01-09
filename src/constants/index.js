import travelWebsite from "../assets/travel_website.png";
export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Web Developer",
        icon: "web",
    },
    {
        title: "React Developer",
        icon: "mobile",
    },
    {
        title: "Backend Developer",
        icon: "backend",
    },
    {
        title: "Ruby on Rails Developer",
        icon: "creator",
    },
];

const technologies = [
    {
        name: "HTML 5",
        icon: "html",
    },
    {
        name: "CSS 3",
        icon: "css",
    },
    {
        name: "JavaScript",
        icon: "javascript",
    },
    // Assets imports removed as we are using text placeholders/Lucide icons for now
    {
        name: "Tailwind CSS",
        icon: "tailwind",
    },
    {
        name: "Three JS",
        icon: "threejs",
    },
    {
        name: "git",
        icon: "git",
    },
    {
        name: "figma",
        icon: "figma",
    },
    {
        name: "docker",
        icon: "docker",
    },
    {
        name: "Ruby on Rails",
        icon: "ror",
    },
    {
        name: "React",
        icon: "react",
    },
    {
        name: "MySql",
        icon: "mysql",
    },
    {
        name: "Bootstrap",
        icon: "bootstrap",
    },
    {
        name: "VS Code",
        icon: "vscode",
    },
    {
        name: "Cursor AI",
        icon: "cursorai",
    },
    {
        name: "Antigravity",
        icon: "antigravity",
    },
    {
        name: "postman",
        icon: "postman",
    },

];

const experiences = [
    {
        title: "Ruby on Rails Developer",
        company_name: "Easyship",
        icon: "easyship",
        iconBg: "#383E56",
        date: "July 2025 - Present",
        points: [
            "Contributing to the development, monitoring logs and e-commerce integration solutions.",
        ],
    },
    {
        title: "Ruby on Rails Developer",
        company_name: "PlanetSpark",
        icon: "planetspark",
        iconBg: "#E6DEDD",
        date: "August 2023 - July 2025",
        points: [
            "Implemented batch rescheduling feature in project management system, enabling teachers to efficiently adjust schedules. Achieved 30% proficiency increase and reduced workload for operations team.",
            "Implemented a major feature for course management, enabling tracking of user progress across courses. This functionality allows teachers to access recorded sessions and assignments, empowering them to catch up on missed live sessions and ensuring comprehensive learning experiences for users.",
        ],
    },
    {
        title: "Software Engineer",
        company_name: "Code Garage",
        icon: "codegarage",
        iconBg: "#E6DEDD",
        date: "April 2023 - August 2023",
        points: [
            "Contributed to Ruby on Rails and frontend projects at Code Garage, actively participating in development and implementation.",
            "Played a key role in project success, leveraging skills in both backend and frontend technologies.",
            "Collaborated with a skilled team to deliver effective solutions meeting client needs.",
        ],
    },
];


const projects = [
    {
        name: "Travel Booking Platform",
        description:
            "A comprehensive travel booking website built with Ruby on Rails, featuring destination browsing, camping bookings, and secure user authentication. Includes adventure activity listings and a seamless reservation flow.",
        tags: [
            {
                name: "rails",
                color: "blue-text-gradient",
            },
            {
                name: "ruby",
                color: "pink-text-gradient",
            },
            {
                name: "postgresql",
                color: "green-text-gradient",
            },
        ],
        image: travelWebsite,
        source_code_link: "https://github.com/arshtandon121/rails-travel-website",
    },
    {
        name: "Blog App (Ruby on Rails)",
        description:
            "Incorporated Devise gem for user authentication in the Blog App, ensuring secure access and management of user accounts. Enabled seamless CRUD operations for blog posts, enhancing user experience and content management capabilities.",
        tags: [
            {
                name: "rails",
                color: "blue-text-gradient",
            },
            {
                name: "devise",
                color: "green-text-gradient",
            },
            {
                name: "ruby",
                color: "pink-text-gradient",
            },
        ],
        image: "blogapp",
        source_code_link: "https://github.com/",
    },
    {
        name: "E-Commerce Websites",
        description:
            "Built an e-commerce website with React, leveraging Redux for state management and React Hooks for efficient state handling. Implemented seamless integration of Redux to manage global application state, enhancing user experience and scalability. Used stripe as payment method for online payments.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "redux",
                color: "green-text-gradient",
            },
            {
                name: "stripe",
                color: "pink-text-gradient",
            },
        ],
        image: "ecommerce",
        source_code_link: "https://github.com/",
    },
];

const testimonials = [

];

export { services, technologies, experiences, projects, testimonials };

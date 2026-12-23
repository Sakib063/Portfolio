// Everything on the home page, kept in step with the CV in src/assets.

export const CONTACT = {
    email: 'saadmansakib275@gmail.com',
    phone: '+880 1635-028005',
    linkedin: 'https://www.linkedin.com/in/saadman-sakib-m',
    github: 'https://github.com/Sakib063',
}

// Every job has the same shape: a four-step pipeline, then the rest of the work.
export const EXPERIENCE = [
    {
        role: 'Software Engineer (Backend)',
        company: 'Cocoon Agency',
        place: 'London, UK (remote)',
        dates: 'Jan 2026 – Dec 2026',
        pipeline: {
            caption: 'Scheduled market-data pipeline',
            steps: [
                {name: 'Third-party APIs', detail: 'Market data, fetched daily'},
                {name: 'FastAPI', detail: 'Scheduled pipeline'},
                {name: 'PostgreSQL', detail: 'Data storage'},
                {name: 'REST API', detail: 'Serves the frontend'},
            ],
        },
        points: [
            'Developed backend services with Python, FastAPI and Django.',
            'Added RESTful API endpoints to a legacy Django application.',
            'Worked on a microservice architecture around a primary application.',
            'Worked with a Celery worker service for daily background jobs.',
            'Worked with a FastAPI service hosting an AI chatbot and a RAG tool.',
        ],
    },
    {
        role: 'Software Developer (Full Stack)',
        company: 'iXora Solution Ltd.',
        place: 'Dhaka, Bangladesh',
        dates: 'Jan 2025 – Jan 2026',
        pipeline: {
            caption: 'Full-stack work, from app to database',
            steps: [
                {name: 'Flutter', detail: 'Cross-platform app screens'},
                {name: 'REST API', detail: 'Connects app and backend'},
                {name: 'Node.js', detail: 'Application backend'},
                {name: 'MongoDB', detail: 'Data storage'},
            ],
        },
        points: [
            'Developed the frontend of three cross-platform mobile apps with Flutter.',
            'Built UI screens and integrated them with backend REST APIs.',
            'Designed and built application backends with Node.js and MongoDB.',
            'Wrote project analysis and schedule estimates to support planning.',
        ],
    },
    {
        role: 'Laravel Developer Intern',
        company: 'Microdeft',
        place: 'Dhaka, Bangladesh',
        dates: 'May 2024 – Aug 2024',
        pipeline: {
            caption: 'Backend work, from request to database',
            steps: [
                {name: 'REST API', detail: 'Receives requests'},
                {name: 'Laravel', detail: 'MVC application modules'},
                {name: 'Eloquent ORM', detail: 'Models and queries'},
                {name: 'MySQL', detail: 'Data storage'},
            ],
        },
        points: [
            'Developed web application modules with the Laravel MVC framework.',
            'Built RESTful APIs.',
            'Used Eloquent ORM to work with MySQL databases.',
        ],
    },
]

export const SKILLS = [
    {group: 'Languages', items: 'Python, JavaScript, PHP, Java, C, C++, SQL, NoSQL'},
    {group: 'Backend', items: 'FastAPI, Django, Node.js, Laravel, Celery, RESTful APIs, microservices'},
    {group: 'Frontend', items: 'React, Next.js, Flutter, Tailwind CSS, Bootstrap, HTML, CSS'},
    {group: 'Databases and ORMs', items: 'PostgreSQL, MySQL, MongoDB, Prisma, Eloquent ORM'},
    {group: 'Tools', items: 'Git, GitHub, Docker, Claude Code, Cursor'},
    {group: 'Practices', items: 'Agile, Scrum, SDLC, SOLID principles, MVC, data structures and algorithms'},
]

export const PROJECTS = [
    {
        name: 'CEHRSR',
        description: 'Conveying Electronic Health Records and Synopsis Repository: a permissioned blockchain app where patients and doctors store medical data securely, with NLP summaries of a patient’s history.',
        tech: 'Next.js 14, Prisma, PostgreSQL, MultiChain, spaCy, Tailwind CSS',
        repo: 'CEHRSR',
        story: 'blockchain-saga',
    },
    {
        name: 'Easy E-Waste',
        description: 'Helps electrical and electronics manufacturers manage electronic waste through recycling, reuse and reduction.',
        tech: 'Laravel, MySQL, JavaScript, Bootstrap',
        repo: 'EasyEWaste',
    },
    {
        name: 'Home Automation',
        description: 'An IoT system that helps physically challenged people move around their homes with ease, with a web interface for family members to monitor activity.',
        tech: 'Arduino, ESP32, JavaScript',
        repo: 'techkriti',
        story: 'techkriti',
    },
    {
        name: 'AutoCare System',
        description: 'Connects car owners with service providers for appointment booking, with an online marketplace for car accessories.',
        tech: 'PHP, MySQL, Bootstrap',
        repo: 'AutoCare-System',
    },
    {
        name: 'UIU Content Bank',
        description: 'A desktop app for storing, sharing and downloading study materials such as PDFs, images and past papers.',
        tech: 'Java, JavaFX, MySQL',
        repo: 'UIU-content-bank',
    },
]

export const ACHIEVEMENTS = [
    {title: 'Coding Instructor', detail: 'UIU App Forum, United International University', year: '2024'},
    {title: 'Finalist, Embedded Systems', detail: 'Techkriti, IIT Kanpur, India', year: '2023', story: 'techkriti'},
    {title: 'First Runner-Up', detail: 'UIU CSE Project Showcase, United International University', year: '2022', story: 'error-sage'},
    {title: 'Honorable Mention', detail: 'UNHCR Committee, NDCMUN, Notre Dame College, Dhaka', year: '2018', story: 'redefining-diplomacy'},
]

export const EDUCATION = {
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'United International University',
    place: 'Dhaka, Bangladesh',
    dates: '2020 – 2024',
    result: 'CGPA 3.45 out of 4.00',
}

export const PAPER = {
    title: 'IoT-Based Object-Detection System to Safeguard Endangered Animals and Bolster Agricultural Farm Security',
    journal: 'Published in Future Internet, 15(12), 372',
    year: '2023',
    summary: 'Farmers often protect their land with electric fences, which can harm the endangered animals an ecosystem depends on. This paper proposes an object-detection system as the alternative.',
    href: 'https://doi.org/10.3390/fi15120372',
}

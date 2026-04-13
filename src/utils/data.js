import{
Code2,
Rocket,
Heart,
Coffee,
BookOpen,
Database,
Server,
Mail,
MapPin,
Phone,
Laptop2,
GraduationCapIcon,
Map,
Terminal,
} from "lucide-react";


import {FiGithub, FiLinkedin,} from "react-icons/fi";
import {FaReact, FaTelegramPlane, FaWhatsapp} from "react-icons/fa";

import PROJECT_IMG_1 from "../assets/images/quiz-app-project.png";
import PROJECT_IMG_2 from "../assets/images/social-app-project.png";
import PROJECT_IMG_3 from "../assets/images/portfolio-project.jpeg";
import PROJECT_IMG_4 from "../assets/images/weather-app-project.jpeg";
import PROJECT_IMG_5 from "../assets/images/shopping-cart-project.png";
import PROJECT_IMG_6 from "../assets/images/todo-app-project.jpeg";
import PROJECT_IMG_7 from "../assets/images/bootstrap-project.jpeg";
import PROJECT_IMG_8 from "../assets/images/first-project.png";

import { LayoutGroup } from "framer-motion";

export const SKILLS_CATEGORY = [
    {
        title: "Frontend",
        icon: Code2,
        description: "Crafting beautiful, responsive user interfaces",
        skills:[
            {name:"JavaScript",level:95,color:"bg-blue-500"},
            {name:"React",level:90,color:"bg-blue-600"},
            {name:"Next.js",level:88,color:"bg-green-700"},
            {name:"TypeScript",level:92,color:"bg-cyan-500"},
            {name:"SEO",level:85,color:"bg-pink-500"},
        ]

    },
    {
        title: "Backend",
        icon: Server,
        description: "Building robust server-side solutions",
        skills:[
            {name:"Node.js",level:90,color:"bg-green-500"},
            {name:"Express.js",level:88,color:"bg-gray-700"},
            {name:"Python",level:85,color:"bg-yellow-500"},
            {name:"PHP",level:80,color:"bg-pink-600"},
            {name:"REST APIs",level:92,color:"bg-orange-500"},
        ]

    },
    {
        title: "Database",
        icon: Database,
        description: "Managing and optimizing data storage",
        skills:[
            {name:"MongoDB",level:95,color:"bg-green-500"},
            {name:"MySQL",level:90,color:"bg-blue-600"},
            {name:"Firebase",level:88,color:"bg-red-800"},
            {name:"Oracle",level:92,color:"bg-indigo-500"},
            {name:"SPARQL",level:85,color:"bg-yellow-500"},
        ]

    },
    {
        title: "Styling, Design & Motion",
        icon: Server,
        description: "Bringing Web Pages to Life",
        skills:[
            {name:"CSS",level:90,color:"bg-green-500"},
            {name:"Tailwind CSS",level:88,color:"bg-gray-700"},
            {name:"Framer Motion",level:85,color:"bg-yellow-500"},
            {name:"Material UI",level:80,color:"bg-pink-600"},
            {name:"ShadCN",level:92,color:"bg-orange-500"},
        ]

    },
]

export const TECH_STACK = [
    "Vite",
    "Redux",
    "Axios",
    "Git",
    "GitHub",
    "JSON",
    "ASP.NET",
    "MariaDB",
    "GSAP",
    "Base UI",
    "Bootstrap",
    "SASS",
    "Email JS"
]

export const STATS = [
    {number:"4+", label: "Years Experience"},
    {number:"20+", label: "Tools & Technologies"},
    {number:"100%", label: "Client Satisfaction"},
];

export const PROJECTS=[
    {
        id:1,
        title:"Redux Quiz App",
        description: "React quiz app powered by Redux Toolkit with a modern responsive design styled using Tailwind CSS.",
        image:PROJECT_IMG_1,
        tags:["React","Vite","Redux Toolkit","Tailwind CSS","Lucide React","State Management"],
        liveUrl:"https://whard-quiz.netlify.app/",
        githubUrl:"https://github.com/whard-ghanem/react-redux-quiz-app",
        responsive:true,
        category:"Front-End",
    },
    {
        id:2,
        title:"Social App Interface",
        description: "Responsive interactive UI of a social media platform designed with React + Vite and Material UI components, design system, and icons.",
        image:PROJECT_IMG_2,
        tags:["React","Vite","Material UI","Styled Components","Material Icons","MUI Themes"],
        liveUrl:"https://whard-social.netlify.app/",
        githubUrl:"https://github.com/whard-ghanem/react-mui-social",
        responsive:true,
        category:"Front-End",
    },
    {
        id:3,
        title:"Developer Portfolio",
        description: "Personal portfolio website showcasing my skills, work experience, and latest projects. Developed with React, Tailwind, Framer Motion, and Email JS.",
        image:PROJECT_IMG_3,
        tags:["React","Vite","Tailwind CSS","Framer Motion","Lucide React","EmailJS"],
        liveUrl:"https://whard-ghanem.netlify.app/",
        githubUrl:"https://github.com/whard-ghanem/portfolio",
        responsive:true,
        category:"Front-End",
    },
    {
        id:4,
        title:"Weather App",
        description: "Live weather application that uses the Open Weather API, and features Dynamic Background with Unsplash API, Local Storage, Current Location API, and Live Search.",
        image:PROJECT_IMG_4,
        tags:["React","Vite","CSS","REST API","Axios","Local Storage","Live Search"],
        liveUrl:"https://whard-ghanem-react-weather-app.netlify.app/",
        githubUrl:"https://github.com/whard-ghanem/weather-app",
        responsive:true,
        category:"Front-End",
    },
    {
        id:5,
        title:"Shopping Cart",
        description: "Shopping cart application with CRUD features, where you can add, remove, and update items in the cart.",
        image:PROJECT_IMG_5,
        tags:["HTML","CSS","JavaScript","JSON","CRUD","Media Queries","Pseudo-Database"],
        liveUrl:"https://whard-ghanem.github.io/shopping-cart/",
        githubUrl:"https://github.com/whard-ghanem/shopping-cart",
        responsive:true,
        category:"Front-End",
    },
    {
        id:6,
        title:"Todo App",
        description: "Todo List CRUD application developed With React + Vite, using functional components, hooks, and plain CSS for styling.",
        image:PROJECT_IMG_6,
        tags:["React","Vite","CSS","CRUD","State Management","Local Storage"],
        liveUrl:"https://whard-ghanem-react-vite-todo-app.netlify.app/",
        githubUrl:"https://github.com/whard-ghanem/react-vite-todo-app",
        responsive:true,
        category:"Front-End",
    },
    {
        id:7,
        title:"Bootstrap Landing Page",
        description: "Static landing page with sign up and sign in pages. Styled using Bootstrap CSS with a responsive design that works on various screens and devices.",
        image:PROJECT_IMG_7,
        tags:["HTML","Bootstrap","CSS","Responsive","Static"],
        liveUrl:"https://whard-ghanem-bootstrap-project.netlify.app/home",
        githubUrl:"https://github.com/whard-ghanem/bootstrap-project",
        responsive:true,
        category:"Front-End",
    },
    {
        id:8,
        title:"My First Project",
        description: "The first ever project in my coding journey. A static landing page using old HTML table trick to format the entire page. the code is very messy, but it holds a special place in my heart.",
        image:PROJECT_IMG_8,
        tags:["HTML","CSS","Tables","static"],
        liveUrl:"https://whard-ghanem-first-project.netlify.app/",
        githubUrl:"https://github.com/whard-ghanem/landing-page",
        responsive:false,
        category:"Front-End",
    },
];

export const JOURNEY_STEPS=[
    {
        year: "2020",
        title:"Started Coding Journey",
        company:"Self-Taught",
        description: "Discovered my passion for programming and began teaching myself the fundementals, exploring web development with curiosity and persistence.",
        icon:Map,
        color:"bg-purple-500",
    },
    {
        year: "2022",
        title:"First Internship",
        company:"XCORE for Technical Solutions",
        description: "Gained hands-on experience building real projects and understanding how development works in teams.",
        icon:Rocket,
        color:"bg-amber-500",
    },
    {
        year: "2023",
        title:"Front-End Team Member",
        company:"XCORE for Technical Solutions",
        description: "Contributed to various projects by completing tasks, debugging error, optimizing code base, and improving UI design and overall project flow. ",
        icon:Laptop2,
        color:"bg-cyan-600",
    },
    {
        year: "2024",
        title:"Information Technology Degree",
        company:"Syrian Virtual University - Faculty of Information Technology",
        description: "Completed a five year Information Technology program and graduated with a Bachelor of Engineering, majored in Software Development.",
        icon:GraduationCapIcon,
        color:"bg-emerald-600",
    },
    {
        year: "2025",
        title:"Junior Front-End Developer",
        company:"Future Vision Software Development",
        description: "Focused on crafting smooth responsive interfaces, optimizing performances, and improving user experience through clean, efficient code.",
        icon:Terminal,
        color:"bg-rose-500",
    },
    {
        year: "2026",
        title:"Front-End Developer",
        company:"Studio Forty Digital Marketing & Visualization",
        description: "Continued growing as a developer, collaborating across teams to build scalable, modern web apps and deliver high-quality, maintainable interfaces.",
        icon:FaReact,
        color:"bg-teal-700",
    },
];

export const PASSIONS = [
    {
        icon: Heart,
        title:"User Experience",
        description:"Crafting intuitive interfaces that users love",
    },
    {
        icon:Coffee,
        title: "Problem Solving",
        description:"Turning complex challenges into elegant solutions",
    },
    {
        icon: BookOpen,
        title:"Continuous Learning",
        description:"Always exploring new technologies and best practices",
    },
];

export const SOCIAL_LINKS = [
    {
        name:"Github",
        icon:FiGithub,
        url:"https://github.com/whard-ghanem",
        color:"hover:text-white",
        bgcolor:"hover:bg-black/75",
    },
    {
        name:"LinkedIn",
        icon:FiLinkedin,
        url:"https://www.linkedin.com/in/whard-ghanem/",
        color:"hover:text-blue-400",
        bgcolor:"hover:bg-blue-500/10",
    },
    {
        name:"WhatsApp",
        icon:FaWhatsapp,
        url:"https://wa.me/971544171746",
        color:"hover:text-emerald-400",
        bgcolor:"hover:bg-emerald-500/10",
    },
    {
        name:"Telegram",
        icon:FaTelegramPlane,
        url:"https://t.me/whard_ghanem",
        color:"hover:text-sky-400",
        bgcolor:"hover:bg-sky-500/10",
    },
    {
        name:"Email",
        icon:Mail,
        url:"mailto:whard.ghanem@hotmail.com",
        color:"hover:text-amber-400",
        bgcolor:"hover:bg-amber-500/10",
    },
];


export const CONTACT_INFO = [
    {
        icon: MapPin,
        label:"Location",
        value: "Dubai, UAE",
    },
    {
        icon: Mail,
        label:"Email",
        value: "whard.ghanem@hotmail.com",
    },
    {
        icon: Phone,
        label:"Phone",
        value: "0544171746",
    },
];

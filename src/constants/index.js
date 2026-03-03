import {
  car,
  contact,
  css,
  git,
  github,
  html,
  javascript,
  linkedin,
  pricewise,
  react,
  snapgram,
  tailwindcss,
  threads,
} from "../assets/icons";

export const skills = [
  {
    imageUrl: html,
    name: "HTML",
    type: "Frontend",
  },
  {
    imageUrl: css,
    name: "CSS",
    type: "Frontend",
  },
  {
    imageUrl: javascript,
    name: "JavaScript",
    type: "Language",
  },
  {
    imageUrl: react,
    name: "React",
    type: "Frontend",
  },
  {
    imageUrl: tailwindcss,
    name: "Tailwind CSS",
    type: "Frontend",
  },

  {
    imageUrl: git,
    name: "Git",
    type: "Version Control",
  },
  {
    imageUrl: github,
    name: "GitHub",
    type: "Version Control",
  },
];

export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "",
  },
  {
    name: "GitHub",
    iconUrl: github,
    link: "",
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: "",
  },
];

export const projects = [
  {
    iconUrl: pricewise,
    theme: "btn-back-red",
    name: "Weather Dashboard",
    description:
      "Developed an interactive web application that provides real-time weather updates for any location. The application features a clean and responsive design, allowing users to search for cities and view current weather conditions, including temperature, humidity, and wind speed. Integrated with a weather API to fetch accurate data and implemented user-friendly features such as location-based search and weather icons.",
    link: "",
  },
  {
    iconUrl: threads,
    theme: "btn-back-green",
    name: "Personal Portfolio Website",
    description:
      "Created a personal portfolio website to showcase projects, skills, and experiences. The website features a modern, responsive design with sections for an about me page, project gallery, resume download, and contact form. Utilized HTML, CSS, and JavaScript to build an engaging and interactive user experience.",
    link: "",
  },
  {
    iconUrl: car,
    theme: "btn-back-blue",
    name: "Recipe Finder",
    description:
      " Developed a web application that allows users to search for recipes based on ingredients they have at home. The application features a clean and intuitive interface, with search functionality, recipe details, and step-by-step cooking instructions. Integrated with a recipe API to fetch and display a variety of recipes.",
    link: "",
  },
  {
    iconUrl: snapgram,
    theme: "btn-back-pink",
    name: "Task Manager",
    description:
      "Built a task management web application to help users organize their daily activities. The application includes features such as task creation, editing, deletion, and categorization. Implemented a responsive design to ensure usability across different devices and used local storage to save tasks persistently",
    link: "",
  },
];

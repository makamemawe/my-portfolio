
import Image from 'next/image';
import Metadata from '../components/Metadata';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with payment processing, inventory management, and analytics dashboard.",
      image: "/ec.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A productivity application for teams to manage projects and tasks with real-time collaboration features.",
      image: "/images/web.jpg",
      technologies: ["React", "Firebase", "Material UI", "Redux"],
      liveUrl: "#",
      githubUrl: "https://github.com/makamemawe/vote-book-system",
      category: "Frontend"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A responsive weather application that provides current conditions and forecasts for any location worldwide.",
      image: "/images/weather.jpg",
      technologies: ["React", "OpenWeather API", "Chart.js", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "https://github.com/makamemawe/weather-app",
      category: "Frontend"
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "A dashboard for tracking and analyzing social media performance across multiple platforms with data visualization.",
      image: "/differ.jpg",
      technologies: ["Next.js", "D3.js", "Express", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
      category: "FullStack"
    },
    {
      id: 5,
      title: "Fitness Tracker",
      description: "A mobile-first application for tracking workouts, nutrition, and health metrics with personalized recommendations.",
      image: "/fitness.jpg",
      technologies: ["React Native", "Node.js", "MongoDB", "GraphQL"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Mobile"
    },
    {
      id: 6,
      title: "Portfolio Website Template",
      description: "A customizable portfolio template for developers and designers with modern design and responsive layout.",
      image: "/shop.jpg",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Frontend"
    }
  ];

  const categories = ["All", "Frontend", "Full Stack", "Mobile"];

  return (
    <div className="min-h-screen py-12">
      <Metadata
        title="My Projects - makame mawe"
        description="Explore my portfolio of web development projects showcasing my skills in React, Node.js, and modern web technologies."
        keywords="projects, portfolio, developer, React, Node.js, JavaScript, web development, Makame Mawe"
      />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">My Projects</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Here are some of my recent projects. Each project reflects my passion for clean code, 
            great user experiences, and solving real-world problems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button 
              key={index} 
              className={`px-6 py-2 rounded-full font-medium ${
                category === "All" 
                  ? "bg-blue-600 text-white hover:bg-blue-800 transition duration-300" 
                  : "bg-gray-700 text-gray-200 hover:bg-gray-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-500 text-sm"> <Image
                                                                                src={project.image}
                                                                                alt="Programming"
                                                                                width={800}
                                                                                height={400}
                                                                                className="w-full h-60 opacity-85 object-cover object-center border-2 rounded-xl"
                              /> </span>
                            </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span 
                      key={index} 
                      className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between">
                  <a 
                    href={project.liveUrl} 
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                  >
                    Live Demo
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 12h6m0 0v6m0-6l-6-6" />
                    </svg>
                  </a>
                  <a 
                    href={project.githubUrl} 
                    className="text-gray-600 hover:text-gray-900 font-medium flex items-center"
                  >
                    GitHub
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Want to see more?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            I have many more projects available on my GitHub profile. Feel free to explore and see my latest work.
          </p>
          <a 
            href="#" 
            className="inline-block bg-gray-800 text-white font-bold py-3 px-8 rounded-full hover:bg-black transition duration-300"
          >
            View GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
}
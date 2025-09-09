'use client';
import { motion } from 'framer-motion';
import Image from 'next/image'; // Import Image from next/image if you want to use it for images
import Link from 'next/link';
import {
  SiAmazon,
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact
} from 'react-icons/si';
import Metadata from './components/Metadata';


export default function Home() {

  const skills = [
  { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'React', icon: <SiReact className="text-blue-500 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'Node.js', icon: <SiNodedotjs className="text-green-600 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'CSS3', icon: <SiCss3 className="text-blue-600 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'HTML5', icon: <SiHtml5 className="text-orange-500 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'Python', icon: <SiPython className="text-yellow-500 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-green-700 text-4xl mx-auto hover:animate-bounce transition-all" /> },
  { name: 'AWS', icon: <SiAmazon className="text-orange-400 text-4xl mx-auto hover:animate-bounce transition-all" /> }
  ];

  const projects = [
  {
    name: 'E-commerce',
    description: 'An online store built with a full-stack MERN setup, featuring real-time payments, cart, and admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: '/images/programing.jpg', // Replace with actual image path
  },
  {
    name: 'School Management',
    description: 'A complete platform for managing students, teachers, and classes with role-based access.',
    tech: ['Next.js', 'Express', 'MySQL'],
    image: '/images/projct.jpg',
  },
  {
    name: 'Promotion Application',
    description: 'A system to apply and track staff promotions, with user dashboards and admin approvals.',
    tech: ['Next.js', 'Express', 'MongoDB'],
    image: '/images/start.jpg',
  },
];
  

  return (
    <div className="min-h-screen">
      <Metadata title="Makame Mawe | Portfolio" />
      <section 
  className="bg-[url('/backg.jpg')] opacity-45 bg-cover bg-center bg-no-repeat text-white py-20"
>
  <div className="bg-[url('/backg.jpg')] bg-cover bg-center bg-no-repeat text-white py-20">
    <div className="container mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Hi, I&apos;m Makame Mawe
      </h1>
      <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
        Full Stack Developer & UI/UX Enthusiast
      </p>
      <p className="text-lg mb-10 max-w-2xl mx-auto">
        I build exceptional digital experiences that are fast, accessible, and visually appealing.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link
          href="/projects"
          className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
        >
          View My Work
        </Link>
        <Link
          href="/contact"
          className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-blue-900 transition duration-300"
        >
          Contact Me
        </Link>
      </div>
    </div>
  </div>
</section>


      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <div className="bg-[url('/dv.jpg')] bg-cover bg-center bg-no-repeat text-white py-20 rounded-xl w-full h-96" />
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
              <p className="text-lg mb-6">
                I&apos;m a passionate full-stack developer with over 5 years of experience in creating
                robust applications and websites. I specialize in JavaScript, React, Node.js, and
                modern web technologies.
              </p>
              <p className="text-lg mb-6">
                My approach combines technical expertise with an eye for design, ensuring that
                the applications I build are not only functional but also provide an exceptional
                user experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-blue-950 rounded-lg shadow-md p-4 flex-1 min-w-[120px] text-center">
                  <h4 className="font-bold text-2xl">5+</h4>
                  <p>Projects</p>
                </div>
                <div className="bg-blue-900 rounded-lg shadow-md p-4 flex-1 min-w-[120px] text-center">
                  <h4 className="font-bold text-2xl">2+</h4>
                  <p>Years Experience</p>
                </div>
                <div className="bg-blue-800 rounded-lg shadow-md p-4 flex-1 min-w-[120px] text-center">
                  <h4 className="font-bold text-2xl">20+</h4>
                  <p>Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Preview */}
<section className="py-20">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
      <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
      <p className="mt-6 text-lg max-w-2xl mx-auto">
        I&apos;ve worked with a range of technologies in the web development world.
      </p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
  {skills.map((skill) => (
    <div
      key={skill.name}
      className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-shadow"
    >
      <motion.div
  whileHover={{ scale: 1.2, rotate: 5 }}
  transition={{ type: 'spring', stiffness: 300 }}
  className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gray-100 hover:scale-110 transition-transform duration-300"
>
  {skill.icon}
</motion.div>
      <h3 className="font-bold text-lg mt-4">{skill.name}</h3>
    </div>
  ))}
</div>

    <div className="text-center mt-12">
      <Link
        href="/skills"
        className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300"
      >
        View All Skills
      </Link>
    </div>
  </div>
</section>


       <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="mt-6 text-lg max-w-2xl mx-auto">
            Here are some of my recent projects. Each one reflects my passion for clean code and user-first design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              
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
                <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-lg mb-10">
              I&apos;m currently available for freelance work and open to new opportunities.
              Feel free to reach out if you want to collaborate or just say hello!
            </p>
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );}
import Metadata from '../components/Metadata';

export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "Angular.js", level: 60 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 80 },
        { name: "Redux", level: 80 },
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express", level: 80 },
        { name: "Java", level: 75 },
        { name: "Spring Boot", level: 70 },
        { name: "RESTful APIs", level: 90 },
        { name: "GraphQL", level: 70 },
        { name: "MongoDB", level: 80 },
        { name: "Mysql", level: 90 },
      ]
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Docker", level: 75 },
        { name: "AWS", level: 70 },
        { name: "Vercel", level: 85 },
        { name: "Jest", level: 80 },
        { name: "Webpack", level: 75 },
        { name: "Figma", level: 80 },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[url('/images/about2.jpg')] bg-cover bg-center bg-no-repeat text-white py-20">
      <Metadata
        title="My Skills - Makame Mawe"
        description="Discover the technologies and tools I specialize in as a full-stack developer."
        keywords="skills, developer, portfolio, full-stack, React, Node.js, JavaScript, web development, technologies"
      />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">My Skills</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            I&apos;ve worked with a range of technologies in the web development world, 
            from front-end to back-end, and everything in between.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">{category.category}</h2>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-blue-600 font-medium">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-blue-600 h-2.5 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg shadow-lg p-8 text-white">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">My Approach</h2>
            <div className="w-20 h-1 bg-white mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white text-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.162-3.162l-.477-2.387a2 2 0 00-.547-1.022L9.572 4.572a2 2 0 00-1.84-1.09L4.572 3.2a2 2 0 00-2.17 2.17l.28 3.15c.07.78.3 1.55.68 2.25l1.51 2.85a2 2 0 001.42 1.42l2.85 1.51c.7.38 1.47.61 2.25.68l3.15.28a2 2 0 002.17-2.17l-.28-3.15z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Modern Tools</h3>
              <p>
                I stay up-to-date with the latest technologies and tools to ensure 
                I&apos;m always using the best solutions for each project.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white text-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Performance</h3>
              <p>
                I focus on building fast, efficient applications that provide a 
                seamless experience for users across all devices.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white text-blue-900 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 1.1.9 2 2 2h12a2 2 0 002-2V9a2 2 0 00-2-2H6a2 2 0 00-2-2V7z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Clean Code</h3>
              <p>
                I believe in writing clean, maintainable code that&apos;s easy to understand 
                and extend, following best practices and design patterns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
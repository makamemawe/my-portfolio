

import Metadata from '../components/Metadata';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      company: "Tech Innovations Inc.",
      position: "Senior Full Stack Developer",
      duration: "2024 - Present",
      description: "Leading development of customer-facing applications and mentoring junior developers. Implemented modern React patterns and improved application performance by 40%.",
      achievements: [
        "Led the migration of legacy systems to modern React/Node.js stack",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Mentored 5 junior developers and conducted technical interviews"
      ]
    },
    {
      id: 2,
      company: "Digital Solutions LLC",
      position: "Frontend Developer",
      duration: "2022 - 2024",
      description: "Developed responsive web applications for clients in various industries. Collaborated with UX designers to implement pixel-perfect interfaces.",
      achievements: [
        "Built 15+ client websites using React and Next.js",
        "Reduced page load times by 35% through optimization techniques",
        "Implemented design system used across all client projects"
      ]
    },
    {
      id: 3,
      company: "WebCraft Studios",
      position: "Junior Web Developer",
      duration: "2021 - 2022",
      description: "Created and maintained websites for small businesses. Gained experience in responsive design and cross-browser compatibility.",
      achievements: [
        "Developed 20+ websites for local businesses",
        "Implemented SEO best practices improving client visibility",
        "Created reusable components library for faster development"
      ]
    }
  ];

  const education = [
    {
      id: 1,
      institution: "State University of Zanzibar",
      degree: "Bachelor of Information Technology and Application",
      duration: "2021 - 2024",
      description: "Graduated with honors. Focused on software engineering, algorithms, and web technologies."
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <Metadata
        title="My Experience - Makame Mawe"
        description="Explore my professional experience and career journey as a full-stack developer."
        keywords="experience, career, developer, portfolio, full-stack, React, Node.js, JavaScript, web development"
      />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">My Experience</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            A timeline of my professional journey and the experiences that have shaped my career.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center">Work Experience</h2>
          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-600"></div>
            
            {experiences.map((experience, index) => (
              <div 
                key={experience.id} 
                className={`mb-12 flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="md:w-1/2 mb-4 md:mb-0 md:px-8">
                  <div className={`bg-white rounded-lg shadow-lg p-6 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <span className="text-blue-600 font-bold">{experience.duration}</span>
                    <h3 className="text-xl font-bold mt-2">{experience.position}</h3>
                    <h4 className="text-lg font-medium mb-4">{experience.company}</h4>
                    <p className="mb-4">{experience.description}</p>
                    <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      {experience.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start">
                          {index % 2 === 0 ? (
                            <>
                              <span className="md:ml-2 text-gray-600">{achievement}</span>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 flex-shrink-0 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            </>
                          ) : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 flex-shrink-0 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span className="md:mr-2 text-gray-600">{achievement}</span>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="md:w-1/2 flex justify-center md:justify-start">
                  <div className="flex items-center justify-center md:justify-start w-full md:w-auto">
                    <div className="md:hidden absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                    <div className="hidden md:block w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                </div>
                <div className="md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <h2 className="text-3xl font-bold mb-12 text-center">Education</h2>
          <div className="max-w-3xl mx-auto">
            {education.map((edu) => (
              <div key={edu.id} className="bg-white rounded-lg shadow-lg p-8 mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <h4 className="text-lg font-medium text-blue-600">{edu.institution}</h4>
                  </div>
                  <span className="mt-2 md:mt-0 bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                    {edu.duration}
                  </span>
                </div>
                <p className="text-gray-600">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
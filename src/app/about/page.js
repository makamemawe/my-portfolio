import Metadata from '../components/Metadata';

export default function About() {
  return (
    <div className="min-h-screen bg-[url('/images/about.jpg')] bg-cover bg-center bg-no-repeat text-white py-20">
      <Metadata
        title="About Me - makame mawe "
        description="Learn more about makame mawe, a full-stack developer with over 4 years of experience in creating robust applications and websites."
        keywords="about, developer, portfolio, full-stack, React, Node.js, JavaScript, java, spring boot, python web development, Makame Mawe"
      />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/3">
            <div className="bg-[url('/images/pcs.jpg')] bg-cover bg-center bg-no-repeat py-20 w-full h-96 mx-auto" />
          </div>
          <div className="md:w-2/3">
            <h2 className="text-3xl font-bold mb-6">My Journey</h2>
            <p className="text-lg mb-6">
              I&apos;m a passionate full-stack developer with over 5 years of experience in creating 
              robust applications and websites. My journey in tech began when I was in college, 
              where I discovered my love for problem-solving and creating digital solutions.
            </p>
            <p className="text-lg mb-6">
              I specialize in JavaScript ecosystems, particularly React and Node.js, and have 
              worked with various databases and cloud platforms. My approach combines technical 
              expertise with an eye for design, ensuring that the applications I build are not 
              only functional but also provide an exceptional user experience.
            </p>
            <p className="text-lg">
              When I&apos;m not coding, you can find me contributing to open-source projects, writing 
              technical articles, or exploring new technologies in the ever-evolving world of web development.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">My Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Performance</h3>
              <p>
                I believe in building fast, efficient applications that provide a seamless 
                experience for users.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Security</h3>
              <p>
                Security is not an afterthought but a fundamental part of my development process.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Accessibility</h3>
              <p>
                I strive to make the web accessible to everyone, regardless of their abilities or devices.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Education & Certifications</h2>
          <div className="max-w-3xl mx-auto text-left">
            <div className="border-l-2 border-blue-600 pl-6 ml-4">
              <div className="mb-10 relative">
                <div className="absolute -left-8 top-0 bg-blue-600 rounded-full w-6 h-6"></div>
                <h3 className="text-xl font-bold">Bachelor of  information technology and application</h3>
                <p className="text-blue-600 font-medium">State University of Zanzibar | 2021 - 2024</p>
                <p className="mt-2">
                  Focused on software engineering, algorithms, and web technologies. Graduated with honors.
                </p>
              </div>
              <div className="mb-10 relative">
                <div className="absolute -left-8 top-0 bg-blue-600 rounded-full w-6 h-6"></div>
                <h3 className="text-xl font-bold">AWS Certified Developer</h3>
                <p className="text-blue-600 font-medium">Amazon Web Services | 2024</p>
                <p className="mt-2">
                  Certification validating my skills in developing and maintaining applications 
                  on the AWS platform.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-8 top-0 bg-blue-600 rounded-full w-6 h-6"></div>
                <h3 className="text-xl font-bold">Google UX Design Certificate</h3>
                <p className="text-blue-600 font-medium">Google Career Certificates | 2025</p>
                <p className="mt-2">
                  Certificate program covering user experience principles, wireframing, prototyping, 
                  and usability testing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
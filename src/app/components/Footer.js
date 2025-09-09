'use client';
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-4 space-y-10">

        {/* Logo and Navigation */}
        <div className="flex flex-col items-center space-y-6">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Logo"
              width={80}
              height={80}
              className="rounded-xl shadow-md hover:scale-105 transition-transform duration-300 ease-in-out"
            />
          </Link>

          <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <li key={item}>
                <Link
                  href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                  className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 px-2 py-1 rounded"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center gap-6">
          <a
        href="https://github.com/makamemawe"
        aria-label="GitHub"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors p-2 rounded-full focus:ring-2 focus:ring-white"
        >
        <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
            fillRule="evenodd"
            d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.385.6.113.793-.26.793-.577v-2.04c-3.338.726-4.033-1.416-4.033-1.416-.546-1.385-1.333-1.753-1.333-1.753-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.107-.775.418-1.305.762-1.605-2.665-.304-5.466-1.334-5.466-5.933 0-1.31.47-2.382 1.236-3.222-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.552 3.296-1.23 3.296-1.23.653 1.652.242 2.873.118 3.176.77.84 1.235 1.912 1.235 3.222 0 4.61-2.803 5.625-5.475 5.922.43.37.823 1.102.823 2.222v3.293c0 .32.192.694.8.576C20.565 21.797 24 17.297 24 12c0-6.63-5.37-12-12-12z"
            clipRule="evenodd"
            />
        </svg>
</a>

          <a
  href="https://www.linkedin.com/in/YOUR_USERNAME"
  aria-label="LinkedIn"
  target="_blank"
  rel="noopener noreferrer"
  className="text-gray-400 hover:text-white transition-colors p-2 rounded-full focus:ring-2 focus:ring-white"
>
  <svg
    className="w-6 h-6"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20.452 20.452h-3.555v-5.569c0-1.328-.027-3.041-1.852-3.041-1.853 0-2.136 1.446-2.136 2.939v5.671H9.355V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.37-1.852 3.602 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433c-1.144 0-2.069-.926-2.069-2.07 0-1.144.925-2.07 2.07-2.07s2.07.926 2.07 2.07c0 1.144-.926 2.07-2.07 2.07zM6.823 20.452H3.85V9h2.973v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.554C0 23.229.792 24 1.771 24h20.451C23.2 24 24 23.229 24 22.277V1.723C24 .771 23.2 0 22.225 0z" />
  </svg>
</a>


          <a
  href="https://twitter.com/YOUR_USERNAME"
  aria-label="Twitter"
  target="_blank"
  rel="noopener noreferrer"
  className="text-gray-400 hover:text-white transition-colors p-2 rounded-full focus:ring-2 focus:ring-white"
>
  <svg
    className="w-6 h-6"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775a4.932 4.932 0 0 0 2.163-2.724 9.864 9.864 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.379 4.482A13.978 13.978 0 0 1 1.671 3.149 4.916 4.916 0 0 0 3.18 9.724a4.902 4.902 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084 4.928 4.928 0 0 0 4.6 3.417A9.867 9.867 0 0 1 0 19.54a13.94 13.94 0 0 0 7.548 2.212c9.058 0 14.01-7.506 14.01-14.009 0-.213-.005-.426-.014-.637A10.012 10.012 0 0 0 24 4.59z" />
  </svg>
</a>

        </div>

        <div className="text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

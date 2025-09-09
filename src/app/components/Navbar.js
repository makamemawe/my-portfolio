import Image from 'next/image';
import Link from 'next/link';
import DarkModeToggle from './DarkModeToggle';

const Navbar = () => {
    return (
        <header className="bg-gray-900 text-white shadow-lg">
            <div className="container mx-auto px-4 py-3">
                <nav className="flex flex-col sm:flex-row justify-between items-center gap-4" role="navigation" aria-label="Main navigation">
                    <Link href="/" className="text-2xl font-bold tracking-tight hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
                        <Image src="/logo.png" alt="Logo" width={90} height={90} className="rounded-xl shadow-md hover:scale-105 transition-transform duration-300 ease-in-out" />
                    </Link>
                    <div className="flex items-center gap-6">
                        <ul className="flex flex-wrap justify-center gap-6 font-medium">
                            <li>
                                <Link href="/" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/skills" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
                                    Skills
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/experience" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
                                    Experience
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                        <DarkModeToggle />
                    </div>
                </nav>
            </div>
        </header>
     );
}
 
export default Navbar;
import { DarkModeProvider } from "./components/DarkModeContext";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";

// Hii ndio metadata yako
export const metadata = {
  title: "Makame Mawe | Portfolio",
  description: "Personal portfolio of Makame Mawe, a full-stack developer...",
  keywords: [
    "developer",
    "portfolio",
    "full-stack",
    "React",
    "Node.js",
    "JavaScript",
    "web development"
  ],
  authors: [{ name: "Makame Mawe", url: "https://makamemawe.com" }],
  openGraph: {
    type: "website",
    url: "https://makamemawe.com",
    title: "Makame Mawe | Portfolio",
    description: "Personal portfolio of Makame Mawe, a full-stack developer...",
    images: ["/logo.png"]
  },
  twitter: {
    card: "summary_large_image",
    site: "@alexjohnson",
    title: "Makame Mawe | Portfolio",
    description: "Personal portfolio of Makame Mawe, a full-stack developer...",
    images: ["/logo.png"]
  },
  icons: {
    icon: "/logo.png"
  },
  themeColor: "#1e40af"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <DarkModeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </DarkModeProvider>
      </body>
    </html>
  );
}

import Head from "next/head";

export default function Metadata({
  title = "Portfolio-website",
  description = "Personal portfolio of Makame Mawe, a full-stack developer...",
  image = "/logo.png",
  url = "https://makamemawe.com",
  keywords = "developer, portfolio, full-stack, React, Node.js, JavaScript, web development",
  structuredData = null
}) {
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Makame Mawe",
    "url": url,
    "image": image,
    "sameAs": [
      "https://github.com/alexjohnson",
      "https://linkedin.com/in/alexjohnson",
      "https://twitter.com/alexjohnson"
    ],
    "jobTitle": "Full Stack Developer",
    "worksFor": { "@type": "Organization", "name": "Freelance" },
    "description": description
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Makame Mawe" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData || defaultStructuredData)
        }}
      />

      <meta name="theme-color" content="#1e40af" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" href="/logo.png" />
    </Head>
  );
}

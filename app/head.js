export default function Head() {
  return (
    <>
      <link rel="canonical" href="https://tristan-namingit.vercel.app" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Tristan Jeriz T. Namingit",
            url: "https://tristan-namingit.vercel.app",
            sameAs: [
              "https://github.com/desolation01",
              "https://www.linkedin.com/in/tristan-namingit-542498429/",
            ],
            image: "https://tristan-namingit.vercel.app/placeholder-user.jpg",
            jobTitle: "Full Stack Developer",
            worksFor: {
              "@type": "Organization",
              name: "Freelance",
            },
          }),
        }}
      />
    </>
  )
}

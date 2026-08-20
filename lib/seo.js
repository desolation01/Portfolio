const baseUrl = "https://tristan-namingit.vercel.app"

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tristan Jeriz T. Namingit",
  url: baseUrl,
  sameAs: [
    "https://github.com/desolation01",
    "https://www.linkedin.com/in/tristan-namingit-542498429/",
  ],
  image: baseUrl + "/placeholder-user.jpg",
}

const defaultMetadata = {
  title: "Tristan Namingit | Full Stack Developer",
  description:
    "Full stack developer building web applications end to end — React, Next.js, Node.js, and SQL. Interactive portfolio with Windows 10 desktop interface.",
  url: baseUrl,
  image: baseUrl + "/placeholder-user.jpg",
  siteName: "Tristan Namingit Portfolio",
  creator: "@desolation01",
}

export function generateMetadata(overrides = {}) {
  const { title, description, url, image, siteName, creator } = {
    ...defaultMetadata,
    ...overrides,
  }

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator,
    },
    alternates: {
      canonical: url,
    },
    authors: [{ name: "Tristan Jeriz T. Namingit", url: "https://github.com/desolation01" }],
    creator: "Tristan Namingit",
  }
}

export { personSchema, defaultMetadata }

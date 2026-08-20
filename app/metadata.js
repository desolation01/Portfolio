export default function generateMetadata() {
  const title = "Tristan Namingit | Full Stack Developer"
  const description =
    "Full stack developer building web applications end to end — React, Next.js, Node.js, and SQL. Interactive portfolio with Windows 10 desktop interface."
  const url = "https://tristan-namingit.vercel.app"
  const ogImage = "https://tristan-namingit.vercel.app/images/og-image.png"

  return {
    title,
    description,
    metadataBase: new URL(url),
    openGraph: {
      title,
      description,
      url,
      siteName: "Tristan Namingit Portfolio",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "Tristan Namingit Portfolio",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@desolation01",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: url,
    },
    authors: [{ name: "Tristan Jeriz T. Namingit", url: "https://github.com/desolation01" }],
    creator: "Tristan Namingit",
    publisher: "Tristan Namingit",
    keywords: [
      "portfolio",
      "windows 10",
      "ui clone",
      "web developer",
      "react",
      "next.js",
      "interactive portfolio",
      "tristan namingit",
      "frontend developer",
      "full stack developer",
    ],
  }
}

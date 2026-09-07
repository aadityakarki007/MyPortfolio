// app/layout.js
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SITE_URL = 'https://aadityakarki.com.np';
const FULL_NAME = 'Aaditya Karki';
const TAGLINE = 'Full-Stack Web Developer & Computer Science Student from Kathmandu, Nepal';
const DESCRIPTION =
  'Aaditya Karki is a Full-Stack Web Developer and Computer Science student at IIMS College, Kathmandu, Nepal. He builds modern, scalable web applications using the MERN stack (MongoDB, Express, React, Next.js) and is passionate about cybersecurity and UI/UX.';

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${FULL_NAME} | Full-Stack Web Developer`,
    template: `%s | ${FULL_NAME}`,
  },
  description: DESCRIPTION,

  keywords: [
    'Aaditya Karki',
    'Aaditya Karki developer',
    'Aaditya Karki Nepal',
    'Aaditya Karki IIMS',
    'Aaditya Karki portfolio',
    'full stack developer Nepal',
    'MERN stack developer Kathmandu',
    'Next.js developer Nepal',
    'React developer Nepal',
    'web developer Kathmandu',
    'cybersecurity Nepal',
    'freelance developer Nepal',
  ],

  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  publisher: FULL_NAME,

  alternates: {
    canonical: SITE_URL,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: `${FULL_NAME} | Portfolio`,
    title: `${FULL_NAME} | Full-Stack Web Developer`,
    description: DESCRIPTION,
    images: [
      {
        url: '/ak.png',
        width: 1200,
        height: 630,
        alt: `${FULL_NAME} – Full-Stack Web Developer from Nepal`,
        type: 'image/png',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: `${FULL_NAME} | Full-Stack Web Developer`,
    description: DESCRIPTION,
    images: ['/ak.png'],
    creator: '@aadityakarki',
  },

  verification: {
    // Add your Google Search Console verification token here if you have one
    // google: 'your-google-site-verification-token',
  },
};

// JSON-LD structured data – Person + WebSite schemas
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: FULL_NAME,
      alternateName: ['Aaditya', 'Aaditya Karki developer', 'aadityakarki007'],
      description: TAGLINE,
      url: SITE_URL,
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/ak.png`,
        width: 400,
        height: 400,
      },
      jobTitle: 'Full-Stack Web Developer',
      worksFor: {
        '@type': 'Organization',
        name: 'Freelance',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'IIMS College',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kathmandu',
          addressCountry: 'NP',
        },
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kathmandu',
        addressCountry: 'NP',
      },
      knowsAbout: [
        'Web Development',
        'React',
        'Next.js',
        'Node.js',
        'MongoDB',
        'Cybersecurity',
        'Full-Stack Development',
        'JavaScript',
        'TypeScript',
        'Tailwind CSS',
      ],
      sameAs: [
        'https://github.com/aadityakarki007/',
        'https://www.linkedin.com/in/aadityakarki/',
        'https://www.upwork.com/freelancers/~014f92e58420cc929e',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${FULL_NAME} | Portfolio`,
      description: DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#person` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/blogs?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </head>
        <body className="bg-darkbg text-white antialiased selection:bg-accent selection:text-black">
          <Navbar />
          {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}


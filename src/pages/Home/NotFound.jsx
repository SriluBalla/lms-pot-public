import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@components/Layout/Layout';
import Heading from '@components/Course/Heading';
import '@styles/main.css';

const NotFound = () => {
  // Memoize random image selection so re-renders do not flicker or swap assets
  const randomImage = useMemo(() => {
    const images = [
      `${import.meta.env.BASE_URL}images/404/404-1.png`,
      `${import.meta.env.BASE_URL}images/404/404-2.png`,
    ];
    return images[Math.floor(Math.random() * images.length)];
  }, []);

  return (
    <Layout
      title="Page Coming Soon / Page Not Found"
      description="The requested page is either under active construction or does not exist."
      keywords={['Product Owner in Test', 'POT', 'Page Not Found', 'Coming Soon']}
    >
      <div className="body__outline">
        <main className="main-body" role="main">
          <div className="not-found">
            <img
              src={randomImage}
              alt="Page Coming Soon or Resource Not Found"
              className="not-found__image"
              loading="eager"
            />

            <Heading
              heading="Page Coming Soon / Page Not Found"
              headingLevel="h1"
            />

            <Link to="/" className="button button--primary">
              Return to Home
            </Link>
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default NotFound;
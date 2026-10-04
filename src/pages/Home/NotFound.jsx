import Layout from '@components/Layout/Layout';
import Heading from '@components/Course/Heading';
import { Link } from 'react-router-dom';
import '@styles/main.css';

const NotFound = () => {
  const images = [
    `${import.meta.env.BASE_URL}images/404/404-1.png`,
    `${import.meta.env.BASE_URL}images/404/404-2.png`,
  ];

  const randomImage = images[Math.floor(Math.random() * images.length)];

  return (
    <Layout
      title="Page Coming Soon / Page Not Found"
      description="Welcome to your personalized learning portal."
      keywords={['Product Owner in Test', 'Quality Assurance', 'Software Testing']}
    >
      <div className="body__outline">
        <div className="main-body">
          <div className="not-found">
            <img
              src={randomImage}
              alt="Page Coming Soon / Page Not Found"
              className="not-found__image"
            />

            <Heading
              heading="Page Coming Soon / Page Not Found"
              headingLevel="h1"
            />

            <Link to="/" className="button">
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
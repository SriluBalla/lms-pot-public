import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";

const UpdateName = () => {
  return (
    <Layout title="Add Document title" description="Add Description">
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Your title"
          description={<>Share your story with the community!</>}
        />
      </div>
    </Layout>
  );
};

export default UpdateName;

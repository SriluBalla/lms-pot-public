import Layout from "@components/Layout/Layout";

const PrivacyPolicy = () => {
  return (
    <Layout
      title="Privacy Policy"
      description="Privacy Policy for Product Owner in Test Academy."
    >
      <div className="body__outline">
        <main className="main-body" style={{ maxWidth: "800px", margin: "2rem auto", padding: "1rem" }}>
          <h1>Privacy Policy</h1>
          <p>
            Your privacy is important to us. Product Owner in Test Academy does not collect,
            track, or sell any personal data.
          </p>
          <p>This academy operates as an open-access technical resource.</p>
        </main>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;
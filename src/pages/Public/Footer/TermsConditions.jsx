import Layout from "@components/Layout/Layout";

const TermsConditions = () => {
  return (
    <Layout
      title="Terms and Conditions"
      description="Terms and Conditions for Product Owner in Test Academy."
    >
      <div className="body__outline">
        <main className="main-body" style={{ maxWidth: "800px", margin: "2rem auto", padding: "1rem" }}>
          <h1>Terms and Conditions</h1>
          <p>
            All course materials, Check Case patterns, and architectural guides are provided
            for instructional purposes within software engineering.
          </p>
          <p>
            By using this resource, you agree to apply these principles ethically to improve
            software quality and living product truth.
          </p>
        </main>
      </div>
    </Layout>
  );
};

export default TermsConditions;
import Layout from "@components/Layout/Layout";

const FAQ = () => {
  return (
    <Layout
      title="Frequently Asked Questions"
      description="Common questions about Product Owner in Test Academy."
    >
      <div className="body__outline">
        <main className="main-body" style={{ maxWidth: "800px", margin: "2rem auto", padding: "1rem" }}>
          <h1>Frequently Asked Questions</h1>
          <h3>What is a Product Owner in Test?</h3>
          <p>
            A POT bridges the gap between engineering truth and product value, authoring
            atomic Check Cases rather than brittle script-based test cases.
          </p>
          <h3>Are these materials free to use?</h3>
          <p>
            Yes. The guides, SQL scripts, and technical reporting templates are fully open.
          </p>
        </main>
      </div>
    </Layout>
  );
};

export default FAQ;
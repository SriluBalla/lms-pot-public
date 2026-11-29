import Heading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { PaymentsAllFiles } from "./01_PaymentsAllFiles";

const STICKY_OFFSET = 88;

const Payments = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Test Credit Cards & Payment Sandbox Data"
      description="Copy-paste Luhn-valid sandbox credit card numbers, processor decline triggers, 3D Secure challenge cards, and ACH/IBAN routing references for checkout verification."
      keywords={[
        "Test Credit Cards",
        "Payment Sandbox Data",
        "Stripe Test Cards",
        "3D Secure Testing",
        "Checkout Testing",
        "Product Owner in Test",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <Heading
              colorClass=""
              heading="💳 Test Credit Cards & Payment Sandbox Data"
            />

            <div className="course-content-toc">
              <div style={{ width: "250px", marginLeft: "1rem" }}>
                <TableOfContents
                  title="💳 Payment Sandbox"
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </div>

              <main className="course-content">
                {PaymentsAllFiles.map((Group, i) => (
                  <Group key={i} />
                ))}
              </main>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Payments;
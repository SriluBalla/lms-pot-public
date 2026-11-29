import Heading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { PersonalDataAllFiles } from "./01_PersonalDataAllFiles";

const STICKY_OFFSET = 88;

const PersonalData = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Personal Data, Global Addresses & Synthetic Personas"
      description="Copy-paste valid and invalid emails, passwords, multi-country valid addresses, and complete synthetic PII personas with inbox plus-aliasing recipes."
      keywords={[
        "Synthetic Personal Data",
        "Test Data Helpers",
        "Valid Invalid Emails",
        "Global Test Addresses",
        "Synthetic Personas",
        "Product Owner in Test",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <Heading
              colorClass=""
              heading="🪪 Personal Data, Global Addresses & Synthetic Personas"
            />

            <div className="course-content-toc">
              <div style={{ width: "250px", marginLeft: "1rem" }}>
                <TableOfContents
                  title="🪪 Personal Data"
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </div>

              <main className="course-content">
                {PersonalDataAllFiles.map((Group, i) => (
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

export default PersonalData;
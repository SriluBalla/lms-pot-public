// src/pages/CheckCase/sections/SupportingMaterials.jsx
import HeroColumn from "@components/Hero/HeroColumn";

export default function SupportingMaterials() {
  return (
    <HeroColumn
      colorClass="lite-blue-r"
      id="supporting-materials"
      columns={[
        {
          className: "pot",
          content: (
            <>
              <h2>Environment & Data</h2>
              <ul>
                <li>OS, browsers, versions; VM names & credentials.</li>
                <li>DB names, connection info, owners, and access path.</li>
                <li>Exact spreadsheets and tabs for test data.</li>
              </ul>
            </>
          ),
        },
        {
          className: "qa",
          content: (
            <>
              <h2>Wikis & Images</h2>
              <ul>
                <li>Centralize references in wikis; link from Check Cases.</li>
                <li>Use annotated screenshots (highlight what to verify).</li>
                <li>Update wikis as things change; Check Cases stay stable.</li>
              </ul>
            </>
          ),
        },
      ]}
    />
  );
}

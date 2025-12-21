import "@styles/Body/Tab.css";
import { useState } from "react";

export default function TabbedPanel({ tabs = [], defaultTab = "", children }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.key);
  const activeTabObj = tabs.find((tab) => tab.key === activeTab);
  const activeColorClass = activeTabObj?.colorClass || "";

  return (
    <div className="tabbed-panel-wrapper">
      <nav className="tab-nav">
        {tabs.map((tab) => (
          <span
            key={tab.key}
            className={`tab-link ${tab.colorClass} ${
              activeTab === tab.key ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </span>
        ))}
      </nav>
      <div className="tab-body">

      {/* <div className={`tab-body ${activeColorClass}`}> */}
        {children[activeTab] ? (
          children[activeTab]
        ) : (
          <p style={{ padding: "1rem" }}>No content found for this tab.</p>
        )}
      </div>
    </div>
  );
}

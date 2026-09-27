import printOnlySection from "@components/UI/PrintOnlySection";

export default function PrintButton({ target, label = "🖨 Print Section" }) {
  return (
    <div className="pcs-toolbar">
    <button
      className="button"
      onClick={() => printOnlySection(target)}
    >
      {label}
    </button>
    </div>
  );
}

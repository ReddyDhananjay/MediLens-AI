/**
 * MediLens Clinical Signal Grid reminder: the print document is a neutral, source-linked
 * conversation aid. It is intentionally light, restrained, and explicit about DEMO DATA.
 */
const sections = [
  ["Symptoms", "Recent fatigue · occasional dizziness"],
  ["Relevant findings", "Hemoglobin value of 11.2 g/dL highlighted from the fictional blood report. The value is outside the reference range shown in that source report."],
  ["Trend context", "Change observed across available fictional records from March to August 2026."],
  ["Medications", "No medication information captured in DEMO DATA."],
  ["Questions", "What should I discuss about this available information?"],
];

export default function PrintableHandoff() {
  return (
    <article className="print-handoff" aria-hidden="true">
      <header className="print-header"><div><p className="print-kicker">MEDILENS AI · DOCTOR HANDOFF</p><h1>A concise summary for your next conversation.</h1></div><span>DEMO DATA</span></header>
      <div className="print-meta"><div><strong>Patient context</strong><span>Fictional concept-prototype record</span></div><div><strong>Prepared</strong><span>20 Aug 2026</span></div></div>
      <section className="print-section"><p className="print-source">SOURCE NOTE · Fictional available reports and symptom note · No clinical conclusion</p></section>
      {sections.map(([title, detail]) => <section className="print-section" key={title}><h2>{title}</h2><p>{detail}</p></section>)}
      <footer className="print-footer">This summary organizes available fictional information to support a conversation with a healthcare professional. It is not a definitive diagnosis.</footer>
    </article>
  );
}

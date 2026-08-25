/**
 * MediLens Clinical Signal Grid reminder: present MediLens as a phone-first iQOO feature.
 * All health information remains fictional DEMO DATA; the product organizes context, never diagnoses.
 */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { LiveCameraCapture, LiveMicrophoneCapture } from "@/components/DeviceCapture";
import PrintableHandoff from "@/components/PrintableHandoff";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Camera,
  Check,
  ChevronRight,
  CircleAlert,
  ClipboardPlus,
  FileText,
  FileStack,
  HeartPulse,
  Home as HomeIcon,
  Laptop,
  LockKeyhole,
  MessageCircleMore,
  Mic,
  MoreHorizontal,
  Plus,
  QrCode,
  ScanLine,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Upload,
  UserRoundCheck,
  Waypoints,
} from "lucide-react";

type Screen = "home" | "camera" | "scan" | "processing" | "finding" | "voice" | "timeline" | "context" | "compare" | "records" | "handoff" | "ready" | "share" | "privacy" | "local" | "office" | "onboarding";

const logoUrl = "/manus-storage/medilens-aperture-mark_1c5c7ad8.png";

const navItems: { label: string; screen: Screen; icon: typeof HomeIcon }[] = [
  { label: "Home", screen: "home", icon: HomeIcon },
  { label: "Timeline", screen: "timeline", icon: Waypoints },
  { label: "Records", screen: "records", icon: FileStack },
  { label: "Handoff", screen: "handoff", icon: ClipboardPlus },
];

function Brand() {
  return (
    <div className="brand-lockup" aria-label="MediLens AI">
      <span className="aperture-mark" aria-hidden="true"><img src={logoUrl} alt="" /><i /></span>
      <span className="brand-word">MEDILENS <span className="brand-ai">AI</span></span>
    </div>
  );
}

function TopBar({ onBack, onPrivacy, label }: { onBack?: () => void; onPrivacy?: () => void; label?: string }) {
  return (
    <div className="topbar">
      {onBack ? <button className="back-button" onClick={onBack} aria-label="Go back"><ArrowLeft size={17} /></button> : <Brand />}
      {label ? <span className="micro-chip">{label}</span> : <button className="icon-button" onClick={onPrivacy} aria-label="Open responsible AI information"><ShieldCheck size={17} /></button>}
    </div>
  );
}

function Nav({ screen, go }: { screen: Screen; go: (screen: Screen) => void }) {
  const active: Screen = screen === "ready" || screen === "share" ? "handoff" : screen === "context" || screen === "compare" ? "timeline" : ["camera", "scan", "processing", "finding", "voice", "privacy", "local", "office", "onboarding"].includes(screen) ? "home" : screen;
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {navItems.map(({ label, screen: target, icon: Icon }) => <button key={label} className={`nav-item ${active === target ? "active" : ""}`} onClick={() => go(target)}><Icon size={15} strokeWidth={1.8} />{label}</button>)}
    </nav>
  );
}

function Header({ title, subtitle, onBack, onPrivacy, demo = true, eyebrow = "MediLens AI" }: { title: string; subtitle?: string; onBack: () => void; onPrivacy: () => void; demo?: boolean; eyebrow?: string }) {
  return <><TopBar onBack={onBack} onPrivacy={onPrivacy} /><div className="topline"><span className="eyebrow">{eyebrow}</span><h1 className="screen-title">{title}</h1>{subtitle && <p className="screen-subtitle">{subtitle}</p>}</div>{demo && <span className="demo-chip">DEMO DATA</span>}</>;
}

function HomeScreen({ go }: { go: (screen: Screen) => void }) {
  const actions = [
    { icon: Camera, title: "Open MediLens Camera", detail: "Enter the iQOO-integrated capture mode.", target: "camera" as Screen },
    { icon: Waypoints, title: "My Health Timeline", detail: "See your fictional records as one chronological story.", target: "timeline" as Screen },
    { icon: ClipboardPlus, title: "Doctor Handoff", detail: "Prepare a concise summary for your next conversation.", target: "handoff" as Screen },
  ];
  const stats: { icon: typeof HomeIcon; label: string; detail: string; target: Screen }[] = [
    { icon: FileStack, label: "Reports", detail: "4 stored", target: "records" },
    { icon: MessageCircleMore, label: "Symptoms", detail: "2 active entries", target: "voice" },
    { icon: ClipboardPlus, label: "Doctor Handoff", detail: "Ready", target: "handoff" },
  ];
  return <><TopBar onPrivacy={() => go("privacy")} /><section className="home-hero iqoo-hero"><span className="eyebrow">Good evening</span><h1>Your <strong>Health Context</strong></h1><p className="home-context-copy">Your information, connected and ready for the conversation.</p><span className="privacy-chip"><LockKeyhole size={11} /> Designed for local-first processing</span></section><section className="snapshot-grid signal-event">{stats.map(({ icon: Icon, label, detail, target }) => <button className="snapshot-card" key={label} onClick={() => go(target)}><Icon size={16} /><span><small>{label}</small><strong>{detail}</strong></span><ChevronRight size={15} /></button>)}</section><p className="section-label">MediLens on your iQOO phone</p><div className="action-stack">{actions.map(({ icon: Icon, title, detail, target }) => <button key={title} className="action-card" onClick={() => go(target)}><span className="action-icon"><Icon size={21} strokeWidth={1.7} /></span><span><span className="action-title">{title}</span><span className="action-detail">{detail}</span></span><ChevronRight className="action-arrow" size={18} /></button>)}</div><section className="recent-card"><div><div className="small-label">DEMO DATA · 23 AUG 2026</div><div className="recent-name">Blood test report</div></div><div className="finding-count">Health context<br />updated</div></section><button className="capture-fab" onClick={() => go("camera")}><Plus size={17} /> Capture</button><button className="minor-link" onClick={() => go("local")}><BrainCircuit size={15} /> Explore local-first AI <ArrowRight size={14} /></button></>;
}

function CameraEntryScreen({ go }: { go: (screen: Screen) => void }) {
  const options: { icon: typeof Camera; label: string; target: Screen }[] = [
    { icon: ScanLine, label: "Scan Report", target: "scan" },
    { icon: FileText, label: "Scan Prescription", target: "scan" },
    { icon: Mic, label: "Add Symptom", target: "voice" },
    { icon: Waypoints, label: "My Health Timeline", target: "timeline" },
  ];
  return <><Header title="MediLens" subtitle="Understand your health information." onBack={() => go("home")} onPrivacy={() => go("privacy")} eyebrow="MEDILENS · iQOO CAMERA" /><section className="iqoo-camera-stage"><img src="/manus-storage/medilens-document-capture_67c09edf.png" alt="Fictional report inside an iQOO-style camera view" /><div className="camera-shade" /><div className="iqoo-camera-copy"><span className="micro-chip">MEDILENS MODE</span><strong>Understand your health information</strong><span>Capture reports, prescriptions, and symptoms from one phone-first experience.</span></div><div className="camera-mode-strip"><span>Camera</span><span>Video</span><b>MediLens</b></div></section><div className="iqoo-entry-grid signal-event">{options.map(({ icon: Icon, label, target }) => <button key={label} onClick={() => go(target)}><Icon size={17} /><span>{label}</span><ChevronRight size={14} /></button>)}</div><span className="privacy-chip"><LockKeyhole size={11} /> Local-first processing</span></>;
}

function ScanScreen({ go }: { go: (screen: Screen) => void }) {
  return <><Header title="Scan a medical document" subtitle="MediLens is available inside the iQOO camera experience." onBack={() => go("camera")} onPrivacy={() => go("privacy")} eyebrow="iQOO CAMERA · MEDILENS" /><div className="camera-shell"><img className="camera-art" src="/manus-storage/medilens-document-capture_67c09edf.png" alt="Fictional report ready to be captured" /><div className="camera-overlay" /><div className="scan-beam" /><div className="camera-header"><span className="camera-text">MEDICAL DOCUMENT DETECTED</span><span className="camera-dot" /></div><div className="camera-bottom"><span className="demo-chip">DEMO DATA</span><button className="capture-button" aria-label="Scan fictional report" onClick={() => go("processing")}><span><ScanLine size={21} /></span></button><MoreHorizontal color="#bafff8" size={20} /></div><p className="scan-instruction">Align document edges · Scan Report</p></div><LiveCameraCapture onUseDemo={() => go("processing")} /></>;
}

function ProcessingScreen({ go }: { go: (screen: Screen) => void }) {
  const [step, setStep] = useState(0);
  useEffect(() => { const one = window.setTimeout(() => setStep(1), 480); const two = window.setTimeout(() => setStep(2), 1040); const three = window.setTimeout(() => setStep(3), 1580); const done = window.setTimeout(() => go("finding"), 2350); return () => [one, two, three, done].forEach(window.clearTimeout); }, [go]);
  const steps = ["Document detected", "Text extracted", "Understanding report", "Organizing information"];
  return <div className="processing-view"><span className="demo-chip">DEMO DATA</span><div className="processing-orb"><Sparkles size={29} /></div><h1 className="process-title">Processing on device…</h1><p className="process-description">MediLens is structuring the fictional report into explainable health information.</p><div className="process-list">{steps.map((item, index) => <div className={`process-step ${index <= step ? "active" : ""}`} key={item}><span className="step-dot">{index < step ? <Check size={12} /> : `0${index + 1}`}</span>{item}</div>)}</div></div>;
}

function FindingScreen({ go }: { go: (screen: Screen) => void }) {
  const [explained, setExplained] = useState(false);
  return <><Header title="Blood Test Report" subtitle="Fictional report · 23 August 2026" onBack={() => go("scan")} onPrivacy={() => go("privacy")} /><article className="finding-card report-card signal-event"><div className="finding-topline"><span className="small-label">PATIENT INFORMATION</span><span className="micro-chip">SOURCE-LINKED</span></div><div className="finding-source">FICTIONAL DEMO RECORD · BLOOD TEST · 23 AUG 2026</div><div className="report-table"><div><span>Hemoglobin</span><strong className="warm-value">11.2 g/dL</strong></div><div><span>WBC</span><strong>8,200 /µL</strong></div><div><span>Platelets</span><strong>2.4 lakh /µL</strong></div></div><div className="explanation"><div className="small-label">IMPORTANT VALUE</div><p>Hemoglobin is a protein in red blood cells that helps carry oxygen. The reported value can be reviewed alongside the reference range shown on this fictional source report.</p></div></article>{explained && <div className="why-card"><div className="small-label">PLAIN-LANGUAGE EXPLANATION</div><p>This value is outside the reference range shown in the uploaded demo report. MediLens highlights it as information that may be worth discussing with a healthcare professional.</p></div>}<div className="button-row"><Button className="primary-button" onClick={() => go("context")}>Add to Health Timeline</Button><Button className="soft-button" onClick={() => setExplained((value) => !value)}>Explain this report</Button></div><Button className="soft-button full-button" onClick={() => go("compare")}>Compare fictional records <ArrowRight size={14} /></Button><p className="screen-subtitle centered-note">Information is for understanding records and is not a medical diagnosis.</p></>;
}

function VoiceScreen({ go }: { go: (screen: Screen) => void }) {
  const [recording, setRecording] = useState(false);
  const [captured, setCaptured] = useState(false);
  const startRecording = () => { if (captured) return; setRecording(true); window.setTimeout(() => { setRecording(false); setCaptured(true); }, 1200); };
  return <><Header title="Tell MediLens what you’re experiencing" subtitle="Use your own words. This interaction uses fictional demo input." onBack={() => go("camera")} onPrivacy={() => go("privacy")} /><section className="voice-stage"><p className="voice-label">{recording ? "Transcribing…" : captured ? "Understanding…" : "Tap to begin demo recording"}</p><button className={`mic-button ${recording ? "recording" : ""}`} onClick={startRecording} aria-label="Record fictional symptom description"><Mic size={31} /></button><div className="waveform" aria-hidden="true">{Array.from({ length: 28 }, (_, index) => <span key={index} className="wave-bar" style={{ height: `${6 + ((index * 11) % 25)}px` }} />)}</div><p className="voice-caption">{captured ? <span className="quote">“I’ve been feeling tired for about two weeks and I’ve had headaches since yesterday.”</span> : "Your captured words will become an organized note."}</p></section><LiveMicrophoneCapture onUseDemo={() => setCaptured(true)} />{captured && <section className="context-card"><div className="small-label">EXTRACTED CONTEXT · DEMO DATA</div><div className="symptom-split"><div><span className="small-label">SYMPTOM</span><strong>Fatigue</strong><p>Duration · approximately 2 weeks</p></div><div><span className="small-label">SYMPTOM</span><strong>Headache</strong><p>Duration · approximately 1 day</p></div></div></section>}<Button className="primary-button full-button" disabled={!captured} onClick={() => go("context")}>Add to Timeline</Button></>;
}

function TimelineScreen({ go }: { go: (screen: Screen) => void }) {
  const records = [
    { date: "23 AUG", title: "Blood Test", caption: "Hemoglobin · 11.2 g/dL", active: true },
    { date: "22 AUG", title: "Symptom", caption: "Headache added to context", active: false },
    { date: "10 AUG", title: "Prescription", caption: "Medication information captured", active: false },
    { date: "12 JUN", title: "Blood Test", caption: "Hemoglobin · 12.4 g/dL", active: false },
  ];
  return <><div className="timeline-head"><div><span className="eyebrow">Your connected records</span><h1 className="screen-title">Health Timeline</h1></div><span className="demo-chip">DEMO DATA</span></div><div className="timeline">{records.map((record) => <div className={`timeline-item ${record.active ? "active" : ""}`} key={record.date}><span className="timeline-node"><FileText size={12} /></span><div className="timeline-panel"><div className="timeline-date">{record.date} · 2026</div><div className="timeline-title">{record.title}</div><div className="timeline-caption">{record.caption}</div></div></div>)}</div><section className="trend-card signal-event"><div className="trend-top"><div><div className="small-label">TREND CONTEXT</div><p className="trend-note">Change observed across available fictional records.</p></div><svg className="sparkline" viewBox="0 0 125 56" fill="none" aria-label="Illustrative trend line"><path d="M2 13 C20 20, 29 16, 46 26 S69 22, 83 31 S107 35, 123 43" stroke="#77F8EB" strokeWidth="2" /><path d="M2 13 C20 20, 29 16, 46 26 S69 22, 83 31 S107 35, 123 43 V56 H2Z" fill="url(#trendFill)" opacity=".42" /><defs><linearGradient id="trendFill" x1="63" y1="0" x2="63" y2="56" gradientUnits="userSpaceOnUse"><stop stopColor="#77F8EB" stopOpacity=".4"/><stop offset="1" stopColor="#77F8EB" stopOpacity="0"/></linearGradient></defs></svg></div><div className="trend-range">AVAILABLE RECORDS · JUN—AUG 2026</div></section><div className="dual-action"><Button className="soft-button" onClick={() => go("context")}>Your Health Context</Button><Button className="soft-button" onClick={() => go("compare")}>Compare Reports</Button></div><section className="handoff-prompt"><div className="small-label">NEXT STEP</div><h3>Prepare for your next appointment.</h3><p>Bring your fictional records, symptoms, and questions into one concise doctor handoff.</p><Button className="primary-button" onClick={() => go("handoff")}>Open Doctor Handoff <ArrowRight size={15} /></Button></section></>;
}

function ContextScreen({ go }: { go: (screen: Screen) => void }) {
  const cards = [[FileStack, "Medical Reports", "2 records", "timeline" as Screen], [MessageCircleMore, "Symptoms", "2 recent symptoms", "voice" as Screen], [ClipboardPlus, "Medications", "2 fictional records", "records" as Screen], [HeartPulse, "Doctor Visits", "1 record", "handoff" as Screen]];
  return <><Header title="Your Health Context" subtitle="Separate pieces of information, connected into one chronological story." onBack={() => go("timeline")} onPrivacy={() => go("privacy")} /><div className="context-summary-grid">{cards.map(([Icon, title, detail, target]) => <button key={title as string} onClick={() => go(target as Screen)}><Icon size={18} /><span><small>{title as string}</small><strong>{detail as string}</strong></span><ChevronRight size={15} /></button>)}</div><section className="context-connector signal-event"><div className="small-label">CONNECTED TIMELINE · DEMO DATA</div><div className="context-connector-row"><span>23 AUG</span><strong>Blood Test</strong><em>Hemoglobin · 11.2</em></div><div className="context-connector-row"><span>22 AUG</span><strong>Symptom</strong><em>Headache</em></div><div className="context-connector-row"><span>10 AUG</span><strong>Prescription</strong><em>Medication information added</em></div></section><Button className="primary-button full-button" onClick={() => go("compare")}>Review Report Comparison</Button></>;
}

function CompareScreen({ go }: { go: (screen: Screen) => void }) {
  const values = [["Hemoglobin", "12.4", "11.2", "g/dL"], ["WBC", "7,900", "8,200", "/µL"], ["Platelets", "2.5", "2.4", "lakh /µL"]];
  return <><Header title="Compare Reports" subtitle="12 June 2026 compared with 23 August 2026." onBack={() => go("timeline")} onPrivacy={() => go("privacy")} /><section className="comparison-card signal-event"><div className="comparison-dates"><span>12 JUN 2026</span><ArrowRight size={15} /><span>23 AUG 2026</span></div>{values.map(([label, before, after, unit]) => <div className="comparison-row" key={label}><span>{label}</span><strong>{before}</strong><ArrowRight size={13} /><strong>{after}</strong><em>{unit}</em></div>)}</section><section className="why-card"><div className="small-label">CHANGE OBSERVED</div><p>Change detected between uploaded fictional records. Review the source reports and discuss any questions with your healthcare professional.</p></section><Button className="primary-button full-button" onClick={() => go("handoff")}>Discuss with your doctor <ArrowRight size={14} /></Button></>;
}

function RecordsScreen({ go }: { go: (screen: Screen) => void }) {
  const [answer, setAnswer] = useState("Your latest uploaded fictional blood test is dated 23 August 2026.");
  return <><Header title="Ask My Records" subtitle="Answers are based on your uploaded fictional demo records." onBack={() => go("home")} onPrivacy={() => go("privacy")} /><section className="ask-records-card signal-event"><div className="ask-bubble user">When was my last blood test?</div><div className="ask-bubble assistant">{answer}</div><button className="question-prompt" onClick={() => setAnswer("I found changes in several recorded values. You can review them in Report Comparison.")}>What changed between my last two reports? <ChevronRight size={14} /></button><button className="question-prompt" onClick={() => setAnswer("Your health context includes 2 fictional reports, 2 recent symptoms, 2 medication records, and 1 doctor-visit record.")}>What is in my Health Context? <ChevronRight size={14} /></button></section><Button className="soft-button full-button" onClick={() => go("compare")}>Open Report Comparison</Button><p className="screen-subtitle centered-note">This is not a general medical chatbot. It only organizes the fictional records shown in MediLens.</p></>;
}

function HandoffScreen({ go }: { go: (screen: Screen) => void }) {
  const sections = [["RECENT SYMPTOMS", "Fatigue — approximately 2 weeks\nHeadache — approximately 1 day"], ["RECENT RECORDS", "Blood Test — 23 Aug 2026\nBlood Test — 12 Jun 2026"], ["MEDICATIONS", "Medication A\nMedication B · fictional demo records"], ["RECENT CHANGES", "Differences observed between uploaded fictional blood reports"], ["PATIENT CONCERNS", "I’ve been feeling tired recently.\nI want to understand the changes in my reports."], ["QUESTIONS FOR MY DOCTOR", "What should I discuss about these changes?\nShould I bring my previous reports?"]];
  return <><TopBar onPrivacy={() => go("privacy")} /><div className="handoff-intro"><div><span className="eyebrow">Patient-ready context</span><h1 className="screen-title">Doctor Handoff</h1><p>Your information, ready for your doctor.</p></div><span className="demo-chip">DEMO DATA</span></div><section className="handoff-card signal-event"><div className="small-label">GENERATED FROM FICTIONAL MEDILENS RECORDS</div><div className="handoff-sections">{sections.map(([title, detail]) => <div className="handoff-section" key={title}><div className="small-label">{title}</div><p>{detail}</p></div>)}</div></section><Button className="primary-button full-button" onClick={() => go("ready")}><Send size={15} /> Generate Handoff</Button><p className="screen-subtitle" style={{ textAlign: "center", marginTop: 12 }}>MediLens organizes information for discussion with your healthcare professional. It does not diagnose or prescribe.</p></>;
}

function ReadyScreen({ go }: { go: (screen: Screen) => void }) {
  const unavailable = (action: string) => toast(`${action} is shown as a concept action in this demo.`, { description: "No real health information is created, exported, or shared." });
  return <><TopBar onBack={() => go("handoff")} label="DEMO DATA" /><section className="ready-card"><div className="ready-icon"><Check size={22} /></div><h2>Handoff Ready</h2><p>Your fictional information is organized for a clearer conversation with a healthcare professional.</p><div className="ready-actions"><button className="ready-action" onClick={() => go("handoff")}>View Summary <ChevronRight size={16} /></button><button className="ready-action" onClick={() => unavailable("Share Handoff")}>Share Handoff <Share2 size={15} /></button><button className="ready-action" onClick={() => window.print()}>Export PDF <Upload size={15} /></button><button className="ready-action" onClick={() => go("share")}>Show QR <QrCode size={15} /></button></div></section><section className="success-path"><p>We don’t replace the doctor.<br /><strong>We make the patient’s information ready for the doctor.</strong></p><div className="success-flow">Scan → Speak → Understand → Structure → Track → Handoff</div></section></>;
}

function ShareScreen({ go }: { go: (screen: Screen) => void }) {
  const secureShare = () => toast("Secure sharing is a concept interaction in this demo.", { description: "No information is transmitted and no real QR code is generated." });
  return <><Header title="Share with Doctor" subtitle="Choose the fictional summary information to include." onBack={() => go("ready")} onPrivacy={() => go("privacy")} /><section className="qr-share-card signal-event"><div className="qr-art" aria-label="Illustrative QR code for fictional handoff">{Array.from({ length: 81 }, (_, index) => <i className={(index % 7 === 0 || index % 11 === 0 || (index > 56 && index < 67) || (index < 15 && index % 3 !== 0)) ? "on" : ""} key={index} />)}</div><h2>Selected handoff</h2><p>Your doctor can scan this to view the selected fictional summary.</p><div className="share-controls"><div><span>Selected information only</span><small>DEMO DATA · user-controlled</small></div><label><Check size={13} /> Reports</label><label><Check size={13} /> Symptoms</label><label><Check size={13} /> Medications</label><label className="muted-choice"><span /> Personal notes</label></div></section><div className="button-row"><Button className="primary-button" onClick={secureShare}>Share Securely</Button><Button className="soft-button" onClick={() => go("ready")}>Cancel</Button></div></>;
}

function PrivacyScreen({ go }: { go: (screen: Screen) => void }) {
  const cards = [[LockKeyhole, "Privacy-conscious", "Prefer local processing for sensitive information where feasible."], [Sparkles, "Explainable", "Shows why information was surfaced from available sources."], [UserRoundCheck, "Human-in-the-loop", "Healthcare professionals remain the final decision layer."], [CircleAlert, "No definitive diagnosis", "Supports understanding, not clinical replacement."]] as const;
  return <><Header title="Designed for responsible AI" subtitle="The product clarifies available information and supports professional consultation." onBack={() => go("home")} onPrivacy={() => go("privacy")} demo={false} /><div className="trust-grid">{cards.map(([Icon, title, body]) => <article className="trust-card" key={title}><div className="trust-icon"><Icon size={18} /></div><div><h3>{title}</h3><p>{body}</p></div></article>)}</div><button className="office-link" onClick={() => go("local")}><div><strong>Designed for local-first AI.</strong><span>See what stays on the phone whenever possible.</span></div><ArrowRight size={17} /></button><button className="office-link" onClick={() => go("onboarding")}><div><strong>Your health information stays in your hands.</strong><span>Review the product’s privacy promise.</span></div><ArrowRight size={17} /></button></>;
}

function LocalScreen({ go }: { go: (screen: Screen) => void }) {
  const deviceItems = ["Document processing", "Voice capture and demo-context flow", "Health timeline", "Local health context"];
  return <><Header title="Local-first AI" subtitle="Designed to keep sensitive health information on your device whenever possible." onBack={() => go("privacy")} onPrivacy={() => go("privacy")} demo={false} /><section className="local-mode-card"><div className="small-label">ON DEVICE · WHERE FEASIBLE</div>{deviceItems.map((item) => <div className="local-mode-row" key={item}><Check size={15} /> <span>{item}</span></div>)}<div className="cloud-note"><div className="small-label">ADDITIONAL PROCESSING</div><p>May be used only when needed. The prototype does not claim that every AI function is guaranteed to run locally.</p></div></section><p className="screen-subtitle centered-note">MediLens is designed for local-first processing—not presented as a completed hardware-level deployment.</p></>;
}

function OnboardingScreen({ go }: { go: (screen: Screen) => void }) {
  const points = [[LockKeyhole, "Local-first", "Process sensitive information locally whenever possible."], [ShieldCheck, "User-controlled", "You decide what information is selected for sharing."], [UserRoundCheck, "Doctor-centered", "MediLens supports professional conversations rather than replacing them."]] as const;
  return <><Header title="Your health information stays in your hands." subtitle="MediLens helps you capture and organize available health information." onBack={() => go("privacy")} onPrivacy={() => go("privacy")} demo={false} /><div className="onboarding-points">{points.map(([Icon, title, detail]) => <div key={title}><Icon size={18} /><span><strong>{title}</strong><p>{detail}</p></span></div>)}</div><Button className="primary-button full-button" onClick={() => go("home")}>Get Started <ArrowRight size={15} /></Button></>;
}

function OfficeScreen({ go }: { go: (screen: Screen) => void }) {
  const nodes = [[HeartPulse, "iQOO PHONE", "Camera + Voice + MediLens"], [BrainCircuit, "LOCAL-FIRST AI", "Core interpretation on the phone-first experience"], [Waypoints, "OFFICE KIT", "Optional bridge when deeper computation is useful"], [Laptop, "LAPTOP", "Optional deeper computation"], [Send, "RESULT TO PHONE", "Context returns to the product"]] as const;
  return <><Header title="Phone-first. Power when needed." subtitle="The phone remains the product. Additional compute is optional." onBack={() => go("home")} onPrivacy={() => go("privacy")} demo={false} /><section className="office-visual"><img className="office-art" src="/manus-storage/medilens-local-network_2b7fc1a1.png" alt="Abstract local-first AI information flow" /><div className="office-track">{nodes.map(([Icon, title, detail], index) => <div key={title}>{index > 0 && <div className="office-arrow">↓</div>}<div className="office-node"><span className="office-symbol"><Icon size={17} /></span><div><strong>{title}</strong><span>{detail}</span></div></div></div>)}</div><div className="office-legend"><div>PHONE = PRODUCT</div><div>OFFICE KIT = POWER EXTENSION</div></div></section><p className="office-note">Additional compute is optional and never required for the core patient experience.</p></>;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>(() => {
    const requested = new URLSearchParams(window.location.search).get("screen") as Screen | null;
    const allowed: Screen[] = ["home", "camera", "scan", "processing", "finding", "voice", "timeline", "context", "compare", "records", "handoff", "ready", "share", "privacy", "local", "office", "onboarding"];
    return requested && allowed.includes(requested) ? requested : "home";
  });
  const go = (next: Screen) => { window.history.replaceState(null, "", next === "home" ? "/" : `/?screen=${next}`); setScreen(next); };
  let content: React.ReactNode;
  if (screen === "home") content = <HomeScreen go={go} />;
  else if (screen === "camera") content = <CameraEntryScreen go={go} />;
  else if (screen === "scan") content = <ScanScreen go={go} />;
  else if (screen === "processing") content = <ProcessingScreen go={go} />;
  else if (screen === "finding") content = <FindingScreen go={go} />;
  else if (screen === "voice") content = <VoiceScreen go={go} />;
  else if (screen === "timeline") content = <TimelineScreen go={go} />;
  else if (screen === "context") content = <ContextScreen go={go} />;
  else if (screen === "compare") content = <CompareScreen go={go} />;
  else if (screen === "records") content = <RecordsScreen go={go} />;
  else if (screen === "handoff") content = <HandoffScreen go={go} />;
  else if (screen === "ready") content = <ReadyScreen go={go} />;
  else if (screen === "share") content = <ShareScreen go={go} />;
  else if (screen === "privacy") content = <PrivacyScreen go={go} />;
  else if (screen === "local") content = <LocalScreen go={go} />;
  else if (screen === "onboarding") content = <OnboardingScreen go={go} />;
  else content = <OfficeScreen go={go} />;
  return <><main className="demo-shell"><aside className="desktop-brief"><div className="presentation-signature"><Brand /><span>HEALTH, UNDERSTOOD.</span></div><span className="eyebrow">iQOO CAMERA INTEGRATION / CONCEPT PROTOTYPE</span><h2>Health information, made ready for the doctor.</h2><p>A phone-first, responsible-AI concept that turns fictional scattered records into clear conversation context.</p><div className="desktop-flow">Scan → Speak → Understand → Structure → Track → Handoff</div></aside><section className="phone-stage" aria-label="iQOO MediLens mobile concept prototype"><div className="screen screen-enter" key={screen}>{content}</div><Nav screen={screen} go={go} /></section></main><PrintableHandoff /></>;
}

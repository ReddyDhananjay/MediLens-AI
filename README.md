# MediLens AI — Health, Understood.

MediLens AI is a high-fidelity, clickable, mobile-first **HealthTech concept prototype** for the iQOO City Battle 2026 — Bengaluru. It demonstrates how fragmented, fictional health information can be organized into a clearer conversation with a healthcare professional.

> **Scan → Speak → Understand → Structure → Track → Handoff**

## Prototype scope

This is a **concept/demo prototype**. All health-related content is fictional and is visibly framed as **DEMO DATA**. MediLens does not provide a definitive diagnosis, disease prediction, clinical validation, or medical outcome claim. It is designed to support understanding and professional consultation, not replace a healthcare professional.

| Area | Included behaviour |
|---|---|
| **Scan Report** | Camera-style fictional report scan, an OCR → Extract → Structure processing state, and an explainable Report Finding. |
| **Describe Symptoms** | Fictional voice demo input, extracted symptom context, and optional browser-native local microphone recording. |
| **Health Timeline** | Fictional chronological records, a simple trend context view, and neutral source-linked wording. |
| **Doctor Handoff** | A structured, doctor-ready summary with an **Export PDF** action that opens the browser print dialog. |
| **Responsible AI** | Privacy-conscious, explainable, human-in-the-loop, and no-definitive-diagnosis positioning. |
| **Office Kit** | A phone-first architecture explanation in which laptop computation is optional. |

## Run locally

Install dependencies with `pnpm install`, then start the development server with `pnpm dev`. Use `pnpm check` for TypeScript validation and `pnpm build` to create the production build.

## Demo walkthrough

The primary 60–90 second journey is: open **Home**, choose **Scan Report**, capture the fictional report, wait for processing, view the **Report Finding**, add it to the **Health Timeline**, open **Doctor Handoff**, select **Generate Handoff**, then use **Export PDF**. The Home screen also provides the voice-input journey, the Responsible AI information, and Office Kit architecture explanation.

For screen-specific review, the prototype supports URL state in the format `/?screen=<screen>`. Supported values include `scan`, `finding`, `voice`, `timeline`, `handoff`, `ready`, `privacy`, and `office`.

## Camera and microphone behaviour

The Scan and Voice screens offer browser-native camera and microphone controls after an explicit user action. These live inputs remain in the active browser session; this prototype does not upload, persist, transcribe, or interpret live captures. If permission is unavailable or denied, a labeled fictional **DEMO DATA** route remains available so the demo flow never blocks.

## Printable handoff

**Export PDF** calls the browser print dialog and uses print-specific A4 styling. Select **Save as PDF** in the browser’s print destination to create a local copy of the fictional Doctor Handoff summary.

## Project structure

| Path | Purpose |
|---|---|
| `client/src/pages/Home.tsx` | Main clickable prototype, navigation, and demo states. |
| `client/src/components/DeviceCapture.tsx` | Browser-native local camera and microphone capture controls. |
| `client/src/components/PrintableHandoff.tsx` | Print-only Doctor Handoff document. |
| `client/src/index.css` | Clinical Signal Grid visual system, responsive UI, and print styles. |
| `ideas.md` | Chosen MediLens design direction and style decisions. |
| `todo.md` | Implementation and verification checklist. |

## Reusable workflow

The reusable **`medilens-health-prototype`** skill packages the project workflow and quality guardrails for future MediLens-style health-information concept prototypes.

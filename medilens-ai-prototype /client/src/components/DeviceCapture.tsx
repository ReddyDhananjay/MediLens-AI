/**
 * MediLens Clinical Signal Grid reminder: real device input stays local to the browser,
 * always begins after a user gesture, and always retains a labeled fictional demo route.
 */
import { useEffect, useRef, useState } from "react";
import { Camera, Check, Mic, RotateCcw, Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function explainDeviceError(error: unknown, kind: "camera" | "microphone") {
  if (error instanceof DOMException && error.name === "NotAllowedError") return `Permission to use the ${kind} was not granted.`;
  if (error instanceof DOMException && error.name === "NotFoundError") return `No ${kind} was found on this device.`;
  return `The ${kind} could not be started in this browser.`;
}

export function LiveCameraCapture({ onUseDemo }: { onUseDemo: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [frame, setFrame] = useState<string | null>(null);
  const [error, setError] = useState("");

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setActive(false);
  };

  useEffect(() => () => stopCamera(), []);

  const startCamera = async () => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("This browser does not support live camera capture. Use the demo route below.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setActive(true);
    } catch (caught) {
      setError(explainDeviceError(caught, "camera"));
    }
  };

  const captureFrame = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    setFrame(canvas.toDataURL("image/jpeg", 0.88));
    stopCamera();
  };

  return (
    <section className="live-device-panel">
      <div className="live-device-heading"><span className="small-label">LIVE DEVICE INPUT</span><span className="micro-chip">LOCAL SESSION</span></div>
      <p>Use your device camera for a local capture, or continue with the fictional demo report. Live captures are not uploaded or interpreted in this concept prototype.</p>
      {frame ? (
        <div className="live-frame-result"><img src={frame} alt="Locally captured camera frame" /><div><span className="small-label">LIVE FRAME CAPTURED</span><p>Visible only in this browser session. Choose the demo route to continue the fictional walkthrough.</p></div><Button className="soft-button" onClick={() => { setFrame(null); startCamera(); }}><RotateCcw size={14} /> Retake</Button></div>
      ) : active ? (
        <div className="live-camera-stage"><video ref={videoRef} autoPlay muted playsInline aria-label="Live device camera preview" /><div className="live-camera-guides" /><Button className="device-capture-button" onClick={captureFrame} aria-label="Capture local camera frame"><Camera size={20} /></Button><Button className="device-stop-button" onClick={stopCamera}><Square size={13} /> Stop camera</Button></div>
      ) : (
        <Button className="soft-button device-start-button" onClick={startCamera}><Camera size={15} /> Use live camera</Button>
      )}
      {error && <p className="device-error">{error}</p>}
      <button className="demo-route-link" onClick={onUseDemo}>Continue with fictional DEMO DATA <Check size={14} /></button>
    </section>
  );
}

export function LiveMicrophoneCapture({ onUseDemo }: { onUseDemo: () => void }) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  const cleanup = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    recorderRef.current = null;
  };

  useEffect(() => () => { cleanup(); if (audioUrl) URL.revokeObjectURL(audioUrl); }, [audioUrl]);

  const beginRecording = async () => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("This browser does not support local microphone recording. Use demo mode instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        const clip = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(clip));
        cleanup();
      };
      recorder.start();
      setRecording(true);
    } catch (caught) {
      setError(explainDeviceError(caught, "microphone"));
    }
  };

  const endRecording = () => {
    recorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <section className="live-device-panel voice-device-panel">
      <div className="live-device-heading"><span className="small-label">LIVE DEVICE INPUT</span><span className="micro-chip">LOCAL SESSION</span></div>
      <p>Record a local audio note, or use the fictional demo note. This concept does not transcribe or interpret live audio.</p>
      {audioUrl ? <div className="audio-result"><Volume2 size={17} /><audio controls src={audioUrl}>Your browser cannot play this local recording.</audio><Button className="soft-button" onClick={() => { URL.revokeObjectURL(audioUrl); setAudioUrl(null); }}><RotateCcw size={14} /> Clear</Button></div> : recording ? <Button className="device-recording-button" onClick={endRecording}><Square size={14} /> Stop local recording</Button> : <Button className="soft-button device-start-button" onClick={beginRecording}><Mic size={15} /> Record with microphone</Button>}
      {error && <p className="device-error">{error}</p>}
      <button className="demo-route-link" onClick={onUseDemo}>Use fictional DEMO DATA context <Check size={14} /></button>
    </section>
  );
}

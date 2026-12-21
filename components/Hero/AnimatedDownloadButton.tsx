import { Download } from "lucide-react";

export default function AnimatedDownloadButton({ label = "Download CV" }: { label?: string }) {
  return (
    <a className="ink-link group" href="/Resume/Cv-english.pdf">
      {label}
      <Download className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" size={20} />
    </a>
  );
}

import { GoogleAnalytics } from "@next/third-parties/google";

export default function Analytics({ ga_id }: { ga_id?: string }) {
  const id = ga_id?.trim();
  return id ? <GoogleAnalytics gaId={id} /> : null;
}

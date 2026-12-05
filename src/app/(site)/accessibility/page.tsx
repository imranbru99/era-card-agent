import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How Era Card handles contrast, the dark and light toggle, text for the filed count, and CSV.",
};

export default function AccessibilityPage() {
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Accessibility</p>
      <h1>Paper you can read.</h1>
      <p>
        The light theme is sepia paper with dark brown ink. The dark theme is umber with cream type. A control in the
        header switches themes and keeps the choice in this browser. A year stamp is text, not only a color.
      </p>
      <p>
        Read and unread are written in words beside the sentence. The filed count is a number in text, and the charts
        repeat the same numbers next to the bars. A skip link jumps to the main content. Form fields have visible
        labels.
      </p>
      <p>A signed-in reader can download a CSV if the screen is the wrong shape for the shelf. Focus outlines stay visible on buttons and links.</p>
    </article>
  );
}

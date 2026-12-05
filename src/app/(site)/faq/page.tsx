import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Era Card sentences, the filed count, staff limits, and readEnabled.",
};

const faqs = [
  ["Does Era Card write the sentence?", "No. An admin writes one true short sentence. The desk does not invent history and does not call a model."],
  ["What does READ_COUNT file?", "The number of cards marked read. Unread cards stay on the shelf and add nothing."],
  ["What is the seed filed count?", "Two. Three cards are on the shelf. Two are marked read: 1969 and 1955. The 1989 card is unread."],
  ["Can staff delete a user?", "No. The delete action checks the role and refuses staff, even if the form is posted by hand."],
  ["Can staff change a role?", "No. The role action refuses anyone who is not an admin."],
  ["What if readEnabled is off?", "READ_COUNT records a skip and leaves the filed count unchanged. Cards you already saved stay readable."],
  ["Is there a checkout?", "No. Rates are listed so a library can write to the desk. This install does not take payment."],
  ["Can I download the shelf?", "Yes. A signed-in learner can download a CSV of year, sentence, and read mark. Staff and admin exports add names."],
];

export default function FaqPage() {
  return (
    <div className="wrap narrow section">
      <p className="kicker">FAQ</p>
      <h1>Short answers.</h1>
      {faqs.map(([question, answer]) => (
        <article className="panel" key={question} style={{ marginBottom: "0.8rem" }}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </article>
      ))}
    </div>
  );
}

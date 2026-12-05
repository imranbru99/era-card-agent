import { PageIntro } from "@/components/bits";

export default function GuidePage() {
  return (
    <article className="narrow prose">
      <PageIntro kicker="Guide" title="How the desk files a count." />
      <p>Write a card only if you know the sentence is true and short. End it with one period. Put the year in the year field, not only inside the words.</p>
      <p>Mark read after you have read that sentence. Mark unread if the mark was a mistake. Either action queues READ_COUNT.</p>
      <p>The filed count changes when the job runs and readEnabled is on. An admin uses the button on the jobs page. The same worker is npm run jobs.</p>
      <p>When readEnabled is off, the job records a skip and does not change the filed count. An admin turns the flag on under settings, then runs the jobs button.</p>
      <p>Staff can write cards and run the job. Staff cannot edit roles or delete users. A learner cannot open the office.</p>
    </article>
  );
}

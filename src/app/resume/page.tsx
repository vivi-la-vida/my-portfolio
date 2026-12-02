import type { Metadata } from "next";

export const metadata: Metadata = { title: "Resume | Vivianna Mo" };

export default function ResumePage() {
  return (
    <article style={{ maxWidth: "70ch", margin: "4rem auto", padding: "0 1.5rem" }}>
      <h1>Resume</h1>
      <p>Vivianna Mo · Game designer, interaction designer, and multimedia artist</p>
      <h2>Education</h2>
      <ul>
        <li>Duke University · Graduate studies in Game Design, Development, and Innovation</li>
        <li>New York University · Interactive Media Arts</li>
      </ul>
      <p><a href="https://www.linkedin.com/in/viviannamo/">View my LinkedIn profile</a></p>
    </article>
  );
}

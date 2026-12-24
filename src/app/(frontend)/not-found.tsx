import Link from "next/link";
import { Container } from "@/components/shared/container";

export default function NotFound() {
  return (
    <main id="main-content" className="page-main not-found-page">
      <Container>
        <p className="eyebrow"><span className="eyebrow-dot" /> LOST IN ORBIT</p>
        <h1>That page<br /><em>isn’t here.</em></h1>
        <p>The address may have moved, or the page is still taking shape.</p>
        <Link className="button-link button-link--primary" href="/">Return home</Link>
      </Container>
    </main>
  );
}

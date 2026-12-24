import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const capabilities = [
  { number: "01", title: "Creative strategy", text: "Finding the signal in complexity and giving ideas a clear direction." },
  { number: "02", title: "Product design", text: "Shaping thoughtful digital experiences around real human needs." },
  { number: "03", title: "Technology", text: "Turning considered ideas into useful, resilient digital systems." },
];

export function Capabilities() {
  return (
    <section className="section capabilities" aria-labelledby="capabilities-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 / THE PRACTICE"
            title="Three lenses. One considered practice."
            description="Creative Strategy × Product Design × Technology — connected from the first question to the final experience."
            action={<Link className="text-link" href="/venture">Explore The Venture <ArrowUpRight aria-hidden="true" size={15} /></Link>}
          />
        </Reveal>
        <div className="capability-list">
          {capabilities.map((capability) => (
            <Reveal key={capability.number}>
              <article className="capability-row">
                <span className="capability-row__number">{capability.number}</span>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
                <span className="capability-row__orb" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

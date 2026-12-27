"use client";

import Image from "next/image";
import dossierPortrait from "../../public/images/profile/aryan-workspace.png";
import { ArrowUpRight } from "lucide-react";
import { useMaterialization } from "@/components/motion/materialization";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { PortraitScan } from "@/components/motion/portrait-scan";
import { site } from "@/data/site";
import { routes } from "@/lib/routes";

const specializations = [
  "Full-Stack Developer", "Backend Engineer", "System Integrator",
  "System Architecture", "Cloud Development", "AI-Powered Applications",
];

const cues = [.22, 1.55, 1.87, 2.05, 2.25, 2.47, 2.68] as const;

export function AboutExperience() {
  const { stage, skip, playing } = useMaterialization(cues);
  return <div className="cin-dossier-layout" data-materializing={playing}>
    {playing && <button type="button" className="cin-reveal-skip" onClick={skip}>Skip reveal</button>}
    {stage >= 2 && stage < 5 && <span className="cin-cross-discharge" aria-hidden="true" />}
    <figure className="cin-dossier-portrait cin-brackets cin-materialize" data-pending={stage < 1}>
      <Image src={dossierPortrait} alt="Aryan Agarwal in the supplied dossier portrait" fill priority
        sizes="(max-width: 800px) 95vw, 52vw" />
      {stage >= 1 && <PortraitScan />}
    </figure>
    <section className="cin-identity" aria-labelledby="identity-heading">
      <div className="cin-materialize" data-pending={stage < 3}>
      <p className="cin-kicker">Personal identity</p>
      <p className="cin-division">{site.agency}</p>
      <div id="identity-heading">{stage >= 3 && <TextEffect as="h2">{site.name}</TextEffect>}</div>
      <p className="cin-designation">{site.designation}</p>
      </div>
      <p className="cin-tagline cin-materialize" data-pending={stage < 4}>I design and develop integrated software systems by connecting responsive frontend interfaces, scalable backend architectures, databases and API-driven services. My approach focuses on translating complex requirements into structured system designs, building reliable application workflows and integrating cloud infrastructure and AI-powered capabilities.</p>
      <dl className="cin-identity-records cin-materialize" data-pending={stage < 5}>
        <div><dt>Academic record</dt><dd>BTech — Computer Science and Engineering</dd></div>
        <div><dt>University</dt><dd>Rajasthan Technical University, Kota</dd></div>
        <div><dt>Operator status</dt><dd>Student Developer · Open to Work</dd></div>
      </dl>
      <ul className="cin-tags cin-materialize" data-pending={stage < 6}>{specializations.map((name) => <li key={name}>{name}</li>)}</ul>
      <div className="cin-links cin-materialize" data-pending={stage < 7} inert={stage < 7}>
        <a href={routes.resume} target="_blank" rel="noreferrer">View Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  </div>;
}

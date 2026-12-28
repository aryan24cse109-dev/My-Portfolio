import Image from "next/image";
import commsPortrait from "../../../public/images/profile/aryan-secondary.png";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ResponsivePageContainer } from "@/components/ui/mission-control";
import { site } from "@/data/site";
import { routes } from "@/lib/routes";
import { departmentMetadata } from "@/lib/page-metadata";

export const metadata = departmentMetadata("comms", "Connect with Aryan Agarwal about software engineering, internships, and collaboration.");

export default function CommsPage() {
  const portrait = <Image src={commsPortrait} alt="Aryan Agarwal in the supplied communications portrait" fill priority
    sizes="(max-width: 800px) 88vw, 38vw" />;
  const channels = <>
    <h2 id="comms-operator">Beyonders.</h2>
    <p className="cin-designation">Engineering Systems. Building Connections.</p>
    <div className="cin-links">
      <a href={routes.resume} target="_blank" rel="noreferrer">View CV <ArrowUpRight size={15} aria-hidden="true" /></a>
      <a href={routes.resume} download="Aryan-Agarwal-CV.pdf">Download CV</a>
    </div>
    <div className="cin-comms-channels">
      <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
      <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={"mailto:" + site.email}>Email</a>
    </div>
  </>;

  return <ResponsivePageContainer department="comms"><ContactForm portrait={portrait} channels={channels} /></ResponsivePageContainer>;
}

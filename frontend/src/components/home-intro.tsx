import Image from "next/image";
import heroPortrait from "../../public/images/profile/aryan-hero.png";
import { site } from "@/data/site";

export function HomeIntro() {
  return <section className="cin-operator" aria-labelledby="operator-name">
    <p className="cin-kicker">Operator identity</p>
    <figure className="cin-command-portrait cin-brackets">
      <Image src={heroPortrait} alt="Aryan Agarwal seated in a stone doorway" fill
        sizes="(max-width: 800px) 76vw, 26vw" priority />
      <span className="cin-scan-grid" aria-hidden="true" />
    </figure>
    <h2 id="operator-name">{site.name}</h2>
    <p className="cin-designation">{site.designation}</p>
    <p className="cin-intro">I build frontends, backend services, and integrations for cloud and AI-powered applications.</p>
  </section>;
}

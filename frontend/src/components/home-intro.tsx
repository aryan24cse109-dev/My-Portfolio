import Image from "next/image";
import heroPortrait from "../../public/images/profile/aryan-hero.png";
import { site } from "@/data/site";

export function HomeIntro() {
  return <section className="cin-operator" aria-labelledby="operator-name">
    <figure className="cin-command-portrait" data-command-reveal>
      <Image src={heroPortrait} alt="Aryan Agarwal seated in a stone doorway" fill
        sizes="(max-width: 800px) 36vw, 25vw" priority />
    </figure>
    <h2 id="operator-name" data-command-reveal>{site.name}</h2>
    <p className="cin-designation" data-command-reveal>{site.designation}</p>
    <p className="cin-intro" data-command-reveal>I build frontends, backend services, and integrations for cloud and AI-powered applications.</p>
  </section>;
}

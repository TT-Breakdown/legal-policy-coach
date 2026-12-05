import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { resources } from "@/components/resources";

export default function Overview() {
  return (
    <div className="overview">
      <header className="hero enter">
        <Image src="/legal-policy-coach/table-tennis.webp" alt="" fill preload sizes="100vw" className="hero-photo" />
        <div className="hero-copy">
          <span className="eyebrow"><i aria-hidden="true" />Official resources</span>
          <h1>TTCoach <span>Legal &amp; Support</span></h1>
          <p>Privacy policy, terms of use, and support resources for the TTCoach table tennis coaching app.</p>
        </div>
      </header>
      <section aria-label="Legal and support resources" className="resource-grid grid">
        {resources.map(({ title, icon, href, description, action }) => (
          <article className="resource enter" key={href}>
            <span className="icon-tile"><Icon name={icon} /></span>
            <h2>{title}</h2>
            <p>{description}</p>
            <Link href={href} className="resource-action">
              {action}<span className="arrow-disc"><Icon name="arrow" /></span>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}

import { Icon } from "./icon";

type PolicyProps = {
  icon: "shield" | "book";
  title: string;
  subtitle: string;
  sections: { heading: string; text: string }[];
};

export function Policy({ icon, title, subtitle, sections }: PolicyProps) {
  return (
    <div className="detail-grid">
      <header className="detail-intro enter">
        <span className="icon-tile"><Icon name={icon}/></span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </header>
      <div className="detail-sections">
        {sections.map(({ heading, text }) => (
          <section className="detail-card enter" key={heading}><h2>{heading}</h2><p>{text}</p></section>
        ))}
      </div>
    </div>
  );
}

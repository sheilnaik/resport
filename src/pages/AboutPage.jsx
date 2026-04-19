import { siteContent } from "../data/site";

export default function AboutPage() {
  return (
    <section className="page-shell">
      <div className="page-hero narrow">
        <p className="eyebrow">About RESPORT</p>
        <h1>A business idea built around affordable gear and a second chance to play.</h1>
        <p>{siteContent.mission}</p>
      </div>

      <div className="two-column">
        <article>
          <h2>What makes the business different</h2>
          <p>
            RESPORT is designed for athletes who need quality equipment without paying the highest
            possible price. The store takes in used gear, cleans it, and gives it another life.
          </p>
          <p>
            That makes the business helpful for growing kids, parents managing sports costs, and
            players who just want dependable equipment at a fair price.
          </p>
        </article>
        <article>
          <h2>Who it serves</h2>
          <p>
            The site is meant to feel welcoming to all sports and all ages, from first-time players
            to adults joining local leagues.
          </p>
          <p>
            Instead of focusing only on expensive new equipment, RESPORT focuses on access, value,
            and making the next season easier to start.
          </p>
        </article>
      </div>
    </section>
  );
}

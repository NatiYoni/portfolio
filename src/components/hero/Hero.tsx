import { LuArrowUpRight, LuArrowDown } from "react-icons/lu";
import Image from "next/image";
import { person, projects } from "@/data/portfolio";

const samples = ["Green", "Broken", "Black"];

export function Hero() {
  const coffee = projects.find((project) => project.name === "Coffee Quality Intelligence");
  return (
    <section className="intro page-width" aria-labelledby="intro-name">
      <div className="bio">
        <p className="micro">Backend developer · {person.location}</p>
        <h1 id="intro-name">{person.firstName}{" "}<br /><i>{person.lastName}</i></h1>
        <p className="intro-copy">I write backend software in Go and Python. My projects range from grading Ethiopian coffee to tracking the stock in a flour mill.</p>
        <a className="work-link" href="#projects">Explore my work <LuArrowDown className="arrow" aria-hidden="true" /></a>
      </div>
      {coffee && (
        <figure className="specimen">
          <div className="specimen-board">
            <div className="plate-heading"><span>Bean classification</span></div>
            <div className="samples">
              {samples.map((label) => (
                <figure key={label} className="sample">
                  <div className="sample-photo">
                    <Image src={`/work/${label.toLowerCase()}.webp`} alt={`Coffee bean from the ${label.toLowerCase()} class`} width={640} height={640} loading="eager" unoptimized />
                  </div>
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <figcaption className="plate-caption"><a href={coffee.repo}>{coffee.name} <LuArrowUpRight className="arrow" aria-hidden="true" /></a><a className="sample-source" href={`${coffee.repo}/tree/HEAD/coffee-bean-defect/all_classification`}>View dataset</a></figcaption>
        </figure>
      )}
    </section>
  );
}

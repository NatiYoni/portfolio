import { LuArrowUpRight } from "react-icons/lu";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/sections/Projects";
import { CopyButton } from "@/components/ui/CopyButton";
import { contact, footer, person, platforms, practice, skillGroups } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <header id="top" className="masthead page-width">
        <a className="signature" href="#top" aria-label={`${person.name}, back to top`}>ny<span>.</span></a>
        <nav aria-label="Primary"><a href="#projects">Work</a><a href="#about">Profile</a><a href="#contact">Contact</a></nav>
      </header>
      <main id="main">
        <Hero />
        <Projects />
        <section id="about" className="page-width profile" aria-labelledby="about-title">
          <h2 className="section-title" id="about-title">Profile</h2>
          <div className="profile-grid">
            <div id="skills">
              <h3>Tools I use</h3>
              <dl className="tool-list">{skillGroups.map((group) => (
                <div key={group.title}><dt>{group.title}</dt><dd>{group.skills.map((skill) => skill.name).join(", ")}</dd></div>
              ))}</dl>
            </div>
            <div id="competitive-programming">
              <h3>Competitive programming</h3>
              <p>I practise with A2SV problem sets and Codeforces rounds. My public repositories include Python solutions and the C++ toolkit I use in contests.</p>
              <ul className="reading-list">{practice.repos.map((repo) => (
                <li key={repo.href}><a href={repo.href}>{repo.name} <LuArrowUpRight className="arrow" aria-hidden="true" /></a></li>
              ))}</ul>
              <div className="platform-links">{platforms.map((platform) => <a key={platform.href} href={platform.href}>{platform.name}</a>)}</div>
            </div>
          </div>
        </section>
        <section id="contact" className="contact-block" aria-labelledby="contact-title">
          <div className="page-width">
            <h2 id="contact-title" className="micro">Contact</h2>
            <a className="email" href={`mailto:${person.email}`}>{person.email} <LuArrowUpRight className="arrow" aria-hidden="true" /></a>
            <div className="contact-actions">
              <CopyButton text={person.email} label="Copy email" copiedLabel={contact.copiedLabel} />
              {contact.channels.map((channel) => <a key={channel.href} href={channel.href}>{channel.label}</a>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="colophon page-width"><span>{person.name} · {person.location}</span><a href={footer.sourceHref}>Website source <LuArrowUpRight className="arrow" aria-hidden="true" /></a></footer>
    </>
  );
}

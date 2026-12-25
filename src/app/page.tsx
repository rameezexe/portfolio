import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { projects, showcase } from "@/lib/projects";
import "./portfolio.css";

const github = "https://github.com/rameezexe";
const services = [
  [
    "Business websites",
    "Give customers a place to explore your services, see your work and request a quote.",
  ],
  [
    "Online stores",
    "Take orders online with a product catalogue, payment integration and a dashboard for your team.",
  ],
  [
    "Custom apps",
    "Turn a manual process into a web or Android app, with accounts, live updates and integrations where you need them.",
  ],
];
const additionalProjects = projects.filter(
  (p) => !showcase.some((card) => p.dir === "./" + card.repo),
);

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={down ? "M12 4v16m-7-7 7 7 7-7" : "M5 19 19 5M5 5h14v14"} />
    </svg>
  );
}

function Card({ project: p }: { project: (typeof showcase)[number] }) {
  return (
    <article className="case">
      <a
        className="cover"
        href={p.site}
        aria-label={`Visit ${p.name}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          className={p.repo === "kitten-buddy" ? "kitten" : undefined}
          src={`/work/${p.image}`}
          width={680}
          height={425}
          unoptimized
          alt=""
        />
      </a>
      <div className="copy">
        <small>{p.kind}</small>
        <h3>
          <a href={p.site} target="_blank" rel="noopener noreferrer">
            {p.name}
            <Arrow />
          </a>
        </h3>
        <p>{p.blurb}</p>
        <div className="tags">
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
          <a
            href={
              p.repo === "kitten-buddy"
                ? github + "/kitten-buddy-releases"
                : p.repo === "pocketstream"
                  ? "/pocketstream.apk"
                  : github + "/" + p.repo
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            {p.repo === "kitten-buddy"
              ? "Releases"
              : p.repo === "pocketstream"
                ? "APK"
                : "Code"}{" "}
            <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="portfolio" id="top">
      <header>
        <div className="wrap bar">
          <a className="brand" href="#top">
            <span aria-hidden="true">&gt;_</span> Rameez
          </a>
          <nav aria-label="Main">
            <a href="#projects">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </nav>
          <a className="talk" href="#contact">
            Let’s talk <Arrow />
          </a>
        </div>
      </header>
      <main className="wrap">
        <section className="intro">
          <div>
            <div className="available">
              <i />
              Available for freelance work
            </div>
            <h1>
              Rameez Shaikh<span>.</span>
            </h1>
            <h2>Full-stack developer</h2>
            <p>
              I build websites, online stores and Android apps for businesses
              that want to reach more customers and simplify daily work.
            </p>
            <div className="actions">
              <a className="primary" href="#contact">
                Start a project <Arrow />
              </a>
              <a href="#projects">
                View work <Arrow down />
              </a>
            </div>
          </div>
          <Image
            className="stack"
            src="/stack.svg"
            alt=""
            width={600}
            height={520}
            priority
          />
        </section>
        <section id="projects" className="block">
          <div className="heading">
            <h2>
              Selected work<span>.</span>
            </h2>
            <a href={github} target="_blank" rel="noopener noreferrer">
              View GitHub <Arrow />
            </a>
          </div>
          <div className="gallery">
            {showcase.slice(0, 3).map((p) => (
              <Card key={p.repo} project={p} />
            ))}
          </div>
          <details>
            <summary>
              <span>
                More projects ({showcase.length - 3 + additionalProjects.length}
                )
              </span>
              <span>Show fewer projects</span>
            </summary>
            <div className="gallery">
              {showcase.slice(3).map((p) => (
                <Card key={p.repo} project={p} />
              ))}
            </div>
            {additionalProjects.map((p) => (
              <article key={p.dir} className="extra">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {p.links.length ? (
                  <a href={p.links[0].href}>
                    {p.action} <Arrow />
                  </a>
                ) : (
                  <small>{p.action}</small>
                )}
              </article>
            ))}
          </details>
        </section>
        <section id="services" className="block">
          <h2>
            Services<span>.</span>
          </h2>
          <div className="gallery">
            {services.map(([name, description], i) => (
              <div key={name}>
                <small>/ 0{i + 1}</small>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="about" className="block split">
          <h2>
            About me<span>.</span>
          </h2>
          <div>
            <p>
              I’m Rameez. I work on both sides of a product, from the screen
              your customers see to the tools your team uses behind the scenes.
            </p>
            <p>
              I use React and Next.js for websites, Java and Node.js for backend
              services, and Kotlin for Android. I also deploy applications on
              AWS.
            </p>
            <a href="/resume.pdf">
              View résumé <Arrow />
            </a>
          </div>
        </section>
        <section id="contact" className="block split">
          <div>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>
              What are you building, who is it for, and when do you want to
              launch? Include a budget range if you have one.
            </p>
            <a href="mailto:shaikhrameez516@gmail.com">
              shaikhrameez516@gmail.com <Arrow />
            </a>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="wrap bar">
        <span>© Rameez Shaikh</span>
        <a href="/terminal">Terminal mode</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

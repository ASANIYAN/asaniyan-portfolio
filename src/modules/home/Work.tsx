import type { ReactNode } from "react";
import ClaimGame from "./ClaimGame";

type ProjectProps = {
  name: string;
  summary: string;
  links: { label: string; href: string }[];
  flip?: boolean;
  /** A picture or demo. Without one, the project is text only. */
  children?: ReactNode;
};

const Project = ({ name, summary, links, flip, children }: ProjectProps) => (
  <article className={flip ? "project flip" : "project"}>
    {children && <div className="media">{children}</div>}
    <div>
      <h3>{name}</h3>
      <p>{summary}</p>
      <nav aria-label={`${name} links`}>
        {links.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  </article>
);

// Cropped to 16:10 in CSS, whatever the file's own height.
const Screenshot = ({ file, alt }: { file: string; alt: string }) => (
  <img
    src={`/images/projects/${file}`}
    alt={alt}
    width={1440}
    height={900}
    loading="lazy"
  />
);

const Work = () => (
  <section className="section" id="work">
    <h2>Things I've built</h2>

    <Project
      name="Paper Trail"
      summary="When your appraisal comes round, you've forgotten half of what you did. Paper Trail is where you write it down the day it happens and keep the proof next to it. At the end of the year you hand the whole thing in as a Word, PDF or PowerPoint file."
      links={[
        { label: "Visit it", href: "https://paper-trail-web-two.vercel.app/" },
      ]}
    >
      <Screenshot
        file="paper-trail.jpg"
        alt="Paper Trail home page: a path of papers leading back through the year"
      />
    </Project>

    <Project
      flip
      name="Ligature"
      summary="Scrabble with a friend. You send them a link and you're both playing, with no sign-up. The game works out every score itself, so nobody can cheat."
      links={[
        {
          label: "Play it",
          href: "https://ligature-server.onrender.com/",
        },
        { label: "See the code", href: "https://github.com/ASANIYAN/Ligature" },
      ]}
    >
      <ClaimGame />
    </Project>

    <Project
      name="Unred"
      summary="An online magazine for a client in entertainment. The editors write, check and publish their own stories without having to call me."
      links={[{ label: "Read it", href: "https://unred.co" }]}
    >
      <Screenshot file="unred.jpg" alt="Unred magazine home page" />
    </Project>

    <div className="more">
      <Project
        name="Recall"
        summary="Flashcards for learning to code. There are no streaks and no points. A card counts as mastered after a long run of right answers, and one slip sends it back. It works with no internet."
        links={[
          { label: "Try it", href: "https://recall-pi-six.vercel.app" },
          { label: "See the code", href: "https://github.com/ASANIYAN/recall" },
        ]}
      >
        <Screenshot
          file="recall.jpg"
          alt="Recall home page with a flashcard to try"
        />
      </Project>

      <Project
        name="MagikInterior"
        summary="Take a photo of your room, pick a style, and see it redone. The AI is slow and sometimes fails, so most of my work went into the wait: showing you what's happening and never freezing the page."
        links={[{ label: "Visit it", href: "https://magikinterior.com/" }]}
      >
        <Screenshot
          file="magikinterior.jpg"
          alt="MagikInterior home page with a redesigned bedroom"
        />
      </Project>

      <Project
        name="Lyncs"
        summary="It makes long links short and counts who clicks. The counting happens after you've already been sent on, so nobody sits waiting for it."
        links={[
          { label: "Visit it", href: "https://lyncss.vercel.app/" },
          {
            label: "See the code",
            href: "https://github.com/ASANIYAN/Lyncs-backend",
          },
        ]}
      >
        <Screenshot file="lyncs.jpg" alt="Lyncs sign-up page" />
      </Project>

      <Project
        name="Payments, for practice"
        summary="A practice project to learn how payments work. It makes sure nobody is charged twice, and it handles payments that get stuck halfway. It has never used real money."
        links={[
          {
            label: "See the code",
            href: "https://github.com/ASANIYAN/payment-gateway",
          },
        ]}
      />
    </div>
  </section>
);

export default Work;

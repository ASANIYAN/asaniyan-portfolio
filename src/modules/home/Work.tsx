import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ClaimGame from "./ClaimGame";

type ProjectProps = {
  name: string;
  summary: string;
  links: { label: string; href: string }[];
  note: ReactNode;
  flip?: boolean;
  children: ReactNode;
};

const Project = ({
  name,
  summary,
  links,
  note,
  flip,
  children,
}: ProjectProps) => (
  <article className={flip ? "project flip" : "project"}>
    <div>
      {children}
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
    <aside>
      <b>My note</b>
      {note}
    </aside>
  </article>
);

// Cropped to 16:10 in CSS, whatever the file's own height.
const Screenshot = ({ src, alt }: { src: string; alt: string }) => (
  <img src={src} alt={alt} width={1440} height={900} loading="lazy" />
);

const Work = () => (
  <section className="section" id="work">
    <h2>Projects, with my notes in the margin</h2>

    <Project
      name="Meridian"
      summary="A shared document where everyone's changes appear as they type, with an AI assistant that edits alongside you. The plug at the top of this page is a small version of it."
      links={[
        { label: "Open it", href: "https://meri-dian.vercel.app" },
        {
          label: "Read the code",
          href: "https://github.com/ASANIYAN/Meridian",
        },
      ]}
      note={
        <>
          I built it specifically to understand how tools like Google Docs and
          Figma actually work under the hood.
          <br />
          <Link to="/blog/building-meridian-real-time-collaboration">
            From my post on Meridian
          </Link>
        </>
      }
    >
      <Screenshot
        src="/images/projects/meridian.jpg"
        alt="Meridian collaborative editor home page"
      />
    </Project>

    <Project
      flip
      name="Ligature"
      summary="Send a friend one link and play a full word game together, with no sign-up. Your move lands straight away, and the server decides if it counts."
      links={[
        {
          label: "Play the real one",
          href: "https://ligature-server.onrender.com/",
        },
        {
          label: "Read the code",
          href: "https://github.com/ASANIYAN/Ligature",
        },
      ]}
      note={
        <>
          The client's answer is never believed. It's just never asked to
          matter.
          <br />
          <Link to="/blog/every-client-request-is-just-a-claim">
            From my post on trust
          </Link>
        </>
      }
    >
      <ClaimGame />
    </Project>

    <Project
      name="Unred"
      summary="An online magazine for a client in entertainment. Their editors take a story from draft to published without touching code."
      links={[{ label: "Read it", href: "https://unred.co" }]}
      note="The brief came with real deadlines and a real editorial team, so the CMS structure mattered as much as the front end."
    >
      <Screenshot
        src="/images/projects/unred.jpg"
        alt="Unred online magazine home page"
      />
    </Project>

    <p className="also">
      I also built <a href="https://recall-pi-six.vercel.app">Recall</a>,
      flashcards that work offline,{" "}
      <a href="https://lyncss.vercel.app/">Lyncs</a>, a link shortener,{" "}
      <a href="https://magikinterior.com/">MagikInterior</a>, which redesigns a
      room from a photo, and{" "}
      <a href="https://github.com/ASANIYAN/payment-gateway">
        a practice payment system
      </a>{" "}
      that won't charge you twice.
    </p>
  </section>
);

export default Work;

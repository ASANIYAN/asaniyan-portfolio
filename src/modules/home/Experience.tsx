const jobs = [
  {
    company: "Sharperly",
    role: "Software Engineer",
    dates: "June 2024 to May 2026",
    about:
      "A finance app where customers sign up, prove who they are and make payments. More than 1,000 people used it.",
    work: [
      "Built the screens customers used to open an account, make payments and see their transactions.",
      "Built the dashboard the team used to manage customers and payments.",
      "Found and fixed problems in the live app when customers ran into them.",
      "Made reusable parts that let other engineers add new screens faster.",
    ],
  },
  {
    company: "Hecord",
    role: "Frontend Engineer",
    dates: "December 2023 to June 2024",
    about: "Software that clinics and pharmacies use to run their day.",
    work: [
      "Put patient records, prescriptions, stock and bills in one place, updating live as staff worked.",
      "Made pages load about 40% faster for clinics with slow internet.",
      "Made it easier to use for people with disabilities, meeting the WCAG 2.1 AA standard.",
      "Built sales and stock reports that pharmacy staff used to put together by hand.",
    ],
  },
  {
    company: "AuditBar",
    role: "Frontend Engineer",
    dates: "January to December 2023",
    about: "A business selling online to more than 500 customers.",
    work: [
      "Built the online shop, designed for phones first. It became the main way customers bought.",
      "Built invoices that send themselves, so nobody had to chase payments by hand.",
      "Sales enquiries grew to three times what they were, partly because of this work.",
    ],
  },
];

const Experience = () => (
  <section className="section" id="experience">
    <h2>Where I've worked</h2>
    <p className="about">
      I studied computer science at FUTA in Akure. I started in frontend and now
      work on backend too.
    </p>
    <div className="jobs">
      {jobs.map(({ company, role, dates, about, work }) => (
        <article key={company}>
          <header>
            <h3>{company}</h3>
            <p>{role}</p>
            <p>{dates}</p>
          </header>
          <div>
            <p>{about}</p>
            <ul>
              {work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
    <a className="cv-link" href="/Asaniyan_Ayomide_Paul_CV.pdf">
      Read my CV
    </a>
  </section>
);

export default Experience;

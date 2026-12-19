const jobs = [
  {
    company: "Sharperly",
    work: "Payment and admin screens used by more than 1,000 people, where a display bug means a wrong balance.",
    dates: "June 2024 to May 2026",
  },
  {
    company: "Hecord",
    work: "Patient records, prescriptions and billing for clinics and pharmacies on unreliable internet. Accessible to the WCAG 2.1 AA standard.",
    dates: "December 2023 to June 2024",
  },
  {
    company: "AuditBar",
    work: "A phone-first shop that became the main sales channel for more than 500 customers, plus invoices that send themselves.",
    dates: "January to December 2023",
  },
];

const Experience = () => (
  <section className="section" id="experience">
    <h2>Three years of work people rely on</h2>
    <dl className="jobs">
      {jobs.map(({ company, work, dates }) => (
        <div key={company}>
          <dt>{company}</dt>
          <dd>{work}</dd>
          <dd>{dates}</dd>
        </div>
      ))}
    </dl>
    <a className="cv-link" href="/Asaniyan_Ayomide_Paul_CV.pdf">
      Read my CV
    </a>
  </section>
);

export default Experience;

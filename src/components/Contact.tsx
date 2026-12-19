import { useState } from "react";

const EMAIL = "ayomidepaulasaniyan@gmail.com";

/** Closes every page. Opens the visitor's own email app, so no keys or forms. */
const Contact = () => {
  const [message, setMessage] = useState("Hi Ayomide, ");
  const subject = encodeURIComponent("Hello from your portfolio");
  const href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;

  return (
    <section className="contact" id="contact">
      <div>
        <h2>Get in touch</h2>
        <p className="intro">
          Have a job, a project or a question? Send me a message.
        </p>
        <label htmlFor="message">Your message</label>
        <textarea
          id="message"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <a className="button" href={href}>
          Open in your email app
        </a>
      </div>
      <div>
        <div>
          <p>Or write to me directly</p>
          <a className="mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <footer>
          <a href="https://github.com/ASANIYAN">GitHub</a>
          <a href="https://www.linkedin.com/in/ayomide-asaniyan/">LinkedIn</a>
          <a href="/Asaniyan_Ayomide_Paul_CV.pdf">CV</a>
        </footer>
      </div>
    </section>
  );
};

export default Contact;

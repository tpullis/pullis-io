import Nav from "@/app/components/nav";

export default function Contact() {
  return (
    <div className="contact-page">
      <header className="policy-header">
        <h1>Contact</h1>
      </header>

      <main className="contact-body">
        <section className="policy-section">
          <h2>Travis Pullis</h2>
          <p>
            <a href="mailto:pullist@gmail.com">pullist@gmail.com</a>
          </p>
          <p>
            <a
              href="https://www.linkedin.com/in/travispullis/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </section>

        <section className="policy-section">
          <h2>Support</h2>
          <p>
            For app or product inquiries:{" "}
            <a href="mailto:help@pullis.io">help@pullis.io</a>
          </p>
        </section>

        <section className="policy-section">
          <h2>GitHub</h2>
          <p>
            <a
              href="https://github.com/tpullis"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/tpullis
            </a>
          </p>
        </section>

        <Nav />
      </main>
    </div>
  );
}

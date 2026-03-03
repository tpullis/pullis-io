import type { Metadata } from "next";
import PolicyLayout from "../../components/policy-layout";

export const metadata: Metadata = {
  title: "Privacy Policy – Crafts Collector | pullis.io",
};

export default function CraftsCollectorPrivacy() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      subtitle="Crafts Collector"
      lastUpdated="March 2, 2026"
    >
      <section className="policy-section">
        <h2>Overview</h2>
        <p>
          Crafts Collector (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
          &ldquo;us&rdquo;) is committed to protecting your privacy. This
          Privacy Policy explains what information is collected when you use our
          iOS application and how it is used.
        </p>
        <p>
          <strong>The short version:</strong> We do not collect, store, or share
          any personal information about you. The only data we collect is
          anonymous, aggregated diagnostic telemetry used solely to understand
          app performance and stability.
        </p>
      </section>

      <section className="policy-section">
        <h2>Information We Collect</h2>
        <p>
          We collect <strong>anonymous operational telemetry</strong> only. This
          includes:
        </p>
        <ul>
          <li>
            Event counts (e.g., how many times a screen is opened, buttons
            tapped)
          </li>
          <li>Performance metrics (e.g., load times, error rates)</li>
          <li>Crash and stability signals</li>
        </ul>
        <p>
          This data is sent via <strong>OpenTelemetry</strong> to Grafana Cloud
          for monitoring and observability. It does <em>not</em> include your
          name, email address, device identifier, IP address, location, or any
          other information that could identify you personally.
        </p>
      </section>

      <section className="policy-section">
        <h2>Information We Do NOT Collect</h2>
        <ul>
          <li>Name, email, or contact information</li>
          <li>Device identifiers (IDFA, IDFV, etc.)</li>
          <li>Location data</li>
          <li>Health or financial data</li>
          <li>User-generated content</li>
          <li>Browsing history or usage data tied to an individual</li>
          <li>Cookies or tracking technologies</li>
        </ul>
      </section>

      <section className="policy-section">
        <h2>How We Use Collected Data</h2>
        <p>
          The anonymous telemetry data we collect is used exclusively to:
        </p>
        <ul>
          <li>Monitor app health and performance</li>
          <li>Diagnose crashes and errors</li>
          <li>Improve app stability and user experience</li>
        </ul>
        <p>
          This data is never used for advertising, profiling, or sold to third
          parties.
        </p>
      </section>

      <section className="policy-section">
        <h2>Third-Party Services</h2>
        <p>
          We use <strong>Grafana Cloud</strong> to receive and display our
          telemetry data. Grafana receives only the anonymous event data
          described above. Please refer to{" "}
          <a
            href="https://grafana.com/legal/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Grafana&apos;s Privacy Policy
          </a>{" "}
          for information on how they handle data on their platform.
        </p>
        <p>
          We use <strong>OpenTelemetry</strong>, an open-source observability
          framework, to collect and transmit this data. OpenTelemetry does not
          independently store or process your data.
        </p>
      </section>

      <section className="policy-section">
        <h2>Data Retention</h2>
        <p>
          Anonymous telemetry data is retained in Grafana Cloud for operational
          purposes in accordance with our Grafana plan settings. Because this
          data contains no personal information, it is not subject to deletion
          requests; however, we regularly purge old data as a matter of good
          practice.
        </p>
      </section>

      <section className="policy-section">
        <h2>Children&apos;s Privacy</h2>
        <p>
          Our app does not knowingly collect personal information from children
          under 13. Since we collect no personal information from any user, this
          app is safe for all ages from a data-privacy perspective.
        </p>
      </section>

      <section className="policy-section">
        <h2>Your Rights</h2>
        <p>
          Because we do not collect personally identifiable information, there is
          no personal data associated with you for us to access, correct, or
          delete. If you have questions or concerns, you are always welcome to
          contact us.
        </p>
      </section>

      <section className="policy-section">
        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. When we do, we
          will revise the &ldquo;Last updated&rdquo; date at the top of this
          page. We encourage you to review this page periodically.
        </p>
      </section>

      <section className="policy-section">
        <h2>Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at:
        </p>
        <p>
          <a href="mailto:privacy@pullis.io">privacy@pullis.io</a>
        </p>
      </section>

      <section className="policy-section">
        <h2>App Store Privacy Nutrition Label</h2>
        <p>
          The information below corresponds to the answers provided in App Store
          Connect under <strong>App Privacy</strong>.
        </p>

        <div className="nutrition-label">
          <h3>Privacy Nutrition Label</h3>
          <div className="nl-serving">
            <strong>Crafts Collector</strong>
            <br />A summary of data collected by this app
          </div>

          <div className="nl-row nl-thick">
            <span className="nl-label">Data Not Linked to You</span>
          </div>
          <div className="nl-row">
            <span className="nl-label">Usage Data</span>
            <span className="nl-badge">Collected</span>
          </div>
          <div className="nl-row nl-sub">
            <span>Anonymous event / performance telemetry</span>
          </div>

          <div className="nl-row nl-thick" style={{ marginTop: "0.5rem" }}>
            <span className="nl-label">Data Not Collected</span>
          </div>
          {[
            "Contact Info",
            "Location",
            "Identifiers",
            "Health & Fitness",
            "Financial Info",
            "Browsing History",
            "Sensitive Info",
            "User Content",
            "Purchases",
            "Diagnostics",
          ].map((item) => (
            <div className="nl-row" key={item}>
              <span>{item}</span>
              <span className="nl-badge nl-none">None</span>
            </div>
          ))}

          <p className="nl-footer">
            Usage data is anonymous, aggregated, and used solely for app
            performance monitoring. It is not linked to your identity and is not
            used for advertising or tracking.
          </p>
        </div>
      </section>
    </PolicyLayout>
  );
}

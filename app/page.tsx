import Typewriter from "./components/typewriter";
import Nav from "./components/nav";
import Footnote from "./components/footnote";

export default function Home() {
  return (
    <main className="hero">
      <div className="hero-content">
        <h1>
          <Typewriter text="Hello." />
        </h1>
        <Nav />
      </div>
      <Footnote
        text="Looking for Privacy Policies?"
        linkText="View them here"
        href="/privacy/crafts-collector"
      />
    </main>
  );
}

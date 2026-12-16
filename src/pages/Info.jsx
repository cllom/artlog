import { useState } from "react";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import { StudioDrawing } from "../art";
import { collaborators, notes, projects } from "../data";

export default function Info() {
  useTitle("About the studio | Artlog");
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const [angle, setAngle] = useState(0);
  const names = [...collaborators, ...collaborators];

  return (
    <>
      <section className="hero-studio">
        <StudioDrawing />
        <div className="hero-lockup">
          <p className="eyebrow">A studio for prints</p>
          <h1>“Artlog”</h1>
        </div>
      </section>
      <section className="prose">
        <p>
          Artlog is a studio for prints, editions, and the occasional one-off. The pictures are built from flat color and watched scenes — balconies, pitches, night markets, rooms with the radio on.
        </p>
        <p>
          Editions are made to order, on paper you can live with. The work keeps a deliberate rawness: enough drawing to feel made by hand, enough shape to read from across a room.
        </p>
        <p>
          The studio ships from a small workroom. Commissions, licensing, and collaborations start with a note to the desk below.
        </p>
      </section>

      <section className="info-block">
        <h2>Studio notes</h2>
        <ul className="notes">
          {notes.map((note, index) => (
            <li key={note.title}>
              <button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                {note.title}
              </button>
              {open === index && <p>{note.body}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="info-block">
        <div className="reel-head">
          <h2>In the company of</h2>
          <button onClick={() => setPaused((value) => !value)}>{paused ? "Play the reel" : "Pause the reel"}</button>
        </div>
        <div className={`reel ${paused ? "is-paused" : ""}`}>
          <div className="reel-track">
            {names.map((name, index) => (
              <span key={`${name}-${index}`}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="info-block press">
        <h2>For press & collaborations</h2>
        <a href="mailto:studio@artlog.studio">studio@artlog.studio</a>
      </section>

      <section className="info-block">
        <div className="reel-head">
          <h2>Selected projects</h2>
          <div className="arrows">
            <button aria-label="Turn the ring left" onClick={() => setAngle((value) => value - 1)}>
              ←
            </button>
            <button aria-label="Turn the ring right" onClick={() => setAngle((value) => value + 1)}>
              →
            </button>
          </div>
        </div>
        <div className="ring-stage">
          <div
            className="ring"
            style={{ transform: `translateZ(-280px) rotateY(${angle * (360 / projects.length)}deg)` }}
          >
            {projects.map((project, index) => (
              <article
                key={project.title}
                style={{
                  transform: `rotateY(${index * (360 / projects.length)}deg) translateZ(280px)`,
                  background: project.tone,
                  color: project.ink,
                }}
              >
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* eslint-disable @next/next/no-img-element */
import { place } from "@/lib/place";

/**
 * What the laptop screen shows once it swings round: a short About, sized to the
 * screen of whichever canvas is active (laptop on wide screens, tablet on tall
 * ones). Each block carries data-in so the scroll scene can bring them in.
 * The full story lives on /about; the work follows below the scene.
 */
/** The software she works in; icons are the same ones the About page uses. */
const TOOLS = [
  { id: "photoshop", name: "Photoshop" },
  { id: "illustrator", name: "Illustrator" },
  { id: "indesign", name: "InDesign" },
  { id: "figma", name: "Figma" },
  { id: "procreate", name: "Procreate" },
];

export default function LaptopAbout() {
  return (
    <div
      className="lab place"
      style={place({ x: 353.5, y: 254.6, w: 1089.5, h: 683.4 }, { x: 28, y: 110, w: 394, h: 744 })}
    >
      <div className="lab-photo" data-in>
        <img src="/figma/about-woman.webp" alt="Vaishnavi, seen on a camera's screen" />
      </div>
      <div className="lab-text">
        <h2 className="cal" data-in>
          Hi, I&rsquo;m Vaishnavi
        </h2>
        <p data-in>
          A fashion designer interested in the relationship between form, function, material and storytelling.
        </p>
        <p className="lab-more" data-in>
          I work on experimental womenswear, sculptural silhouettes and unconventional construction, from illustration
          and draping to pattern making and tech packs.
        </p>
        <ul className="lab-tools" data-in aria-label="Software I use">
          {TOOLS.map((t) => (
            <li key={t.id}>
              <img src={`/figma/tool-${t.id}.svg`} alt="" />
              <span>{t.name}</span>
            </li>
          ))}
        </ul>
        <div className="lab-row" data-in>
          <a className="lab-btn" href="/about">
            More about me
          </a>
          <span className="lab-avail">
            <i aria-hidden /> Open to work from January 2027
          </span>
        </div>
      </div>
    </div>
  );
}

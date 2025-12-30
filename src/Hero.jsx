import HeroCard from "./component/HeroCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDesktop } from "@fortawesome/free-solid-svg-icons";
import { faCss3 } from "@fortawesome/free-brands-svg-icons";
import { faGem } from "@fortawesome/free-regular-svg-icons";
import Color from "./component/Color";
import Resize from "./component/Resize";

export default function Hero() {
  return (
    <>
      <div className="w-full mx-auto max-w-6xl my-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-4">
        <HeroCard
          title="Responsive Design"
          icon={<FontAwesomeIcon icon={faDesktop} />}
          description={
            <ul>
              <li>Build-in responsiveness</li>
              <li>Mobile first fluid grid</li>
              <li>fit any screen size</li>
              <li>Pc Tablet and Mobile</li>
            </ul>
          }
        />
        <HeroCard
          title="Standard CSS3"
          icon={<FontAwesomeIcon icon={faCss3} />}
          description={
            <ul>
              <li>Standard CSS only</li>
              <li>Easy to learn</li>
              <li>No need for jQuery</li>
              <li>No JavaScript library</li>
            </ul>
          }
        />
        <HeroCard
          title="Design"
          icon={<FontAwesomeIcon icon={faGem} />}
          description={
            <ul>
              <li>Paper like design</li>
              <li>Bold colors and shadows</li>
              <li>Equal across platform</li>
              <li>Equal across devices</li>
            </ul>
          }
        />
      </div>
    </>
  );
}

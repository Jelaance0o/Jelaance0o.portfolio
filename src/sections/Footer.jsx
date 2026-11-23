import SocialLinks from "../components/SocialLinks";
import ResumeLink from "../components/ResumeLink";
import SoundToggle from "../components/SoundToggle";
import { lenis } from "../hooks/useLenis";
import { sfx } from "../audio/sfx";
export default function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => { // stars rush past (warp) + whoosh while the page flies back up
    sfx.whoosh(); window.dispatchEvent(new Event("warp"));
    lenis ? lenis.scrollTo(0, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 3) }) : window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="footer">
      <p className="huge2">KEEP BUILDING.<br />KEEP SHIPPING.</p>
      <div className="footer__row">
        <div><b>JELAANCE0O</b><p>SOFTWARE ENGINEER · FRONTEND / FULL-STACK DEVELOPER</p></div>
        <div className="footer__links"><SocialLinks /><ResumeLink /><SoundToggle /></div>
        <p className="avail"><i className="pulse" /> OPEN TO OPPORTUNITIES</p>
      </div>
      <div className="footer__legal">
        <p className="label">© {year} Jelaance Roy. All rights reserved.<br />Designed &amp; developed by Jelaance Roy.</p>
        <button type="button" className="totop" onClick={toTop} aria-label="Back to top">BACK TO TOP <span aria-hidden="true">↑</span></button>
      </div>
    </footer>
  );
}

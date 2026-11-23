import { useState } from "react";
import { sfx } from "../audio/sfx";
export default function SoundToggle() {
  const [on, setOn] = useState(sfx.isOn());
  const toggle = () => { const v = !on; sfx.setOn(v); setOn(v); if (v) sfx.click(); };
  return <button type="button" className="sound" aria-pressed={on} aria-label={on ? "Mute sound effects" : "Turn on sound effects"} onClick={toggle}>♪ SOUND {on ? "ON" : "OFF"}</button>;
}

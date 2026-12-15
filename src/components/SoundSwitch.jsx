import { useState } from "react";
import { getSoundEnabled, setSoundEnabled } from "../sound";

export default function SoundSwitch() {
    const [enabled, setEnabled] = useState(getSoundEnabled);
    return (
        <button
            type="button"
            className="sound-switch"
            aria-pressed={enabled}
            onClick={() => {
                setSoundEnabled(!enabled);
                setEnabled(!enabled);
            }}
        >
            Sound <span aria-hidden="true">{enabled ? "on" : "off"}</span>
        </button>
    );
}

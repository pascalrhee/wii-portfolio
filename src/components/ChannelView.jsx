import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { playCue } from "../sound";
import SoundSwitch from "./SoundSwitch";

export default function ChannelView({ channel }) {
    const heading = useRef(null);
    useEffect(() => {
        document.title = channel.title + " | Portfolio";
        heading.current?.focus({ preventScroll: true });
    }, [channel]);

    return (
        <main className="channel-cover" data-palette={channel.id}>
            {channel.image && <img src={channel.image.src} alt={channel.image.alt} className="cover-image" />}
            <div className="cover-controls">
                <Link
                    to="/"
                    viewTransition
                    replace
                    state={{ fromChannel: channel.id }}
                    onClick={() => playCue("home")}
                    className="sound-switch"
                >
                    Menu
                </Link>
                <SoundSwitch />
            </div>
            <div className="cover-content">
                <h1 ref={heading} tabIndex={-1}>{channel.title}</h1>
                <p>{channel.sample}</p>
            </div>
        </main>
    );
}

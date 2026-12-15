import { useEffect, useState } from "react";
import SoundSwitch from "./SoundSwitch";

const digitSegments = [
    "abcdef", "bc", "abdeg", "abcdg", "bcfg",
    "acdfg", "acdefg", "abc", "abcdefg", "abcdfg",
];

function ClockDigits({ value }) {
    return (
        <span className="clock-digits" aria-hidden="true">
            {[...value].map((digit, index) => digit === ":" ? (
                <span className="clock-colon" key={index} />
            ) : (
                <span className="clock-digit" key={index}>
                    {[..."abcdefg"].map((segment) => (
                        <span
                            className={"segment segment-" + segment}
                            data-on={(digitSegments[digit] ?? "g").includes(segment) ? "" : undefined}
                            key={segment}
                        />
                    ))}
                </span>
            ))}
        </span>
    );
}

const MmFooter = () => {
    const [currentDate, setCurrentDate] = useState("");
    const [currentTime, setCurrentTime] = useState("");
    const [meridiem, setMeridiem] = useState("");

    useEffect(() => {
        const updateDateTime = () => {
            const date = new Date();
            const formattedDate = date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "numeric",
                day: "numeric",
            });
            const formattedTime = date.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
                hour12: true,
            });
            setCurrentDate(formattedDate.replace(/,/g, ""));
            setCurrentTime(formattedTime.replace(/(AM|PM)/, "").trim());
            setMeridiem(formattedTime.match(/AM|PM/)?.[0] ?? "");
        };
        updateDateTime();
        const intervalId = setInterval(updateDateTime, 1000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <footer className="mm-footer-bg">
            <div className="menu-sound"><SoundSwitch /></div>
            <div className="menu-clock" aria-label="Local time" role="group">
                <div className="clock-time" data-clock-time>
                    <span className="sr-only">{currentTime || "--:--"}</span>
                    <ClockDigits value={currentTime || "--:--"} />{" "}
                    <span className="clock-meridiem">{meridiem}</span>
                </div>
                <div className="clock-date" data-clock-date>{currentDate}</div>
            </div>
        </footer>
    );
};

export default MmFooter;

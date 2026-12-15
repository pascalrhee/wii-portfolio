import { useEffect, useRef } from "react";
import { useLocation, useNavigationType, useOutletContext } from "react-router-dom";
import { channels } from "../portfolio";
import BannerChannel from "./BannerChannel";
import EmptyChannel from "./EmptyChannel";
import MmFooter from "./MmFooter";

export default function MainMenu() {
    const { key, state } = useLocation();
    const navigationType = useNavigationType();
    const menuSelections = useOutletContext();
    const grid = useRef(null);
    const hand = useRef(null);

    const hideHand = () => {
        hand.current.hidden = true;
        grid.current.removeAttribute("data-hand-active");
    };

    const moveHand = (event) => {
        if (event.pointerType !== "mouse" || !event.target.closest("[data-tile]")) {
            hideHand();
            return;
        }
        hand.current.style.translate = (event.clientX - 4) + "px " + (event.clientY - 2) + "px";
        hand.current.hidden = false;
        grid.current.setAttribute("data-hand-active", "");
    };

    useEffect(() => {
        const id = navigationType === "POP"
            ? menuSelections.current.get(key)
            : state?.fromChannel;
        if (!id) return;
        const tile = [...grid.current.querySelectorAll("[data-tile]")].find(
            (link) => link.dataset.tile === id
        );
        tile?.focus({ preventScroll: true });
    }, [key, menuSelections, navigationType, state]);

    return (
        <div className="menu-board mm-striped-bg bg-gray-100 min-h-screen flex flex-col">
            <main className="flex-grow">
                <h1 className="sr-only">Portfolio menu</h1>
                <nav
                    ref={grid}
                    aria-label="Portfolio channels"
                    onPointerMove={moveHand}
                    onPointerLeave={hideHand}
                    onPointerCancel={hideHand}
                    className="grid grid-cols-2 md:flex flex-wrap xl:px-32 md:pt-4 p-3 pt-4 justify-center"
                >
                    {channels.map((channel) => (
                        <div className="md:w-1/4 p-[0.4vh]" data-slot key={channel.id}>
                            <BannerChannel
                                channel={channel}
                                onSelect={() => menuSelections.current.set(key, channel.id)}
                            />
                        </div>
                    ))}
                    {Array.from({ length: 12 - channels.length }, (_, index) => (
                        <div className="md:w-1/4 p-[0.4vh]" data-slot key={index}>
                            <EmptyChannel />
                        </div>
                    ))}
                </nav>
                <span ref={hand} className="console-hand" aria-hidden="true" hidden />
            </main>
            <MmFooter />
        </div>
    );
}

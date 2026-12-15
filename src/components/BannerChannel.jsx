import { Link, useViewTransitionState } from "react-router-dom";
import { playCue } from "../sound";

const BannerChannel = ({ channel, onSelect }) => {
    const { id, href, title, badge, image, external } = channel;
    const transitioning = useViewTransitionState(external ? "/" : href);
    const linkProps = {
        "data-tile": id,
        "data-palette": id,
        className: "block relative transparent-border hover:border-[#00c4ff] rounded-xl transition-border",
        onPointerEnter: (event) => {
            if (event.pointerType === "mouse") playCue("focus", false);
        },
        onFocus: (event) => {
            if (event.currentTarget.matches(":focus-visible")) playCue("focus", false);
        },
        onClick: (event) => {
            if (event.defaultPrevented || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
            onSelect();
            playCue("open");
        },
    };

    return external ? (
        <a href={href} {...linkProps}>
            <TileFace id={id} image={image} badge={badge} />
            <span className="tile-title">{title}</span>
        </a>
    ) : (
        <Link to={href} viewTransition {...linkProps}>
            <TileFace id={id} image={image} badge={badge} transitioning={transitioning} />
            <span className="tile-title">{title}</span>
        </Link>
    );
};

function TileFace({ id, image, badge, transitioning }) {
    return (
        <span
            className="tile-face rounded-lg w-full overflow-hidden channel-height flex flex-col justify-center items-center"
            data-palette={id}
            style={transitioning ? { viewTransitionName: "channel-expand" } : undefined}
        >
            {image ? <img src={image.src} alt={image.alt} /> : <span className="tile-badge" aria-hidden="true">{badge}</span>}
        </span>
    );
}

export default BannerChannel;

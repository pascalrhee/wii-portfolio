import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

export default function App() {
    const menuSelections = useRef(new Map());
    const { pathname } = useLocation();
    useEffect(() => {
        if (pathname === "/" || pathname === "/main-menu") document.title = "Portfolio menu";
    }, [pathname]);

    return (
        <>
            <Outlet context={menuSelections} />
            <ScrollRestoration />
        </>
    );
}

import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

export default function App() {
    const lastChannel = useRef(null);
    const { pathname } = useLocation();
    useEffect(() => {
        if (pathname === "/" || pathname === "/main-menu") document.title = "Portfolio menu";
    }, [pathname]);

    return (
        <>
            <Outlet context={lastChannel} />
            <ScrollRestoration />
        </>
    );
}

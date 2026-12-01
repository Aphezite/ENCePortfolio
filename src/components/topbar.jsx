

import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import BubbleLink from "./bubble-a";

function TopBar() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);

        const scrollRef = document.querySelector("#scroll-container");
        scrollRef?.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
        <div className="blur-fade"/>
        <header className="fixed top-3 z-50 flex h-16">
            <nav className="fixed inset-x-0 flex justify-between px-5 navtab pointer-events-none">
                <BubbleLink to="/" text="Home" height="h-20" width="w-35" selected={pathname==="/"} />
            </nav>
            
            <nav className="fixed inset-0 top-3 flex justify-center gap-10 navtab pointer-events-none">
                <BubbleLink to="/tab1" text="Project 1" height="h-20" width="w-30" selected={pathname==="/tab1"} />
                <BubbleLink to="/tab2" text="Project 2" height="h-20" width="w-30" selected={pathname==="/tab2"} />
            </nav>
        </header>
        </>
    );
}

// <span >Bubbles</span>

export default TopBar; 
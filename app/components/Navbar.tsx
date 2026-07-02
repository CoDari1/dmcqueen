"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [collapsed, setCollapsed] = useState(false);
    const collapseThreshold = 100;

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setCollapsed(currentScrollY > collapseThreshold);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            id="Heading"
            className={`fixed top-0 w-full z-20 transition-all duration-300 ${
                collapsed
                    ? "h-12 md:h-16 bg-cream/80 backdrop-blur border-b border-paper-line"
                    : "h-16 md:h-20 bg-cream/90 backdrop-blur border-b border-paper-line"
            }`}
        >
            <div id="Navbar" className="flex items-center justify-between w-full h-full px-4 md:px-8">
                {/* Logo */}
                <div
                    id="Logo"
                    className="flex items-center justify-start gap-2 cursor-pointer transition-all duration-300"
                    onClick={() => (window.location.href = "/")}
                >
                    <span className="w-2 h-2 bg-pink rounded-full" />
                    <span className="text-2xl md:text-3xl font-bold text-black">
    darius.mcqueen
  </span>
                </div>

                {/* Links */}
                <div id="Menu" className="flex items-center justify-end h-full">
                    {["About", "Projects", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={`/${item}`}
                            className={`mx-3 text-base md:text-lg font-bold cursor-pointer p-1 rounded transition duration-300 ease-in-out text-gray-500`}
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
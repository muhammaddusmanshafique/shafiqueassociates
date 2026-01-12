import React, { useState, useEffect } from "react";
import Image from "next/image";
import anime from "animejs";

const SplashScreen = ({ finishLoading }: any) => {
    const [isMounted, setIsMounted] = useState(false);

    const animate = () => {
        const loader = anime.timeline({
            complete: () => finishLoading(),
        });

        loader.add({
            targets: "#logo",
            scale: [
                { value: 1 }, 
                { value: 1.5, duration: 1000 },
                { value: 1, duration: 1000 }, 
            ],
            easing: "easeInOutSine",
            loop: true,
            autoplay: true, 
        });

        loader.add({
            targets: "#text",
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 1000,
            easing: "easeInOutSine",
            autoplay: true, 
            offset: "-=500", 
        });
    };

    useEffect(() => {
        const timeout = setTimeout(() => setIsMounted(true), 20);
        animate();
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="flex flex-col h-screen items-center justify-center bg-white">
            <Image id="logo" src="/bglogo.png" alt="logo" width={150} height={150} />
            <p
                id="text"
                className=" text-customYellow mt-8 text-sm"
                style={{ opacity: 0, transform: "translateY(20px)" }}
            >
                M SHAFIQUE ASSOCIATES
                <br />
                <span className="text-xs text-gray-600">ARCHITECTURAL DESIGN</span>
            </p>
        </div>
    );
};

export default SplashScreen;

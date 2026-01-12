"use client";
import Image from "next/image";
import { AlignCenter } from "lucide-react";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

function Header() {
    const [navbar, setNavbar] = useState(false);
    const [scrollPosition, setScrollPosition] = useState(0);
    const [mounted, setMounted] = useState(false);

    const handleScroll = () => {
        setScrollPosition(window.scrollY);
    };

    useEffect(() => {
        setMounted(true);
        // Set initial scroll position after mount
        setScrollPosition(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Use false during SSR and initial render to prevent hydration mismatch
    const isScrolled = mounted && scrollPosition > 0;

    return (
        <div>
            <nav
                className={`w-full fixed top-0 left-0 right-0 z-50 
        ${isScrolled
                        ? "bg-gray-100 text-customYellow"
                        : "lg:text-white    border-gray-500"
                    } `}
            >
                <div className="justify-between mx-auto lg:max-w-7xl lg:items-center lg:flex lg:px-20 lg:py-3">
                    <div className=" lg:flex justify-between items-center">
                        <div
                            className={`flex items-center justify-between lg:block ${navbar
                                ? "bg-gray-100 lg:bg-transparent lg:text-white text-customYellow"
                                : " text-white"
                                } `}
                        >
                            <div>
                                <Link
                                    className={`flex  ${isScrolled
                                        ? "justify-center items-center pb-2"
                                        : "lg:flex-col flex-row items-center pt-6"
                                        } `}
                                    href={"/"}
                                >
                                    <Image
                                        src="/bglogo.png"
                                        alt={"logo"}
                                        height={60}
                                        width={60}
                                        className="pl-3"
                                    />
                                    <div className="ml-2">
                                        <p className={`${isScrolled && "pt-4 text-customYellow"} lg:hover:bg-transparent lg:border-0`}>
                                            M SHAFIQUE ASSOCIATES
                                        </p>
                                        <p className={`text-xs ${isScrolled ? "text-gray-600" : "text-white"}`}>
                                            ARCHITECTURAL DESIGN
                                        </p>
                                    </div>
                                </Link>
                            </div>

                            <div className="lg:hidden">
                                <button
                                    className={`px-8 mt-4 `}
                                    onClick={() => setNavbar(!navbar)}
                                >
                                    {navbar ? (
                                        <AlignCenter />
                                    ) : (
                                        <AlignCenter color={isScrolled ? "black" : "white"} />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div>
                        <motion.div
                            className={`flex-1 justify-self-center lg:block lg:bg-transparent bg-gray-100  ${navbar
                                ? `p-12 px-4 lg:p-0 block  ${isScrolled
                                    ? "text-customYellow"
                                    : "lg:text-white text-customYellow"
                                } `
                                : "hidden"
                                }`}
                            initial={{ opacity: 1 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                        >
                            <ul className="h-screen lg:h-auto items-center justify-center lg:flex  stext-customYellow text-lg  ">

                                <li className="py-2 px-6 text-center  border-b-2 lg:border-b-0  ">

                                    <Link onClick={() => setNavbar(!navbar)} href={"/"}>

                                        Home

                                    </Link>

                                </li>


                                <li className="py-2 px-6 text-center  border-b-2 lg:border-b-0  ">

                                    <Link onClick={() => setNavbar(!navbar)} href={"/services"}>

                                        Services

                                    </Link>

                                </li>


                                <li className="py-2  lg:px-6 text-center border-b-2 lg:border-b-0 ">

                                    <Link onClick={() => setNavbar(!navbar)} href={"/projects"}>

                                        Project

                                    </Link>

                                </li>



                                <li className="py-2  lg:px-6 text-center border-b-2 lg:border-b-0 ">
                                    <Link onClick={() => setNavbar(!navbar)} href={"/team"}>
                                        Team
                                    </Link>
                                </li>


                                {/* <li className="py-2  lg:px-6 text-center border-b-2 lg:border-b-0 ">
                                    <Link onClick={() => setNavbar(!navbar)} href={"/blogs"}>
                                        Blogs
                                    </Link>
                                </li> */}


                                <li className="py-2  lg:px-6 text-center border-b-2 lg:border-b-0 ">

                                    <Link onClick={() => setNavbar(!navbar)} href={"/contact"}>

                                        Contact


                                    </Link>

                                </li>


                            </ul>


                        </motion.div>

                    </div>

                </div>

            </nav>


        </div>

        
    );
}

export default Header;

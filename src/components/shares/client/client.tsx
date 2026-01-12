"use client"
import React from "react";
import LogoCarousel from "./logoCarousel";
import { motion } from "framer-motion";

export default function Clients() {
    return (
        <>
            <div>

                <div className="px-8 pb-4 pt-8 text-center bg-gray-100">
                    <motion.div
                        initial={{ opacity: 0, translateY: "10vw" }}
                        whileInView={{ opacity: 1, translateY: 0 }}
                        transition={{ duration: 0.75 }}
                        className="text-xl">Our Clients</motion.div>
                    <motion.div

                        initial={{ opacity: 0, translateY: "10vw" }}
                        whileInView={{ opacity: 1, translateY: 0 }}
                        transition={{ duration: 0.75 }}
                        className="lg:text-5xl sm:text-5xl mt-4 mb-8 font-bold text-customYellow">
                        {`Trusted By World's Companies.`}
                    </motion.div>

                </div>
            </div>


            <div>

                <LogoCarousel
                    logos={[
                        "/logo7.png",
                        "/logo2.png",
                        "/logo4.png",
                        "/logo3.jpg",
                        "/logo6.png",
                        "/logo8.png",
                    ]}
                />

                
            </div>
        </>
    );
}

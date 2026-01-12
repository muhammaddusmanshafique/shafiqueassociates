"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import heroImage from "../../../public/g9.jpg";
import { getServiceCards } from "@/utils/mock/mock";
import { useInView } from "react-intersection-observer"; // Import the useInView hook

const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delayChildren: 0.5,
            staggerChildren: 0.3,
        },
    },
};

const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
    },
    whileHover: { scale: 1.1 },
    whileTap: { scale: 0.9 }
}

export default function ServiceCards() {
    const [data, setData] = useState([
        {
            bgColor: "",
            textColor: "",
            ServicDetails: "",
            serviceName: "",
            image: "",
        },
    ]);

    useEffect(() => {
        getData(); // Default category set to "Residential"
    }, []);

    const getData = async () => {
        try {
            const ServiceCardData = await getServiceCards();
            setData(ServiceCardData);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    // Use the useInView hook to trigger animations when elements are in view
    const [ref, inView] = useInView({
        triggerOnce: true, // Only trigger the animation once
        threshold: 0.2, // Adjust this threshold as needed
    });

    return (
        <>
            <div>
                <section className="h-full">
                    <div className="relative h-full overflow-hidden pt-14">
                        {/* Your hero image */}

                        <Image
                            alt="hero"
                            src={heroImage}
                            className="fixed inset-0 -z-10 h-full w-full object-cover"
                        />

                        {/* Hero image overlay */}
                        <div
                            aria-hidden="true"
                            className="fixed inset-0 -z-10 bg-black/70 bg-blend-multiply bg-blur-sm"
                        />

                        <div className="text-center">
                            <motion.h1
                                initial={{ opacity: 0, x: -100 }} // Start from the left (-20 means 20px to the left of its original position)
                                animate={{ opacity: 1, x: 0 }} // Move to its original position from the left
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="text-4xl font-bold px-8 py-10 tracking-tight text-white sm:text-7xl"
                            >
                                Services
                            </motion.h1>

                        </div>
                    </div>
                </section>
            </div>

            <div className="min-w-screen min-h-screen flex items-center justify-center ">
                <div className="w-full bg-gray-100 px-5 py-16 md:py-24 text-gray-800">
                    {/* <div className="text-xs sm:text-sm">OUR TEAM</div> */}
                    <div className="flex justify-center text-5xl px-4 justify-self animate-typewrite  mt-4 lg:mb-8 font-bold mb-3 text-customYellow">
                        See What We Love To Do
                    </div>
                    <motion.p
                        className="text-black lg:mx-72  text-justify mt-8"
                        initial={{ opacity: 0, translateY: "10vw" }}
                        transition={{ duration: 1.5 }}
                        animate={{ opacity: 1, translateY: 0, transition: { duration: 1.5, delay: 1 } }}
                    >
                        Building Dreams, Crafting Perfection - Discover Our Exceptional
                        Construction Services. From Concept to Completion, We Create Spaces
                        that Inspire. Experience Quality, Reliability, and Excellence in
                        Every Brick. Let Us Build Your Vision into Reality. Your Trusted
                        Partner in Construction.
                    </motion.p>

                    <div className="text-center mb-10">
                        <div className="inline-block w-1 h-1 rounded-full bg-customYellow  ml-1"></div>
                        <div className="inline-block w-3 h-1 rounded-full bg-customYellow  ml-1"></div>
                        <div className="inline-block w-40 h-1 rounded-full bg-customYellow "></div>
                        <div className="inline-block w-3 h-1 rounded-full bg-customYellow  ml-1"></div>
                        <div className="inline-block w-1 h-1 rounded-full bg-customYellow  ml-1"></div>
                    </div>

                    <div className="lg:flex space-y-6 gap-4 justify-center lg:px-8">
                        <section>
                            <motion.div
                                variants={container}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"} // Use inView to trigger animation
                                ref={ref} // Attach the ref to the container
                                className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8"
                            >
                                {data.map((ServiceData, index) => (
                                    <motion.div variants={item} key={index}
                                    >
                                        <div
                                            className={` transition-transform transform hover:scale-110 rounded-lg ${ServiceData.bgColor} p-8 ${ServiceData.textColor} hover:cursor-pointer `}
                                        >
                                            <div className="flex flex-col gap-4">
                                                <div className="bg-white w-fit rounded-full p-2">
                                                    <Image
                                                        src={ServiceData.image}
                                                        alt={"hero"}
                                                        width={30}
                                                        height={30}
                                                    />
                                                </div>
                                                <div>
                                                    <p className="mt-1 lg:text-lg text-sm font-medium ">
                                                        {ServiceData.serviceName}
                                                    </p>
                                                    <p className="line-clamp-6 h-[100px] sm:line-clamp-none mt-4 ">
                                                        {ServiceData.ServicDetails}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

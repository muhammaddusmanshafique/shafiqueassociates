"use client"
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Counter from "../experienceBanner/counter";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import { Element } from "react-scroll";
import { getExperienceData } from "@/utils/mock/mock";
import { useInView } from "react-intersection-observer";

const About = () => {
    const controls = useAnimation();
    const [data, setData] = useState({
        Area: 0,
        Residential: 0,
        Experience: 0,
    });

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    useEffect(() => {
        if (inView) {
            fetchData();
            controls.start("visible");
        }

    }, 
    [inView, controls]);

    const fetchData = async () => {
        const expData = await getExperienceData();
        setData(expData[0]);
    };

    const containerVariants = {
        hidden: { opacity: 0, x: -100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                delayChildren: 0.5,
                staggerChildren: 0.4,
            },
        },
    };

    const figureAnimationVariants = {
        hidden: { opacity: 0, y: -100 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1.5,
            },
        },
    };

    return (
        <div className="relative">

            <div ref={ref} className="flex flex-col sm:flex-row bg-gray-100 text-black pb-96 lg:pb-0">
                <motion.div

                    variants={containerVariants}
                    initial="hidden"
                    animate={controls}
                    transition={{ duration: 1.5 }}
                    className="lg:flex w-full sm:w-3/6 lg:px-20 px-10 lg:py-16 lg:order-1 order-2 space-y-4 h-96"
                >
                    <motion.div className="lg:relative h-80" variants={figureAnimationVariants}>

                        <Image
                            src="/p2.jpeg"
                            alt="about"
                            className="w-full h-full object-cover rounded-lg"
                            width={500}
                            height={1100}
                        />
                    </motion.div>


                    <motion.div
                        variants={figureAnimationVariants}
                        className="lg:relative h-80 lg:-bottom-[200px] lg:-left-[20px]"
                    >
                        <Image
                            src="/p1.jpg"
                            alt="about"
                            className="w-full h-full object-cover rounded-lg"
                            width={600}
                            height={1100}
                        />

                    </motion.div>

                    <div className="lg:absolute lg:left-[280px] mt-4 px-4 lg:py-2 lg:bottom-[232px] text-center bg-customYellow items-center justify-center text-white">
                        <div className="flex text-5xl justify-center sm:text-5xl md:text-5xl font-bold">

                            <Counter targetValue={data.Experience} duration={1000} />
                        </div>

                        <p className="text-xs sm:text-lg">
                            Experience 
                            
                            </p>

                    </div>

                </motion.div>

                <div className="w-full lg:mt-0 lg:order-2 order-1 sm:w-3/6 p-8">

                    <p className="text-xl mb-4"> About Us

                    </p>

                    <motion.p
                        initial={{ opacity: 0, translateY: "10vw" }}
                        whileInView={{ opacity: 1, translateY: 0 }}
                        transition={{ duration: 0.75 }}
                        className="text-4xl leading-10 font-bold mb-4">
                        Best Construction Services Provider Since 1998
                    </motion.p>

                    <motion.p
                        className="mb-8 leading-8"
                        initial={{ opacity: 0, translateY: "10vw" }}
                        transition={{ duration: 1.5 }}
                        animate={{
                            opacity: 1,
                            translateY: 0,
                            transition: { duration: 1.5, delay: 2 },
                        }}
                    >
                        M SHAFIQUE ASSOCIATES was founded as a premier architectural design firm of Pakistan.
                        Originally focusing on providing architecture and structure, designing services,
                        we have grown substantially into an engineering,designing, construction, and civil
                        contracting company.


                    </motion.p>

                    <div className="mb-8">

                        <p className="text-xl font-bold mb-2">Projects:</p>
                        <motion.ul
                            className="list-disc ml-6 space-y-4"
                            initial={{ opacity: 0, translateY: "10vw" }}
                            transition={{ duration: 1.5 }}
                            animate={{
                                opacity: 1,
                                translateY: 0,
                                transition: { duration: 1.5, delay: 2 },
                            }}
                        >
                            <li>Loaded with Professional and Honest Worker</li>

                            <li>Provide the Finest Construction Supplies</li>

                            <li>100% Satisfaction Construction Service</li>

                            <li>We are bonded and insured</li>
                        </motion.ul>

                    </div>

                    <Link
                        href={"/projects"}
                        className="bg-customYellow hover:border-customYellow text-white text-base py-2 px-8 hidden lg:inline-block transition-all duration-300 ease-in-out hover:scale-125 hover:animate-bounce"
                    >
                        MORE ABOUT US

                    </Link>

                </div>
            </div>
        </div>
    );
};

export default About;

"use client"
import React, { useEffect, useRef, useState } from "react";
import Counter from "./counter";
import { motion, useAnimation } from "framer-motion";
import { Element } from "react-scroll";
import { getExperienceData } from "@/utils/mock/mock";
import { useInView } from "react-intersection-observer";

const ExperienceBanner = () => {
    const counterBannerRef = useRef(null);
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
            getData();
            controls.start("visible");
        }
    }, [inView, controls]);

    const getData = async () => {
        const expdata = await getExperienceData();
        setData(expdata[0]);
    };

    const container = {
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

    const figureAnimation = {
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
        <>
            <Element name="component2">

                <div ref={ref} className="bg-gradient-to-r from-customYellow to-yellow-700 via-yellow mt-20 px-8 py-28  shadow-md text-white">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate={controls}
                        transition={{ duration: 1.5 }}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="text-center">
                                <motion.div
                                    variants={figureAnimation}
                                    className="flex  justify-center items-center text-6xl sm:text-6xl md:text-6xl font-bold"
                                >
                                    <Counter targetValue={data.Area} duration={500} /> K
                                </motion.div>
                                <p className="text-xs sm:text-sm">sft area executed</p>

                            </div>


                            <div className="text-center">
                                <motion.div
                                    variants={figureAnimation}
                                    className="flex  justify-center items-center text-6xl sm:text-6xl md:text-6xl font-bold"
                                >
                                    <Counter targetValue={data.Residential} duration={1000} />
                                </motion.div>
                                <p className="text-xs sm:text-sm">
                                    Residential premises completed in 2025
                                </p>
                            </div>


                            <div className="text-center">
                                <motion.div
                                    variants={figureAnimation}
                                    className="flex  justify-center items-center text-6xl sm:text-6xl md:text-6xl font-bold"
                                >
                                    <Counter targetValue={data.Experience} duration={1000} />
                                </motion.div>
                                <p className="text-xs sm:text-sm">

                                    Years experience in construction industries

                                </p>
                            </div>

                        </div>
                    </motion.div>

                </div>
            </Element>


        </>

    );


    
};

export default ExperienceBanner;

"use client"
import React, { useEffect } from "react";
import { Landmark, ArrowRightIcon, LeafyGreenIcon } from "lucide-react";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { text } from "stream/consumers";

const services = [

    {
        title: "Architectural Design",
        icon: <Landmark width={80} height={80} color="#BC9B22" />,
        description: "Transforming vision into reality with creative and functional architectural solutions",
        link: "/service1",
        bgColor: "bg-white",
        textColor: "text-black",
    },

    {
        title: "Construction",
        icon: <Image src={"/ser2.png"} width={80} height={80} alt={"service"} />,
        description: "Building excellence through expert craftmanship and on-time project delivery",
        link: "/service2",
        bgColor: "bg-customYellow",
        textColor: "text-white",
    },

    {
        title: "Consultancy",
        icon: <LeafyGreenIcon width={80} height={80} color="#BC9B22" />,
        description: "Empowering successful projects with strategic planning, cost-effective management, and risk mitigation expertise",
        link: "/service3",
        bgColor: "bg-white",
        textColor: "text-black",
    },

      {
        title: "New Classical House For Sale",
        icon: <Landmark width={80} height={80} color="White" />,
        description: "This New Classical home showcases refined architectural details, elegant proportions, and modern functionality, delivering a perfect harmony of tradition and luxury",
        link: "/service4",
        bgColor: "bg-customYellow",
        textColor:"text-white",
    },

    {
        title: "Interior Design",
        icon: <LeafyGreenIcon width={80} height={80} color="#BC9B22" />,
        description: "Beautifully designed New Classical interiors showcasing classic detailing, soft color palettes, and functional layouts that create a sophisticated and welcoming living space",
        link: "/service3",
        bgColor: "bg-white",
        textColor: "text-black",
    },

];


const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delayChildren: 0.1,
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
export default function Services() {
    const controls = useAnimation();

   
    const [ref, inView] = useInView({
        triggerOnce: true, 
        threshold: 0.2, 
    });

    return (
        <div className="bg-gray-100">
            <div
            >
                <div className="text-neutral-700 py-16 lg:mt-0">
                    <div className="mx-auto text-center md:max-w-xl lg:max-w-3xl">
                        <p className="mb-6 pb-2 md:mb-8 md:pb-0">OUR SERVICES</p>
                        <h3 className="mb-6 text-3xl font-bold text-customYellow">
                            What We Love To Do
                        </h3>
                    </div>

                    <motion.div
                        variants={container}
                        initial="visible"
                        animate={inView ? "visible" : "hidden"}
                        transition={{ duration: 1.5 }}
                        ref={ref}
                        className="grid lg:grid-cols-3 grid-cols-1 gap-6 justify-center px-8">
                        {services.map((service, index) => (
                            <motion.div
                                variants={item} key={index}
                            >
                                <div
                                    className={`block rounded-lg ${service.bgColor} ${service.textColor} shadow-lg dark:shadow-gray-200 h-full`}
                                >
                                    <div className="flex flex-col lg:px-24 px-16 py-12 justify-start items-start h-full">
                                        <div>{service.icon}</div>
                                        <h4 className="mt-6 text-2xl font-semibold">
                                            {service.title}
                                        </h4>
                                        <p className="mt-6">{service.description}</p>
                                        <Link href="/services">
                                            <p
                                                className={`flex gap-4 mt-12 transition-transform duration-300 hover:-translate-y-2 ${service.textColor ===
                                                    "text-white"
                                                    ? "hover:text-black"
                                                    : "hover:text-customYellow"
                                                    } `}
                                            >
                                                EXPLORE <ArrowRightIcon />
                                            </p>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                    <div className="flex justify-center items-center">
                        <Link href={"/services"}>
                            <div className="px-8 py-4 mt-20 shadow-md font-oswald bg-customYellow text-white  uppercase font-medium cursor-pointer hover:opacity-90">
                                MORE SERVICE
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

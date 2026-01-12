"use client";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getProjectData } from "@/utils/mock/mock";

const ProjectCard = ({ image, projectTitle, placeName, slug }: any) => {
    return (
        <div className="group relative cursor-pointer  overflow-hidden rounded-lg shadow-lg transition-shadow hover:shadow-xl">
            <div className="w-[100px] h-[200px] overflow-hidden">
                <Image
                    src={image}
                    alt=""
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 group-hover:scale-150"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black group-hover:from-black/70 group-hover:via-black/60 group-hover:to-black/70"></div>
            <div className="absolute inset-0 flex translate-y-[50%] flex-col items-center justify-center  text-center transition-all duration-500  group-hover:translate-y-0">
                <p className="font-dmserif text-3xl font-bold text-white">
                    {projectTitle}
                </p>
                <p className="mb-3 text-lg italic text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {placeName}
                </p>
                <button className="rounded-full bg-gradient-to-r from-customYellow to-yellow-700 via-yellow py-2 px-3.5 font-com text-sm capitalize text-white shadow shadow-black/60 hover:bg-neutral-800 hover:shadow-black/70 hover:scale-105">
                    <Link href={`/projects/${slug}`}>View</Link>
                </button>
            </div>
        </div>
    );
};

const Projects: React.FC<any> = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
        prevArrow: <ChevronLeft size={24} color="#BC9B22" />,
        nextArrow: <ChevronRight size={24} color="#BC9B22" />,
    };

    const [data, setData] = useState([
        {
            projectTitle: "",
            placeName: "",
            slug: "",
            image: "",
        },
    ]);

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        try {
            const projectData = await getProjectData();
            setData(projectData);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    return (
        <div className="bg-gray-100">
            <div className="text-neutral-700 py-16 lg:mt-0 ">
                <div className="mx-auto text-center md:max-w-xl lg:max-w-3xl">
                    <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="mb-6 lg:px-0 px-10 text-3xl font-bold text-customYellow">
                        Projects Completed
                    </motion.h3>
                </div>

                <div className="lg:px-28  relative px-12  py-8 bg-gray-100 ">
                    <Slider {...settings}>
                        {data.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Projects;

"use client";

import Testimonials from "../ui/testimonials";
import Image from "next/image";
import Contact from "../shares/contact/contact";
import { motion } from "framer-motion";
import { getTeamData } from "@/utils/mock/mock";
import { useEffect, useState } from "react";

interface TeamMember {
    memberName: string;
    position: string;
    memberImage: string;
}

export default function Team() {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<TeamMember[]>([]);

    useEffect(() => {
        getData(); // Default category set to "Residential"
    }, []);

    const getData = async () => {
        try {
            setIsLoading(true); // Set isLoading to true before fetching data
            const teamData = await getTeamData();
            console.log('teamData', teamData)
            setData(teamData);
            setIsLoading(false); // Set isLoading to false after data is fetched
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false); // Set isLoading to false even if there's an error
        }
    };

    return (
        <>
            {isLoading ? (
                // Show the loader while data is being fetched
                <div className="fixed inset-0 flex justify-center items-center z-50 bg-gray-100 bg-opacity-100">
                    <motion.div
                        className="border-t-4 border-customYellow border-solid rounded-full h-12 w-12"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    ></motion.div>
                </div>
            ) : (
                <div className="mt-14">
                    <div className="h-full">
                        <div className="relative  h-full overflow-hidden pt-10 lg:pb-0 pb-8">
                            <Image
                                alt="team"
                                src="/g7.jpg"
                                width={1920}
                                height={1080}
                                className="fixed inset-0 -z-10 h-full w-full object-cover"
                            />

                            <div
                                aria-hidden="true"
                                className="fixed inset-0 -z-10 bg-black/70 bg-blend-multiply"
                            />
                            <div className="mx-auto max-w-2xl  px-4  md:px-6  xl:px-8">
                                <div className="text-center">
                                    <motion.h1
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.4 }}
                                        className="text-4xl font-bold px-8 py-8 lg:py-0  lg:mb-12 lg:px-0 tracking-tight  text-white sm:text-7xl"
                                    >
                                        Team
                                    </motion.h1>
                                </div>
                            </div>
                        </div>
                        <div className="text-center  bg-gray-100 pb-4">
                            <motion.h1
                                initial={{ x: -1000 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                                className="text-6xl md:text-7xl font-bold pt-20 text-customYellow"
                            >

                                MEET OUR TEAM
                            </motion.h1>
                            <div className="text-center mb-10">
                                <span className="inline-block w-1 h-1 rounded-full bg-customYellow  ml-1"></span>
                                <span className="inline-block w-3 h-1 rounded-full bg-customYellow  ml-1"></span>
                                <span className="inline-block w-40 h-1 rounded-full bg-customYellow "></span>
                                <span className="inline-block w-3 h-1 rounded-full bg-customYellow  ml-1"></span>
                                <span className="inline-block w-1 h-1 rounded-full bg-customYellow  ml-1"></span>
                            </div>
                        </div>
                        <div className="  bg-gray-100 ">
                            {/* first banner  */}
                            <div
                                className=" 
          bg-gradient-to-r from-customYellow to-yellow-700 via-yellow -z-10 px-8 lg:pb-60 pb-96 pt-32  lg:pt-0  text-center shadow-md "
                            ></div>
                            {/* TEAM STRUCTURE  */}
                            <div className="grid lg:grid-cols-3 grid-cols-1     lg:px-32 gap-y-8 justify-center pt-8  lg:-mt-48 -mt-96">
                                <p className=" flex justify-center items-center -mt-40 text-white font-semibold text-2xl lg:hidden">
                                    OUR EXPERTS
                                </p>
                                {data && data.length > 0 ? (
                                    data.map((member, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col items-center justify-center text-customYellow "
                                        >
                                            {member.memberImage && (
                                                <Image
                                                    src={member.memberImage}
                                                    alt={member.memberName || "Team member"}
                                                    width={280}
                                                    height={200}
                                                    style={{ width: "280px", height: "300px" }}
                                                />
                                            )}
                                            <p className="mt-4 text-customYellow  font-bold text-2xl">
                                                {member.memberName}
                                            </p>
                                            <p className="mt-1">{member.position}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-span-3 text-center text-gray-500 py-8">
                                        No team members found.
                                    </div>
                                )}
                            </div>
                            {/* MORE BUTTON  */}
                        </div>
                    </div>
                    <Testimonials />
                    <Contact />
                </div>
            )}
        </>
    );
}

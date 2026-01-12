"use client"
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getTeamData } from "@/utils/mock/mock";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
interface TeamMember {
    memberImage: string;
    name: string;
    memberName: string;
    position: string;
}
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

const Team = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });
    const [teamData, setTeamData] = useState<TeamMember[]>([]);
    useEffect(() => {
        if (inView) {
            fetchTeamData();
            controls.start("visible");
        }
    }, [inView, controls]);

    const fetchTeamData = async () => {
        try {
            const data = await getTeamData();
            console.log('teamData', data);
            setTeamData(data);
        } catch (error) {
            console.error("Error fetching team data:", error);
        }
    };


    return (
        <div

            className="px-6 py-6 bg-gray-100"
        >
            <div className="bg-gradient-to-r from-customYellow to-yellow-700 via-yellow px-8 lg:pb-40 pb-96 lg:pt-28 pt-4 text-center shadow-md rounded-lg text-white">
                <div className="text-xs sm:text-sm">OUR TEAM</div>
                <motion.div
                    initial={{ opacity: 0, translateY: "10vw" }}
                    whileInView={{ opacity: 1, translateY: 0 }}
                    transition={{ duration: 0.75 }}
                    className="lg:text-5xl text-3xl mt-4  font-bold">
                    Our Expert Team
                </motion.div>
            </div>
            <motion.div
                variants={container}
                initial="hidden"
                animate={inView ? "visible" : "hidden"} 
                ref={ref}
                className="grid lg:grid-cols-3 grid-cols-1 lg:pt-60 pt-16 -mt-96 lg:px-32 gap-y-8 justify-center">
                {teamData.map((member, index) => (
                    <motion.div variants={item} key={index}
                        className="flex flex-col items-center justify-center text-customYellow"
                    >
                        <Image
                            src={member.memberImage}
                            alt={member.name}
                            width={280}
                            height={200}
                            style={{ width: "280px", height: "300px" }}
                            className="animate-move"
                        />
                        <p className="mt-4 text-customYellow font-bold text-2xl">
                            {member.memberName}
                        </p>
                        <p className="mt-1">{member.position}</p>
                    </motion.div>
                ))}
            </motion.div>
            <div className="flex justify-center items-center mb-4 -mt-12">
                <Link href="/team">
                    <div className="px-8 py-4 mt-20 shadow-md font-oswald bg-gradient-to-r from-customYellow to-yellow-700 via-yellow text-white uppercase font-medium cursor-pointer hover:opacity-90">
                        MORE TEAM
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Team;

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { getProjectData } from "@/utils/mock/mock";
import { ArrowRight } from "lucide-react";

const ProjectCard = ({ image, projectTitle, placeName, slug }: any) => {
    return (
        <Link href={`/projects/${slug}`}>
            <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl bg-white"
            >
                {/* Image Container */}
                <div className="relative h-64 md:h-80 overflow-hidden">
                    <Image
                        src={image}
                        alt={projectTitle || "Project"}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-customYellow/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        View Details
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-customYellow transition-colors duration-300">
                        {projectTitle}
                    </h3>
                    <p className="text-gray-600 mb-4 flex items-center gap-2">
                        <span className="w-1 h-1 bg-customYellow rounded-full"></span>
                        {placeName}
                    </p>
                    <div className="flex items-center text-customYellow font-semibold group-hover:gap-2 transition-all duration-300">
                        <span>View Project</span>
                        <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default function ProjectsItems() {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState([
        {
            projectTitle: "",
            placeName: "",
            slug: "",
            image: "",
            // titleTeam: "",
            // TeamMembers: [{ memberName: "", position: "", memberImage: "" }],
        },
    ]);

    useEffect(() => {
        getData(); 
    }, []);

    const getData = async () => {
        try {
            setIsLoading(true); 
            const blogsData = await getProjectData();
            setData(blogsData);
            setIsLoading(false); 
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false); 
        }
    };
    return (
        <>
            {isLoading ? (
                <div className="min-h-screen flex justify-center items-center bg-gray-50">
                    <div className="text-center">
                        <motion.div
                            className="inline-block border-4 border-customYellow border-t-transparent rounded-full h-16 w-16 mb-4"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <p className="text-gray-600 text-lg font-medium">Loading Projects...</p>
                    </div>
                </div>
            ) : (
                <div className="bg-gradient-to-b from-gray-50 to-white py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {data.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-gray-500 text-xl">No projects available at the moment.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {data.map((project, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 50 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.1 }}
                                    >
                                        <ProjectCard {...project} />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

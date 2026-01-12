"use client"
import React from "react";
import Image from "next/image";
import heroImage from "../../../public/g7.jpg";
import Contact from "../shares/contact/contact";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Award, Users } from "lucide-react";
import ProjectsItems from "../ui/projectItems";

export const Projects = () => {
    return (
        <>
            {/* Hero Section */}
            <div className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <Image
                    alt="Projects Hero"
                    src={heroImage}
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />
                
                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mb-6"
                    >
                        <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="inline-block px-4 py-2 mb-4 text-sm font-semibold text-customYellow bg-customYellow/10 rounded-full border border-customYellow/30"
                        >
                            OUR PORTFOLIO
                        </motion.span>
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
                    >
                        Our <span className="text-customYellow">Projects</span>
                    </motion.h1>
                    
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed"
                    >
                        Showcasing Excellence in Construction & Design
                    </motion.p>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
                    >
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-3 bg-white/70 rounded-full mt-2"
                        />
                    </motion.div>
                </motion.div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-b from-gray-900 to-gray-800 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid  md:grid-cols-3 gap-8">
                        {[
                            { icon: Building2, number: "500+", label: "Projects Completed" },
                            { icon: Award, number: "20+", label: "Years Experience" },
                            { icon: Users, number: "200+", label: "Happy Clients" },
                            //{ icon: Building2, number: "50+", label: "Awards Won" },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-customYellow/20 text-customYellow">
                                    <stat.icon size={32} />
                                </div>
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-gray-400 text-sm md:text-base">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Description Section */}
            <div className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-block px-4 py-2 mb-4 text-sm font-semibold text-customYellow bg-customYellow/10 rounded-full border border-customYellow/30"
                        >
                            OUR WORK
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                            See Our <span className="text-customYellow">Projects</span> We Have Done
                        </h2>
                        <div className="w-24 h-1 bg-customYellow mx-auto mb-8"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="prose prose-lg max-w-none text-center"
                    >
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                            Our company has earned appreciation for the capacity to undertake
                            large-scale, different, and intricate construction projects. We invite
                            you to evaluate these examples of our work.
                        </p>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            We think you'll see that our experience is what you require for your next project. 
                            Through providing a diversified level of construction services including
                            construction management, design-build, preconstruction and general
                            construction, we serve a variety of commercial and institutional
                            clients. Each project is distinguishable, every facility different,
                            and each client unique.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Projects Grid */}
            <ProjectsItems />

            {/* Contact Section */}
            <Contact />
        </>
    );
};

"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import heroImage from "../../../../public/g7.jpg";

const Contact = () => {
    return (
        <section className="relative h-full min-h-[600px] flex items-center justify-center overflow-hidden pt-24 md:pt-28">
            {/* Background Image */}
            <Image
                alt="Contact Background"
                src={heroImage}
                fill
                className="object-cover"
                priority={false}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />

            {/* Content */}
            <div className="relative z-[1] mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 mt-8">
                <div className="text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-6"
                    >
                        <span className="inline-block px-4 py-2 text-sm font-semibold text-customYellow bg-customYellow/10 rounded-full border border-customYellow/30">
                            THANK YOU
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6"
                    >
                        GET IN <span className="text-customYellow">TOUCH</span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl leading-8 text-gray-200 max-w-3xl mx-auto mb-10"
                    >
                        M SHAFIQUE ASSOCIATES was founded as an architectural design firm.
                        Originally focusing on providing architecture and structure
                        designing services, we have grown substantially into an
                        architectural design, engineering, construction and civil contracting company.
                    </motion.p>

                    {/* Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto"
                    >
                        {/* Email */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 rounded-full bg-customYellow/20 flex items-center justify-center mb-4">
                                    <Mail className="text-customYellow" size={24} />
                                </div>
                                <h3 className="text-white font-semibold mb-2">Email</h3>
                                <a 
                                    href="mailto:shafiqueassociates@gmail.com" 
                                    className="text-gray-300 hover:text-customYellow transition-colors text-sm"
                                >
                                    shafiqueassociates@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 rounded-full bg-customYellow/20 flex items-center justify-center mb-4">
                                    <Phone className="text-customYellow" size={24} />
                                </div>
                                <h3 className="text-white font-semibold mb-2">Phone</h3>
                                <a 
                                    href="tel:03214470142" 
                                    className="text-gray-300 hover:text-customYellow transition-colors text-sm"
                                >
                                    0321 4470142
                                </a>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 rounded-full bg-customYellow/20 flex items-center justify-center mb-4">
                                    <MapPin className="text-customYellow" size={24} />
                                </div>
                                <h3 className="text-white font-semibold mb-2">Address</h3>
                                <p className="text-gray-300 text-sm">
                                    293-C.C.A 2 Phase 6<br />Lahore, Pakistan
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="flex items-center justify-center"
                    >
                        <Link
                            href="/contact"
                            className="group inline-flex items-center gap-3 rounded-lg bg-customYellow hover:bg-customYellow/90 text-white font-semibold px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        >
                            Contact Us
                            <ArrowRight 
                                size={20} 
                                className="group-hover:translate-x-1 transition-transform duration-300" 
                            />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

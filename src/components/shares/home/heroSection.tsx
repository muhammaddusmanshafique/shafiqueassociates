"use client"
import React from "react";
import Image from "next/image";
import heroImage from "../../../../public/g2.jpg";
import Link from "next/link";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import { scrollToComponent } from "./heroNavigation";
import { Element } from "react-scroll";
import { motion } from "framer-motion";
import ScrollToTop from "react-scroll-to-top";
import { Facebook, Instagram, InstagramIcon, LinkedinIcon, TwitterIcon, Youtube } from "lucide-react";
import { WhatsappShareButton } from "react-share";
import WhatsAppButton from "@/components/ui/whatsappButton";
const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delayChildren: 1,
            staggerChildren: 0.5,
        },
    },
};


const item = {
    hidden: { x: -50, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: {
            x: { type: "spring", stiffness: 100 },
            opacity: { duration: 0.3 },
        },
    },
};

const HeroSection = () => {

    return (
        <Element name="component1">

            <div className="h-[100vh] overflow-hidden lg:pt-8 pt-14">
                <motion.div

                    initial={{ scale: 1 }} 
                    animate={{ scale: 1 }} 
                    transition={{ duration: 1 }} 
                    className="fixed inset-0 -z-10 h-full w-full">

                    <Carousel
                        autoPlay={true}
                        infiniteLoop={true}
                        showThumbs={false}
                        showIndicators={false}
                        showStatus={false}
                        transitionTime={500} 
                    >


                        <Image

                            alt=""
                            src={"/h2.jpg"}
                            height={2000}
                            width={2000}
                            className="h-screen object-cover "
                        />


                        <Image
                            alt=""
                            src={"/h4.jpg"}
                            height={2000}
                            width={2000}
                            className="h-screen object-cover transition-transform transition-transform-cubic-bezier(0.4, 0, 0.2, 1)" />
                    </Carousel>


                </motion.div>


                <div aria-hidden="true" className="fixed inset-0 -z-10 bg-black/70  bg-blend-multiply bg-blur-sm" />

                <div className="flex h-full">

                    <motion.div
                        className="lg:block hidden pl-52 text-white bottom-0 mt-6 mb-8 w-1/6"
                        variants={container}
                        initial="hidden"
                        animate="visible"
                    >

                        <div className=" a ">

                            <ul className="flex flex-col justify-end items-end text-3xl pt-52 gap-4">

                                <motion.li

                                    variants={item} 
                                    key="facebook"
                                >
                                    <Link href="https://www.facebook.com/share/1FBvG9bFup/">

                                        <Facebook color="white" size={30}
                                            className="transition-transform transform hover:scale-150"
                                        />

                                    </Link>
                                </motion.li>


                                <motion.li
                                    variants={item} 
                                    key="Instagram"
                                >
                                    <Link href="https://www.facebook.com/share/1FBvG9bFup/">
                                        <InstagramIcon color="white" size={30}
                                            className="transition-transform transform hover:scale-150"
                                        />

                                    </Link>

                                </motion.li>


                                 <motion.li
                                    variants={item} 
                                    key="Youtube"
                                >
                                    <Link href=" https://www.youtube.com/@MShafiqAssociates">
                                        <Youtube color="white" size={30}
                                            className="transition-transform transform hover:scale-150"
                                        />

                                    </Link>

                                </motion.li>



                                {/* <motion.li
                                    variants={item} 
                                    key="facebook"
                                >
                                    <Link href="https://www.facebook.com/profile.php?id=100095122723691&mibextid=9R9pXO">
                                        <TwitterIcon color="white" size={30}
                                            className="transition-transform transform hover:scale-150"
                                        />
                                    </Link>
                                </motion.li> */}

                                


                                <motion.li
                                    variants={item} 
                                    key="LinkedIn"
                                >
                                    <Link href="https://www.linkedin.com/in/mian-usman-1b5162354/">
                                        <LinkedinIcon color="white" size={30}
                                            className="transition-transform transform hover:scale-150"
                                        />
                                    </Link>
                                </motion.li>

                                

                                {/* <motion.li
                                    initial={{ opacity: 0, translateY: "10vw" }}
                                    transition={{ duration: 1.5 }}
                                    animate={{ opacity: 1, translateY: 0, transition: { duration: 1.5, delay: 4 } }}
                                    className="hover:scale-150 transition-transform "
                                >
                                    <Link href="https://www.facebook.com/profile.php?id=100095122723691&mibextid=9R9pXO">
                                        <div className="border-l h-28 mr-4 border-white text-white"> </div>

                                    </Link>
                                </motion.li> */}


                            </ul>
                        </div>
                    </motion.div>


                    <div className="mx-auto lg:pr-56 px-0 lg:px-20 h-full brightness-100">




                        {/* <div className="mt-6 lg:mt-32 flex justify-center">
                            <div className="  rounded-full py-1 px-3 sm:text-sm text-xs leading-6 text-stone-400 ring-1 ring-white/10 hover:ring-white/20">
                                Announcing our next construction blog.
                                <span className="font-semibold text-white">
                                    <Link href={"/blogs"} >
                                        Read more <span aria-hidden="true">&rarr;</span> </Link>
                                </span>
                            </div>

                        </div> */}




                        <div className="text-center h-[65vh] lg:h-[70vh] pt-40 flex flex-col justify-center mb-3 space-y-6">


                            <p className="text-lg leading-8 text-stone-300">


                                Building Dreams, Shaping Realities

                            </p>


                            <p className="lg:text-4xl text-2xl font-bold px-8 tracking-tight text-white ">


                                Elevating Visions into Concrete Excellence

                            </p>


                            <motion.p

                                initial={{ opacity: 0, translateY: "10vw" }}

                                whileInView={{ opacity: 1, translateY: 0 }}

                                transition={{ duration: 0.75 }}

                                className="md:text-2xl lg:text-lg leading-6 text-sm text-stone-300 px-4 max-w-3xl mx-auto text-wrap">

                                M SHAFIQUE ASSOCIATES has been a trailblazer in the architectural design industry, transforming aspirations into tangible marvels. With an unwavering commitment to precision, innovation, and excellence, we have emerged as the premier provider of architectural and construction services. Our journey is a testament to our dedication to elevating every project, from blueprints to breathtaking structures.
                            
                            </motion.p>

                            <div className="flex items-center justify-center gap-x-6 pt-4">


                                <Link

                                    href="/contact"
                                    className="rounded-2xl bg-transparent border border-white px-3 py-2 text-sm font-semibold hover:bg-customYellow hover:scale-125 transition hover:border-customYellow text-white focus-visible:outline-customYellow"
                                >
                                    Contact
                                    
                                </Link>


                                {/* <Link
                                    href="/blogs"
                                    className="text-sm font-semibold leading-6 text-white"
                                >
                                    Learn more <span aria-hidden="true">→</span>
                                </Link> */}

                            </div>

                        </div>


                        <div className="w-full h-[20vh] flex lg:hidden justify-center bottom-0 justify-items-end">


                            <div
                                className="w-[35px] h-[64px] rounded-3xl border-4 border-white flex justify-center items-start cursor-pointer"
                                onClick={() => scrollToComponent("component2")}
                            >
                                <motion.div
                                    animate={{
                                        y: [0, 24, 0],
                                    }}


                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        repeatType: "loop",
                                    }}
                                    className="w-3 h-3 rounded-full bg-white"
                                />

                            </div>

                        </div>


                    </div>

                </div>




            </div>


        </Element >
    );
};

export default HeroSection;
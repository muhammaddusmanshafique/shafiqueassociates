"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Modal from "react-modal";
import { ChevronLeft, ChevronRight, MapPin, XCircle } from "lucide-react";
import { getSpecificProjectData } from "@/utils/mock/mock";
import Contact from "@/components/shares/contact/contact";

export default function Page({ params }: { params: { slug: string } }) {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const GalleryBannerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (
                GalleryBannerRef.current &&
                isElementInViewport(GalleryBannerRef.current)
            ) {
                setIsVisible(true);
            }
        };

        const observer = new IntersectionObserver(handleScroll, {
            threshold: 0.5,
        });

        if (GalleryBannerRef.current) {
            observer.observe(GalleryBannerRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    const isElementInViewport = useCallback((el: any) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <=
            (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }, []);

    const openModal = (index: number) => {
        setSelectedImage(index);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    const nextImage = () => {
        setSelectedImage((prevIndex) =>
            prevIndex !== null && data?.image && data.image.length > 0
                ? (prevIndex + 1) % data.image.length
                : null
        );
    };

    const prevImage = () => {
        setSelectedImage((prevIndex) =>
            prevIndex !== null && data?.image && data.image.length > 0
                ? prevIndex === 0
                    ? data.image.length - 1
                    : prevIndex - 1
                : null
        );
    };

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<{
        projectTitle: string;
        placeName: string;
        slug: string;
        image: string[];
    } | null>(null);

    useEffect(() => {
        getData();
    }, [params.slug]);

    const getData = async () => {
        try {
            setIsLoading(true);
            // Decode the slug in case it's URL encoded (e.g., "Model%20Town" -> "Model Town")
            const decodedSlug = decodeURIComponent(params.slug);
            const blogsData = await getSpecificProjectData(decodedSlug);
            if (blogsData && blogsData.length > 0) {
                setData(blogsData[0]);
            } else {
                setData(null);
            }
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
            setData(null);
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="fixed inset-0 flex justify-center items-center z-50 bg-gray-100">
                <motion.div
                    className="border-t-4 border-customYellow border-solid rounded-full h-12 w-12"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                ></motion.div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p className="text-2xl text-gray-500">Project not found</p>
            </div>
        );
    }

    return (
        <>
            <div>
                <div className="h-full">
                    <div className="relative  h-full overflow-hidden pt-14 ">
                        <Image
                            alt=""
                            src="/g8.jpg"
                            width={1920}
                            height={1080}
                            className="fixed inset-0 -z-10 h-full w-full object-cover"
                        />

                        <div
                            aria-hidden="true"
                            className="fixed inset-0 -z-10 bg-black/70  bg-blend-multiply bg-blur-sm"
                        />

                        <div className="text-center">
                            <p
                                className="lg:text-4xl text-3xl font-bold px-8 lg:py-20 py-4 pb-8
             tracking-tight text-white sm:text-7xl"
                            >
                                {data?.projectTitle}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col lg:flex-row justify-between items-center bg-gray-100">
                <div className=" flex gap-2 lg:px-20  py-2 items-center px-4">
                    <MapPin size={30} color="#BC9B22" />
                    <p className=" font-bold text-customYellow lg:text-2xl px-10">
                        {data?.placeName}
                    </p>
                </div>
                <div className=" lg:px-32 lg:py-20 py-2 px-4">
                    {data.image && data.image.length > 0 && (
                        <Image
                            src={data.image[0]}
                            alt={data.projectTitle || "Project image"}
                            width={500}
                            height={500}
                            priority
                        />
                    )}
                </div>
            </div>
            <div className="">
                <p className="flex justify-center items-center text-5xl lg:mt-4 lg:mb-5 mx-4 text-white bg-transparent font-bold">
                    Gallery
                </p>
            </div>
            <motion.div
                ref={GalleryBannerRef}
                className={` lg:py-16 py-4 px-4 text-center bg-gray-100 ${isVisible && "animate-fade-in"}`}
            >
                <div className="grid grid-cols-1 md:grid-cols-4  gap-4">
                    {data.image && data.image.length > 1 ? (
                        data.image.slice(1).map((image, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: index === 0 ? 1 : 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`w-full h-full object-cover ${index === 5 && "lg:col-span-2 md:col-span-3"}`}
                                onClick={() => openModal(index + 1)}
                            >
                                <Image
                                    className="w-full h-full object-cover cursor-pointer"
                                    src={image}
                                    alt={`${data.projectTitle} - Image ${index + 2}`}
                                    width={400}
                                    height={400}
                                />
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-4 text-center text-gray-500 py-8">
                            No additional images available.
                        </div>
                    )}
                </div>
                <Modal
                    isOpen={selectedImage !== null}
                    onRequestClose={closeModal}
                    contentLabel="Image Viewer"
                    style={{
                        overlay: {
                            backgroundColor: "rgba(0, 0, 0, 0.8)",
                            zIndex: 9999,
                        },
                        content: {
                            position: "absolute",
                            maxWidth: "90%",
                            maxHeight: "90%",
                            margin: "auto",
                            backgroundColor: "transparent",
                            border: "none",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        },
                    }}
                >
                    {selectedImage !== null && (
                        <div className="w-full h-full">
                            <button
                                onClick={prevImage}
                                className="absolute top-1/2 left-4 ml-2 transform -translate-y-1/2   rounded-full bg-white text-black "
                            >
                                <ChevronLeft size={30} />
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute top-1/2 right-1 mr-6 transform -translate-y-1/2   rounded-full bg-white text-black "
                            >
                                <ChevronRight size={30} />
                            </button>
                            <button
                                onClick={closeModal}
                                className="absolute top-0 right-0 m-8 p-2  rounded-full bg-white text-black"
                            >
                                <XCircle />
                            </button>
                            {data.image && selectedImage !== null && data.image[selectedImage] && (
                                <motion.div
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0.8 }}
                                >
                                    <Image
                                        className="w-full h-[500px]  object-cover"
                                        src={data.image[selectedImage]}
                                        alt={`${data.projectTitle} - Image ${selectedImage + 1}`}
                                        height={1000}
                                        width={1000}
                                    />
                                </motion.div>
                            )}
                        </div>
                    )}
                </Modal>
            </motion.div>
            <Contact />
        </>
    );
}

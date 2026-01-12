import React, { useEffect, useState } from "react";
import Image from "next/image";
import { getTestimonialData } from "@/utils/mock/mock";


export default function Testimonials() {
    const [data, setData] = useState([]);

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        try {
            const testimonialData = await getTestimonialData();
            setData(testimonialData);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    return (
        <div className="min-w-screen min-h-screen flex items-center justify-center ">
            <div className="w-full bg-gray-100   px-5 py-16 md:py-24 text-gray-800">
                <div className="w-full max-w-6xl mx-auto">
                    <div className="text-center max-w-xl mx-auto">
                        <p className="text-6xl md:text-7xl font-bold mb-5 text-customYellow">
                            What people <br />
                            are saying.
                        </p>
                        <h3 className="text-xl mb-5 font-light">TESTIMONIAL</h3>
                        <div className="text-center mb-10">
                            <span className="inline-block w-1 h-1 rounded-full bg-customYellow  ml-1"></span>
                            <span className="inline-block w-3 h-1 rounded-full bg-customYellow  ml-1"></span>
                            <span className="inline-block w-40 h-1 rounded-full bg-customYellow "></span>
                            <span className="inline-block w-3 h-1 rounded-full bg-customYellow  ml-1"></span>
                            <span className="inline-block w-1 h-1 rounded-full bg-customYellow  ml-1"></span>
                        </div>
                    </div>
                    <div className="lg:flex space-y-6 gap-4 justify-center lg:px-8">
                        <section>
                            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
                                {data?.map((testimonial: any, index: any) => (
                                    <blockquote
                                        className={`rounded-lg ${testimonial.bgColor} p-8 ${testimonial.textColor}`}
                                        key={index}
                                    >
                                        <div className="flex items-center gap-4 ">
                                            <Image
                                                alt="Man"
                                                src={testimonial.image}
                                                width={100}
                                                height={100}
                                                className="h-16 w-16 rounded-full object-cover"
                                            />
                                            <div>
                                                <div className="flex justify-center gap-0.5 text-yellow-500">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-4 w-4"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-4 w-4"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-4 w-4"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-4 w-4"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                </div>

                                                <p className="mt-1 lg:text-lg text-sm font-medium ">
                                                    {testimonial.customerName}
                                                </p>
                                            </div>
                                        </div>

                                        <p className="line-clamp-6 sm:line-clamp-none mt-4 ">
                                            {testimonial.description}
                                        </p>
                                    </blockquote>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

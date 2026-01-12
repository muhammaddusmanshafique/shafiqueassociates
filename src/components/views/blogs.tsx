"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import heroImage from "../../../public/g7.jpg";
import Link from "next/link";
import { motion } from "framer-motion";
import Navigation from "../ui/navigation";
import { Metadata } from "next";
import { getBlogsByCategory } from "@/utils/mock/mock";

export const metadata: Metadata = {
    title: { default: "M SHAFIQUE ASSOCIATES", template: `% M SHAFIQUE ASSOCIATES` },
    
};
const Blogs = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [totalBlogs, setTotalBlogs] = useState(0);
    const [from, setFrom] = useState(0);
    const [category, setCategory] = useState("Residential");
    const [to, setTo] = useState(4);

    const [data, setData] = useState([
        {

            src: "",
            category: "",
            blogTitle: "",
            slug: "",
            author: "",
            authorName: "",
            date: "",
            image: "",
            blogWriter: [{ name: "", date: "", image: "" }],
            publishedAt: null,

        },

    ]);

    useEffect(() => {

        setFrom(0);
        setTo(4);
        getData("Residential", 0, 4);

    },
    
    []);

    const getData = async (category: any, from: number, to: number) => {

        try {

            setIsLoading(true);
            const blogsData = await getBlogsByCategory(category, from, to);
            setData(blogsData.data);
            setTotalBlogs(blogsData.totalBlogs);
            setIsLoading(false);

        } catch (error) {

            console.error("Error fetching data:", error);

            setIsLoading(false);

        }

    };

    const handleResidentialClick = async () => {

        setFrom(0);
        setTo(4);
        setCategory("Residential");
        await getData("Residential", 0, 4);
        
    };

    const handleCommercialClick = async () => {
        setFrom(0);
        setTo(4);
        setCategory("commercial");
        await getData("commercial", 0, 4);
    };

    return (
        <div className="h-full content-end overflow-x-hidden">
            <div className="relative  h-full overflow-hidden pb-6 pt-10">
                <Image
                    alt="hero"
                    src={heroImage}
                    className="fixed inset-0 -z-10 h-full w-full object-cover"
                />

                <div
                    aria-hidden="true"
                    className="fixed inset-0 -z-10 bg-black/70 bg-blend-multiply"
                />

                <div className="mx-auto max-w-2xl md:px-6 pt-12 xl:px-8">
                    <div className="text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}

                            className="text-4xl font-bold px-8 tracking-tight text-white sm:text-7xl"
                        >
                            Blogs
                        </motion.h1>
                    </div>
                </div>
            </div>

            {isLoading ? (

                <div className="fixed inset-0 flex justify-center items-center z-50 bg-gray-100 bg-opacity-100">
                    <motion.div
                        className="border-t-4 border-customYellow border-solid rounded-full h-12 w-12"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    ></motion.div>
                </div>
            ) : (
                <div className="mt-10 bg-gray-100     pt-2 ">
                    <div className=" grid lg:grid-cols-3 gap-2 ">
                        {(data || []).length > 0 && (
                            <motion.div
                                initial={{ x: -1000 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
                                className="relative h-full overflow-hidden bg-center bg-cover lg:col-span-2 mx-6 lg:mx-0 "
                                style={{
                                    backgroundImage: `url(${data[0]?.image})`,
                                }}
                            >
                                <div
                                    aria-hidden="true"
                                    className=" inset-0 absolute  bg-black opacity-70"
                                />
                                <Link href={`/blogs/${data?.[0].slug}`}>
                                    <div className="pt-20 pb-4   content-end  px-8 brightness-100 z-20">
                                        <div className="">
                                            <span className="px-4 py-1 bg-black text-gray-200 inline-flex mb-2">
                                                {data?.[0]?.category}
                                            </span>
                                            <h2 className="text-3xl font-semibold text-gray-100 leading-tight">
                                                {data?.[0]?.blogTitle}
                                            </h2>
                                        </div>
                                        <div className="flex mt-3">
                                            <Image
                                                src={data?.[0]?.blogWriter?.[0]?.image}
                                                alt="blog"
                                                width={10}
                                                height={10}
                                                className="h-10 w-10 rounded-full mr-2 object-cover"
                                            />
                                            <div>
                                                <p className="font-semibold text-gray-200 text-sm">
                                                    {" "}
                                                    {data?.[0]?.blogWriter?.[0]?.name}
                                                </p>
                                                <p className="font-semibold text-gray-400 text-xs">
                                                    {" "}
                                                    {data?.[0]?.blogWriter?.[0]?.date}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        )}
                        {(data || []).length > 1 && (
                            <div
                                className="relative h-full overflow-hidden mx-6 lg:mx-0 bg-center bg-cover lg:col-span-1"
                                style={{
                                    backgroundImage: `url(${data?.[1]?.image})`,
                                }}
                            >
                                <div
                                    aria-hidden="true"
                                    className=" inset-0 absolute  bg-black opacity-70"
                                />
                                <Link href={`/blogs/${data?.[1].slug}`}>
                                    <div className="pt-20 pb-4   content-end  px-8 brightness-100 z-20">
                                        <div className="">
                                            <span className="px-4 py-1 bg-black text-gray-200 inline-flex mb-2">
                                                {data?.[1]?.category}
                                            </span>
                                            <h2 className="text-3xl font-semibold text-gray-100 leading-tight">
                                                {data?.[1]?.blogTitle}
                                            </h2>
                                        </div>
                                        <div className="flex mt-3">
                                            <Image
                                                alt="blog"
                                                src={data?.[1]?.blogWriter?.[0]?.image}
                                                width={1000}
                                                height={1000}
                                                className="h-10 w-10 rounded-full mr-2 object-cover"
                                            />
                                            <div>
                                                <p className="font-semibold text-gray-200 text-sm">
                                                    {" "}
                                                    {data?.[1]?.blogWriter?.[0]?.name}
                                                </p>
                                                <p className="font-semibold text-gray-400 text-xs">
                                                    {" "}
                                                    {data?.[1]?.blogWriter?.[0]?.date}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="block lg:flex lg:space-x-2 px-2 lg:p-0 mt-10">

                        <div className="w-full lg:w-2/3 justify-center items-center flex flex-col lg:mb-10">
                            {(data || []).slice(2).map((data: any) => (
                                <div key={data._id}>
                                    <Link
                                        className="block rounded w-full lg:flex mb-10"
                                        href={`/blogs/${data.slug}`}
                                    >
                                        <div
                                            className="h-48 lg:w-1/3 flex-none bg-cover text-center overflow-hidden "
                                            style={{
                                                backgroundImage: `url(${data.image})`,
                                            }}
                                            title="deit is very important"
                                        ></div>
                                        <div className="bg-white rounded px-4 lg:w-[800px] w-[400px] flex flex-col justify-between leading-normal">
                                            <div>
                                                <div className="mt-3 md:mt-0 text-gray-700 font-bold text-2xl mb-2">
                                                    {data.blogTitle}.
                                                </div>
                                                <p className="text-gray-700 text-base line-clamp-2">
                                                    {data.description}
                                                </p>
                                            </div>
                                            <div className="flex mt-3">
                                                <Image
                                                    src={data?.blogWriter[0].image}
                                                    alt="data"
                                                    width={1000}
                                                    height={1000}
                                                    className="h-10 w-10 rounded-full mr-2 object-cover"
                                                />
                                                <div className="mb-4">
                                                    <p className="font-semibold text-gray-700 text-sm capitalize">
                                                        {data?.blogWriter[0].name}
                                                    </p>
                                                    <p className="text-gray-600 text-xs">
                                                        {data?.blogWriter[0].date}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <div className="w-full lg:w-1/3 px-3">
    
                            <div>
                                <h5 className="font-bold text-lg uppercase text-gray-700 px-1 mb-2">
                                    Popular Topics
                                </h5>
                                <ul>
                                    <li
                                        className="px-1 py-4 border-b border-t border-white hover:border-gray-200 transition duration-300 cursor-pointer"
                                        onClick={handleResidentialClick}
                                    >
                                        <span className="inline-block h-4 w-4 bg-green-300 mr-3"></span>
                                        Residential
                                        <span className="text-gray-500 ml-auto"> articles</span>
                                    </li>
                                    <li
                                        className="px-1 py-4 border-b border-t border-white hover:border-gray-200 transition duration-300 cursor-pointer"
                                        onClick={handleCommercialClick}
                                    >
                                        <span className="inline-block h-4 w-4 bg-green-300 mr-3"></span>
                                        Commercial
                                        <span className="text-gray-500 ml-auto"> articles</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="border border-dotted"></div>


                            <div className="p-1 mt-4">
                                <h5 className="font-bold text-lg uppercase text-gray-700 mb-2">
                                    Subscribe
                                </h5>
                                <p className="text-gray-600">
                                    Subscribe to our newsletter. We deliver the best
                                    health-related articles to your inbox
                                </p>
                                <input
                                    placeholder="your email address"
                                    className="text-white-700 bg-gray-100 rounded-t hover:outline-none p-2 w-full mt-4 border"
                                />
                                <button className="px-4 py-2 bg-customYellow text-white rounded-b w-full capitalize tracking-wide">
                                    Subscribe
                                </button>
                            </div>

                            {/* divider */}
                            <div className="border border-dotted"></div>
                        </div>
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center pb-5">
                        <Navigation
                            setIsLoading={setIsLoading}
                            setData={setData}
                            setFrom={setFrom}
                            setTo={setTo}
                            from={from}
                            to={to}
                            totalBlogs={totalBlogs}
                            category={category}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Blogs;

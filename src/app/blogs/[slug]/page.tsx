"use client";
import Image from "next/image";
import heroImage from "../../../../public/g8.jpg";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Suspense } from 'react';
import {
    FacebookShareButton,
    TwitterShareButton,
    LinkedinShareButton,
    EmailShareButton,
} from "react-share";
import {
    Facebook,
    Linkedin,
    Twitter,
    Mail,
    ArrowUpRightFromCircle,
} from "lucide-react";
import { getSpecificBlog } from "@/utils/mock/mock";
import Skeleton from "@/components/ui/skeleton";



const BlogCard = ({ params }: { params: { slug: string } }) => {
    const handleShare = async () => {
        try {
            const shareData = {
                title: "Blog Title", // Replace with your blog title
                text: "Check out this amazing blog!", // Replace with the text you want to share
                url: `http://consturction.vercel.app/blogs/${params.slug}`, // Replace with the URL of your blog post
            };

            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                if (
                    navigator.canShare &&
                    navigator.canShare({ title: shareData.title, url: shareData.url })
                ) {
                    
                    const whatsappShareData = {
                        title: shareData.title,
                        url: shareData.url,
                    };
                    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(
                        whatsappShareData.title + " " + whatsappShareData.url
                    )}`;
                    window.open(whatsappUrl, "_blank");

                    
                    const emailShareData = {
                        subject: shareData.title,
                        body: shareData.url,
                    };
                    const mailToUrl = `mailto:?subject=${encodeURIComponent(
                        emailShareData.subject
                    )}&body=${encodeURIComponent(emailShareData.body)}`;
                    window.location.href = mailToUrl;
                } else {
                    console.log("Sharing not supported on this device");
                }
            }
        } catch (error) {
            console.error("Error sharing:", error);
        }
    };

    const [data, setData] = useState([
        {
            src: "",
            category: "",
            blogTitle: "",
            blogHeading: "",
            author: "",
            description: "",
            authorName: "",
            date: "",
            image: "",
            blogWriter: [{ name: "", date: "", image: "" }],
        },
    ]);

    useEffect(() => {
        async function getData() {
            const blogsData: any = await getSpecificBlog(params.slug);
            setData(blogsData);
        }
        getData();
    }, [params.slug]);

    const blogURL = `http://localhost:3000//blogs/${params.slug}`;
    return (
        <div>
            <div className="relative h-full overflow-hidden pb-20 pt-10 ">
                <Image
                    alt="hero"
                    width={2000}
                    height={2000}
                    src={`${data[0]?.image}`}
                    className="fixed inset-0 -z-10 h-full w-full object-cover"
                />
                <div
                    aria-hidden="true"
                    className="fixed inset-0 -z-10 bg-black/70 bg-blend-multiply"
                />
                {/* <div className="mx-auto max-w-2xl  md:px-6  lg:pt-6 xl:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold px-2 pt-8 tracking-tight text-white sm:text-7xl">
                            Blog Description
                        </h1>
                    </div>
                </div> */}
            </div>
            <Suspense fallback={<Skeleton />}>
                <div className=" lg:px-72 gap-2  bg-gray-100  pt-4">
                    {data[0]?.image &&
                        <div

                            className="relative  overflow-hidden bg-center bg-cover lg:col-span-2 "
                            style={{
                                backgroundImage: `url(${data[0]?.image})`,
                            }}
                        >
                            <div
                                aria-hidden="true"
                                className=" inset-0 absolute  bg-black opacity-70"
                            />
                            <div className="pt-20 pb-4 content-end px-8 brightness-100 z-20">
                                <div>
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
                                        alt={data?.[0]?.blogTitle}
                                        width={100}
                                        height={10}
                                        className="h-10 w-10 rounded-full mr-2 object-cover"
                                    />
                                    <div>
                                        <p className="font-semibold text-gray-200 text-sm">
                                            {data?.[0]?.blogWriter?.[0]?.name}
                                        </p>
                                        <p className="font-semibold text-gray-400 text-xs">
                                            {data?.[0]?.blogWriter?.[0]?.date}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    }
                </div>
            </Suspense>
           
            <div className="flex justify-center items-center bg-gray-100 p-4 space-x-4">
                <FacebookShareButton url={blogURL}>
                    <Facebook size={24} />
                </FacebookShareButton>
                <TwitterShareButton url={blogURL}>
                    <Twitter size={24} />
                </TwitterShareButton>
                <LinkedinShareButton url={blogURL}>
                    <Linkedin size={24} />
                </LinkedinShareButton>
                <EmailShareButton url={blogURL}>
                    <Mail size={24} />
                </EmailShareButton>
                <button onClick={handleShare}>
                    <ArrowUpRightFromCircle />
                </button>
            </div>
            <div className="bg-gray-100">
                <main className=" bg-gray-100">
                    <div className=" lg:px-0 pt-12 text-gray-700 max-w-screen-md mx-auto text-lg leading-relaxed">
                        <h2 className="text-2xl text-gray-800 font-semibold mb-4 mt-4">
                            {data?.[0]?.blogHeading}
                        </h2>
                        <p>{data?.[0]?.description}</p>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default BlogCard;

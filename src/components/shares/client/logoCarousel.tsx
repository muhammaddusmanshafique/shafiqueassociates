"use client";
import React from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

interface LogoCarouselProps {
    logos: string[]; // You can replace 'string' with a type that represents your logo data.
}

const LogoCarousel: React.FC<LogoCarouselProps> = ({ logos }) => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
        prevArrow: <ChevronLeft size={24} color="#BC9B22" />,
        nextArrow: <ChevronRight size={24} color="#BC9B22" />,
    };

    return (
        <div className="lg:px-28 px-20  py-8 bg-gray-100 ">
            
            <Slider {...settings}>
                {logos.map((logo: any) => (
                    <div className="px-12 " key={""}>
                        <div className="flex w-full border border-customYellow justify-center">
                            <Image src={logo} alt={``} className="h-14" width={200} height={200} />
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default LogoCarousel;

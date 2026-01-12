"use client"
import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { getFaqData } from '@/utils/mock/mock';
const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            delayChildren: 1,
            staggerChildren: 0.4,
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

const FAQItem = ({ question, answer, isOpen, toggleItem }: any) => {
    return (
        <motion.div variants={item} className="mb-4">
            <motion.div
                variants={item}
                className={`flex justify-between items-center p-4 bg-white cursor-pointer ${isOpen ? 'rounded-t-lg' : ''}`}
                onClick={toggleItem}
            >
                <div className="text-lg font-medium">{question}</div>
                <div className="ml-2">
                    {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                </div>
            </motion.div>
            <motion.div
                className={`p-4 bg-white shadow-md ${isOpen ? 'block' : 'hidden'}`}
            >
                {answer}
            </motion.div>
        </motion.div>
    );
};

export default function FAQ() {

    const [data, setData] = useState([
        {
            question: "",
            answer: ""
        },
    ]);
    useEffect(() => {
        getData(); // Default category set to "Residential"
    }, []);

    const getData = async () => {
        try {
            const faqData = await getFaqData();
            console.log(faqData)
            setData(faqData);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    const [openItemIndex, setOpenItemIndex] = useState(-1);

    const toggleItem = (index: any) => {

        if (index === openItemIndex) {
           
            setOpenItemIndex(-1);
        } else {
          
            setOpenItemIndex(index);
        }
    };

   
    const [ref, inView] = useInView({
        triggerOnce: true, 
        threshold: 0.2,
    });

    return (
        <div className='bg-gray-100 text-customYellow'>
            <motion.div
                className=" pb-20"
                variants={container}
                initial="hidden"
                animate={inView ? "visible" : "hidden"} 
                ref={ref} 
            >
                <div className="max-w-3xl mx-auto">
                    <h2 className="flex lg:text-4xl text-2xlfont-semibold mb-20 justify-center items-center">
                        Frequently Asked Questions
                    </h2>
                    {data.map((item, index) => (
                        <FAQItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={index === openItemIndex}
                            toggleItem={() => toggleItem(index)}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
};



"use client"
import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const InViewMounter = ({ children }: any) => {
    const [inView, setInView] = useState(false);
    const { ref, inView: isVisible } = useInView({
        triggerOnce: true,
    });

    useEffect(() => {
        if (isVisible) {
            setInView(true);
        }
    }, [isVisible]);


    return (
        <motion.div
            ref={ref}
            initial={inView ? "hidden" : "visible"}
            animate={inView ? "visible" : "hidden"}
            variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: { opacity: 1, scale: 1 },
            }}
        >
            {children}
        </motion.div>
    );
};

export default InViewMounter;

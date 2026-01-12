"use client";
import React, { useState, useEffect } from "react";
interface CounterProps {
    targetValue: number;
    duration: number;
}


const useOnScreen = (ref: React.RefObject<HTMLElement>) => {

    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIntersecting(entry.isIntersecting);
        });

        const currentRef = ref.current;

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref]);

    return isIntersecting;
};

const Counter: React.FC<CounterProps> = ({ targetValue, duration }) => {

    const [counter, setCounter] = useState(0);
    const counterRef = React.useRef<HTMLDivElement>(null);
    const isVisible = useOnScreen(counterRef);

    useEffect(() => {

        if (isVisible) {
            const animateCounter = () => {
                const initialValue = counter;
                let startTime: number | null = null;

                const step = (timestamp: number) => {

                    if (!startTime) startTime = timestamp;
                    const progress = timestamp - startTime;
                    const increment = (targetValue - initialValue) / duration;
                    const value = initialValue + increment * progress;

                    setCounter(value);

                    if (progress < duration) {
                        requestAnimationFrame(step);
                    } else {
                        setCounter(targetValue);
                    }
                };

                requestAnimationFrame(step);
            };

            animateCounter();
        }
    }, [isVisible, counter, targetValue, duration]);

    return (
        <div ref={counterRef} className="text-6xl font-bold">

            {(counter || 0).toFixed(0)}{" "}
        </div>
    );
};

export default Counter;



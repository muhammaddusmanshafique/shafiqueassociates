// components/ScrollNavigation.js
import { scroller } from "react-scroll";

// Function to handle smooth scrolling to a specific component
export const scrollToComponent = (componentName: string) => {
    scroller.scrollTo(componentName, {
        duration: 800,
        delay: 0,
        smooth: "easeInOutQuart",
    });
};

"use client"
import React from 'react'
import ScrollToTop from 'react-scroll-to-top'

export default function ScrollButton() {
    return (
        <div>
            <ScrollToTop
                className="flex justify-center items-center rounded-full hover:bg-customYellow  shadow-none"
                width="15px"
                height="15px"
                smooth
                color="black"
            />
        </div>
    )
}

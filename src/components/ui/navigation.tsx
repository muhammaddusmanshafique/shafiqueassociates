import React from "react";
import { getBlogsByCategory } from "@/utils/mock/mock";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Navigation = (props: {
    setIsLoading: Function;
    setData: Function;
    setTo: Function;
    setFrom: Function;
    from: number;
    to: number;
    totalBlogs: number;
    category: string;
}) => {
    const {
        setFrom,
        setTo,
        setData,
        setIsLoading,
        from,
        totalBlogs,
        to,
        category,
    } = props;

    const getPreviousPage = async () => {
        setFrom(from - 4);
        setTo(to - 4);
        try {
            setIsLoading(true);
            const blogsData = await getBlogsByCategory(category, from - 4, to - 4);
            setData(blogsData.data);
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false);
        }
    };

    const handleGetNextPage = async () => {
        setFrom(from + 4);
        setTo(to + 4);
        try {
            setIsLoading(true);
            const blogsData = await getBlogsByCategory(category, from + 4, to + 4);
            setData(blogsData.data);
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
            setIsLoading(false);
        }
    };

    return (
        <nav aria-label="Page navigation example mb-10">
            <ul className="list-none flex gap-x-5 items-center">
                <li>
                    <button
                        onClick={getPreviousPage}
                        disabled={from - 4 < 0}
                        className={`${from - 4 < 0 ? "cursor-not-allowed" : "cursor-pointer"
                            } border border-customYellow rounded-r-0 hover:bg-customYellow hover:text-white relative block rounded-l-lg bg-transparent px-3 py-1.5 text-sm text-neutral-600 transition-all duration-300 dark:text-neutral-400`}
                    >
                        <ChevronLeft />
                    </button>
                </li>
                <li>
                    {totalBlogs ? from + 1 : from} - {to > totalBlogs ? totalBlogs : to} of {totalBlogs} blogs
                </li>
                <li>
                    <button
                        disabled={from + 4 >= totalBlogs}
                        onClick={handleGetNextPage}
                        className={`${from + 4 >= totalBlogs ? "cursor-not-allowed" : "cursor-pointer"
                            } border border-customYellow rounded-l-0 hover:bg-customYellow hover:text-white relative block rounded-r-lg bg-transparent px-3 py-1.5 text-sm text-neutral-600 transition-all duration-300 dark:text-white dark:hover:bg-neutral-700 dark:hover:text-white`}
                    >
                        <ChevronRight />
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Navigation;

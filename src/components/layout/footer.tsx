import React from "react";
import {
    Facebook,
    Instagram,
    PhoneCall,
    Twitter,
    Phone,
    Mail,
    LocateIcon,
    Youtube,
} from "lucide-react";
import Link from "next/link";

const Footer: React.FC = () => {

    const address = "293-C.C.A 2 Phase 6, Lahore, Pakistan";
    const email = "mshafiq9993@gmail.com";
    const phone = "+92-3214470142";

    const socialMediaLinks = [

        { name: "Facebook", url: "https://www.facebook.com/share/1FBvG9bFup/" },

        { name: "WhatsApp", url: "https://wa.me/message/HOXSMJCYONU5B1" },

        { name: "Instagram", url: "https://www.facebook.com/share/1FBvG9bFup/" },

         { name: "Youtube", url: "https://www.youtube.com/@MShafiqAssociates " },
    ];


    const quickLinks = [

        { name: "🏡Home", url: "/" },

        { name: "🛠️Services", url: "/services" },

        { name: "📁Projects", url: "/projects" },

        { name: "👥Team", url: "/team" },

        { name: "📝Blogs", url: "/blogs" },

        { name: "📞Contact", url: "/contact" },


    ];

    
    const services = [

        "🏗️Construction Management",

        "🏠Residential Construction",

        "🏢Commercial Construction",

        "🎨Interior Design",

        "🏡New Classical House for Sale",


    ];

    return (

        <footer className="bg-gradient-to-r from-customYellow to-yellow-700 via-yellow  text-white py-12">
           
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

                    <div>

                        <h3 className="text-3xl font-semibold mb-4">

                            Contact

                            </h3>

                        <ul className="space-y-2">

                            <li className=" flex items-center gap-4">

                                <Phone />

                                <a href="tel:+92 3214470142" >+92 3214470142</a>

                            </li>

                            <li className=" flex items-center gap-4">

                                <LocateIcon />

                                <a href="https://maps.app.goo.gl/Hs5vzpGCgAC1UfrV8 ">

                                 DHA Phase 6 293-C.C.A ,Lahore.

                                </a>
                            </li>

                        </ul>
                        
                    </div>



                    {/* <div> */}

                        {/* <h3 className="text-3xl font-semibold mb-4">Subscribe</h3>
                        <form className="flex flex-col space-y-4">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="py-2 px-4 bg-white text-black rounded-lg shadow-sm focus:outline-none  focus:border-gray-300"
                            />
                            <button
                                type="submit"
                                className="py-2 px-4 bg-transparent border border-white text-white rounded-lg hover:bg-customYellow transition duration-200"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div> */}

                    <div>

                        <h3 className="text-3xl font-semibold mb-4">

                            Follow Us

                        </h3>

                        <ul className="flex space-x-4">

                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Facebook")

                                            ?.url || "#"
                                    }

                                    target="_blank"

                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <Facebook />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "WhatsApp")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <PhoneCall />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Instagram")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <Instagram />
                                </a>
                            </li>



                             <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Youtube")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                
                                    <Youtube />

                                </a>

                            </li>



                            {/* <li>
                                <a
                                    href={
                                        socialMediaLinks.find((link) => link.name === "Twitter")
                                            ?.url || "#"
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-gray-300"
                                >
                                    <Twitter />
                                </a>
                            </li> */}



                        </ul>


                    </div>




                    <div>

                        <h3 className="text-3xl font-semibold mb-4"> 

                            Our Services

                        </h3>

                        <ul className="space-y-2">

                            {services.map((service, index) => (
                                <li key={index} className="text-white">

                                    {service}

                                </li>

                            ))}

                        </ul>

                    </div>



                    <div>
                        <h3 className="text-3xl font-semibold mb-4">

                             Quick Links

                        </h3>

                        <ul className="space-y-2">

                            {quickLinks.map((link) => (
                                <li key={link.name}>

                                    <Link href={link.url} className="text-white hover:text-gray-300">

                                        {link.name}

                                    </Link>

                                </li>
                            ))}

                        </ul>


                    </div>



                </div>




            <div className="text-center mt-8 py-4 border-t border-gray-200">

                <p>

                    &copy; {new Date().getFullYear()} M SHAFIQUE ASSOCIATES - Architectural Design. All
                    rights reserved.

                </p>

            </div>



        </footer>



    );
};

export default Footer;

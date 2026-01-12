import "../styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import SEO from "@bradgarropy/next-seo";
import { Inter } from "next/font/google";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import LoadingClient from "@/components/ui/loadingClient";
import ToastProvider from "@/components/ui/Toaster";
import { Metadata } from "next";
import ScrollButton from "@/components/ui/scrollButton";
import WhatsAppButton from "@/components/ui/whatsappButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
   { default: "M SHAFIQUE ASSOCIATES - Architectural Design", template: `% M SHAFIQUE ASSOCIATES` },

  description:

    "M SHAFIQUE ASSOCIATES is a premier architectural design firm offering innovative design, reliable consultancy, artful craftsmanship, and client-centric approaches for all your construction needs."

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/bglogo.png" />
        <title>
          {"M SHAFIQUE ASSOCIATES"}
          </title>

      </head>
      
      <body className={`${inter.className} bg-gray-100 text-black`}>
        <>
          <SEO
            title={"M SHAFIQUE ASSOCIATES"}
            description={"M SHAFIQUE ASSOCIATES is your premier architectural design firm offering innovative solutions that bring imagination to life. We provide vigilant supervision ensuring flawless execution, expert construction for lasting structures, and project management consultancy for seamless success. With us, your vision becomes a reality."}
            keywords={[
              "MSHAFIQUEASSOCIATES",
              "M Shafique Associates architectural design",
              "architectural design lahore",             
              "M Shafique Associates Construction",
              "M SHAFIQUE ASSOCIATES",
              "M SHAFIQUE ASSOCIATES CONSTRUCTION",
              "architectural consultancy",
              "M Shafique Associates",
            ]}
            themeColor="#000000"
            colorScheme="light"
          />
          <LoadingClient>
            <Header />
            {children}
            <WhatsAppButton />
            <Footer />
          </LoadingClient>
          <ToastProvider />
        </>
      </body>
    </html>
  );
}

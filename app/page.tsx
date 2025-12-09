"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

const Home = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const sliding = [
    { image: "/image/img-1.jpg" },
    { image: "/image/img-2.jpg" },
    { image: "/image/img-3.jpg" },
    { image: "/image/img-4.jpg" },
    { image: "/image/img-5.jpg" },
    { image: "/image/img-11.jpg" },
    { image: "/image/img-12.jpg" },
    { image: "/image/img-13.jpg" },
    { image: "/image/img-14.jpg" },
    { image: "/image/img-15.jpg" },
  ];

  const handleClick = (index: any) => {
    setExpandedIndex(index);
  };

  return (
    <>
      <main className="w-screen h-screen bg-black overflow-hidden">
        <div
          className="w-full h-full overflow-hidden flex items-center justify-center p-4 relative"
          style={{
            backgroundImage: `url(${sliding[expandedIndex].image})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="w-full h-full inset-0 absolute bg-[rgba(0,0,0,0.7)] backdrop-blur z-0" />

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex w-full max-w-7xl h-[50vh] gap-3 items-center justify-center z-10"
          >
            {sliding.map((item, index) => (
              <motion.div
                key={index}
                onClick={() => handleClick(index)}
                className={`h-full rounded-2xl bg-white cursor-pointer transition-all duration-500 ease-in-out overflow-hidden ${
                  expandedIndex === index
                    ? "w-[60%]"
                    : "w-[10%] hover:bg-gray-200"
                } min-w-10 block`}
              >
                <Image
                  src={item.image}
                  alt="Slider images"
                  width={2048}
                  height={1365}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </>
  );
};
export default Home;

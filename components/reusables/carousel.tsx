// pages/index.tsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "/assets/image1.jpg",
  "/assets/image2.jpg",
  "/assets/image3.jpg",
  "/assets/image4.jpg",
  "/assets/image5.jpg",
];

const HorizontalCarousel = () => {
  const [innerWidth, setInnerWidth] = useState<number>(800);

  useEffect(() => {
    const updateInnerWidth = () => setInnerWidth(window.innerWidth);
    updateInnerWidth();
    window.addEventListener("resize", updateInnerWidth);
    return () => window.removeEventListener("resize", updateInnerWidth);
  }, []);

  return (
    <ul className="space-y-2 flex gap-8">
      {Array.from({ length: 1 }).map((_, i) =>
        images.map((src, j) => (
          <motion.li
            key={`${i}-${j}`}
            initial={{ x: innerWidth }}
            animate={{ x: -innerWidth }}
            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
          >
            <Image
              src={src}
              alt="image"
              width={100}
              height={100}
              className="rounded"
            />
          </motion.li>
        ))
      )}
    </ul>
  );
};

export default HorizontalCarousel;

"use client";
import { useState } from "react";
import { motion, Transition } from "framer-motion";
import Navbar from "./components/NavigationBar";
import { useMediaQuery } from 'react-responsive';

export default function Home() {
  const [index, setIndex] = useState(0); // Horizontal (Categories)
  const [vIndex, setVIndex] = useState(0); // Vertical (Shades)
  const [wheelTimout, setWheelTimeout] = useState<NodeJS.Timeout | null>(null);

  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  const categories = [
    { id: "Lawn Mover", shades: ["bg-black", "bg-black", "bg-black"] },
    { id: "Men", shades: ["bg-green-400", "bg-green-600", "bg-green-800"] },
    { id: "Kids", shades: ["bg-blue-400", "bg-blue-600", "bg-blue-800"] },
    { id: "Baby", shades: ["bg-yellow-400", "bg-yellow-600", "bg-yellow-800"] },
  ];

  const springTransition: Transition<any> = {
    type: "spring",
    stiffness: 70,
    damping: 22,
    mass: 1.2,
  };

  const handleCategoryClick = (id: string) => {
    const newIndex = categories.findIndex((cat) => cat.id === id);
    setIndex(newIndex);
    setVIndex(0); // Reset vertical scroll when switching categories
  };

  // Optional: Handle Mouse Wheel for Vertical Spring
    const handleWheel = (e: React.WheelEvent) => {
      if (wheelTimout) return; // Throttle wheel events
      if (e.shiftKey) {
        e.preventDefault();
        const scrollAmount = e.deltaY;
        
        if (scrollAmount !== 0) {
          const scrollDirection = scrollAmount > 0 ? -1 : 1;
          const newIndex = index + scrollDirection;
          
          // Ensure the index is within the valid range
          const validIndex = Math.max(0, Math.min(newIndex, categories.length - 1));
          
          setIndex(validIndex);
          setVIndex(0); // Reset vertical scroll when changing categories

          setWheelTimeout(setTimeout(() => {
            setWheelTimeout(null);
          }, 1000));
        }
      } else {
        if (e.deltaY > 50 && vIndex < categories[index].shades.length - 1) {
          setVIndex(prev => prev + 1);
          console.log("Scrolled down, vIndex:", vIndex + 1);
        } else if (e.deltaY < -50 && vIndex > 0) {
          setVIndex(prev => prev - 1);
          console.log("Scrolled down, vIndex:", vIndex - 1);
        }
        setWheelTimeout(setTimeout(() => {
          setWheelTimeout(null);
        }, 500)); // Adjust timeout as needed
      }
    };

  return (
    <div 
      onWheel={handleWheel}
      className="relative h-screen w-screen overflow-hidden bg-black"
    >
      <Navbar activeCategory={categories[index].id} setActiveCategory={handleCategoryClick} />

      {/* HORIZONTAL WRAPPER */}
      <motion.main
        animate={{ x: `-${index * 100}%` }}
        transition={springTransition}
        className="flex h-full w-full"
      >
        {categories.map((cat, i) => (
          <section
            key={cat.id}
            className="min-w-full h-full relative overflow-hidden"
          >
            {/* VERTICAL SPRING WRAPPER */}
            <motion.div
              animate={{ y: `-${vIndex * 100}%` }}
              transition={springTransition}
              className="h-full w-full"
            >
              {cat.shades.map((shade, j) => (
                <div
                  key={j}
                  className={`h-screen w-full flex flex-col items-center justify-center ${shade}`}
                >
                  <div className="relative w-full">
                    <img
                      className={`h-full w-full object-cover ${isMobile ? 'order-2' : 'order-1'}`}
                      src="400S.png"
                      alt=""
                    />
                  </div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Easy Ease Out
                  >
                    <h2 className="text-8xl font-black text-white/20 uppercase order-1">
                      {cat.id} {j + 1}
                    </h2>
                    <p className="text-lg text-white/50 order-2">Descriptive text goes here</p>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </section>
        ))}
      </motion.main>
    </div>
  );
}
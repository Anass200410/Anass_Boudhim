import React, { useEffect } from "react";
import { motion, useSpring } from "framer-motion";

void motion;

const CustomCursor = () => {
  const springConfig = { damping: 25, stiffness: 250 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const moveMouse = (e) => {
      cursorX.set(e.clientX - 8); 
      cursorY.set(e.clientY - 8);
    };

    window.addEventListener("mousemove", moveMouse);
    return () => window.removeEventListener("mousemove", moveMouse);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{
        translateX: cursorX,
        translateY: cursorY,
      }}
      className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] mix-blend-screen"
    >
      <div 
        className="w-full h-full rounded-full"
        style={{ 
          backgroundColor: "rgb(141, 255, 139)", 
          boxShadow: "0 0 15px rgb(141, 255, 139), 0 0 30px rgb(141, 255, 139)" 
        }}
      />
    </motion.div>
  );
};

export default CustomCursor;

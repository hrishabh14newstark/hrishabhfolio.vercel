import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const ParallaxBackground: React.FC = () => {
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const y1 = useTransform(scrollY, [0, 2000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -350]);
  const y3 = useTransform(scrollY, [0, 2000], [0, -120]);
  const rotate1 = useTransform(scrollY, [0, 2000], [0, 30]);
  const opacityGrid = useTransform(scrollY, [0, 1000], [0.18, 0.10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#fbfbf9] dark:bg-[#070707] transition-colors duration-300">
      {/* Dynamic ambient radial gradients in champagne gold / metallic amber */}
      <motion.div
        style={{
          y: y1,
          x: mousePos.x * 1.2,
        }}
        className="absolute -top-40 -left-40 w-[650px] h-[650px] rounded-full bg-[#c5a059]/[0.08] dark:bg-[#d4af37]/[0.07] blur-[130px]"
      />
      <motion.div
        style={{
          y: y2,
          x: mousePos.x * -1.0,
        }}
        className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-[#d4af37]/[0.06] dark:bg-[#e5c158]/[0.05] blur-[140px]"
      />
      <motion.div
        style={{
          y: y3,
          x: mousePos.x * 0.7,
        }}
        className="absolute bottom-10 left-1/4 w-[500px] h-[500px] rounded-full bg-[#b89047]/[0.06] dark:bg-[#b89047]/[0.06] blur-[120px]"
      />

      {/* Architectural subtle golden grid lines on canvas */}
      <motion.div
        style={{ opacity: opacityGrid }}
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(197,160,89,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(197,160,89,0.18)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(212,175,55,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.14)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      />

      {/* Floating minimal gold particles */}
      <div className="absolute inset-0 opacity-40 dark:opacity-50">
        <motion.div
          style={{ y: y1, rotate: rotate1 }}
          className="absolute top-24 left-[15%] w-1.5 h-1.5 rounded-full bg-[#c5a059] dark:bg-[#e5c158]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-72 right-[25%] w-1.5 h-1.5 rounded-full bg-[#b89047] dark:bg-[#d4af37]"
        />
        <motion.div
          style={{ y: y3 }}
          className="absolute top-[45%] left-[8%] w-2 h-2 rounded-full bg-[#d4af37]/60 dark:bg-[#e5c158]/70 blur-[0.5px]"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute top-[65%] right-[15%] w-1.5 h-1.5 rounded-full bg-[#c5a059]/70 dark:bg-[#d4af37]/80"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-[85%] left-[30%] w-1.5 h-1.5 rounded-full bg-[#b89047] dark:bg-[#e5c158]"
        />
      </div>

      {/* Subtle top edge champagne border highlight */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c5a059]/40 dark:via-[#d4af37]/50 to-transparent" />
    </div>
  );
};

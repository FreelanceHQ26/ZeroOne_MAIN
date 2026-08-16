import { useEffect } from "react";
import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  useEffect(() => {
    // Premium unhurried timing
    const timer = setTimeout(() => {
      onComplete();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030407]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex flex-col items-center justify-center w-full max-w-sm mx-auto">
        {/* Ambient Glow behind the logo */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1.2 }}
          transition={{ duration: 3.5, ease: "easeOut" }}
        />

        {/* Logo Animation - Wipe Reveal Effect */}
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)", filter: "blur(10px)", scale: 0.95 }}
          animate={{ clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", scale: 1 }}
          transition={{ duration: 2.5, ease: [0.7, 0, 0.2, 1] }}
          className="relative z-10"
        >
          {/* mix-blend-screen removes the black background of the image! */}
          <motion.img 
            src="/splash-logo.png" 
            alt="Freelance HQ Opening Logo" 
            className="w-32 md:w-48 h-auto object-contain"
            animate={{ 
              y: [0, -6, 0],
            }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              delay: 0.5 // start floating after the wipe
            }}
          />
        </motion.div>

        {/* Tagline */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
        >
          <span className="text-white/50 tracking-[0.3em] text-xs font-light uppercase">
            Build What Doesn't Exist
          </span>
        </motion.div>

        {/* Vertical Premium Scanner Line */}
        <motion.div
          className="absolute -bottom-24 w-[1px] h-16 overflow-hidden opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <motion.div
            className="w-full h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ delay: 1.2, duration: 1.5, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

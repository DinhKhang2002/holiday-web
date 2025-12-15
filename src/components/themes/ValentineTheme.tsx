"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ValentineTheme({ data }: any) {
  const [step, setStep] = useState(0);
  const totalSteps = 2 + data.images.length;
  const nextStep = () => setStep((prev) => (prev + 1) % totalSteps);

  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 360;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 640;

  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const bgm = new Audio('/audio/valentine.mp3'); // đặt file vào public/audio/valentine.mp3
    bgm.loop = true;
    bgm.volume = 0.6;
    bgm.play().catch(() => {
      setIsPlaying(false);
    });
    setAudio(bgm);

    return () => {
      bgm.pause();
    };
  }, []);

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => undefined);
      setIsPlaying(true);
    }
  };

  return (
    <div onClick={nextStep} className="w-full h-dvh bg-pink-100 text-pink-600 relative overflow-hidden cursor-pointer">
      
      {/* Floating Hearts */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300"
          initial={{ y: viewportHeight, x: Math.random() * viewportWidth, opacity: 0 }}
          animate={{ y: -100, opacity: [0, 1, 0] }}
          transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
          style={{ fontSize: Math.random() * 30 + 10 }}
        >
          ❤
        </motion.div>
      ))}

      {/* Nút điều khiển nhạc */}
      <button
        onClick={toggleMusic}
        className="absolute bottom-4 right-4 z-20 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-pink-600 shadow-md hover:bg-white transition"
      >
        {isPlaying ? '🔊 Love song' : '🔈 Bật nhạc'}
      </button>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ scale: 1.5, opacity: 0 }} className="h-full flex flex-col items-center justify-center text-center z-10">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-8xl mb-4 drop-shadow-xl text-red-500"
            >
              💖
            </motion.div>
            <h1 className="text-3xl font-bold text-red-500">Happy Valentine's</h1>
            <p className="mt-2 text-xl text-pink-500">Dear: {data.receiver}</p>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="msg" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="h-full flex items-center justify-center p-8 z-10">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[3rem] shadow-xl max-w-md text-center border-4 border-pink-200">
               <h3 className="text-xl font-bold text-red-400 mb-4">Love Letter 💌</h3>
               <p className="text-lg text-gray-700 leading-relaxed font-serif">
                 "{data.message}"
               </p>
               <div className="mt-6 text-pink-400 font-bold">Yours, {data.sender}</div>
            </div>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div key={`img-${step}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center p-6 z-10">
            <motion.div 
              initial={{ rotate: Math.random() * 10 - 5 }}
              whileInView={{ rotate: 0 }}
              className="p-2 bg-white shadow-lg rounded-2xl overflow-hidden"
            >
               <img src={data.images[step - 2]} className="w-full h-auto rounded-xl max-h-[70vh] object-cover" alt="Love" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
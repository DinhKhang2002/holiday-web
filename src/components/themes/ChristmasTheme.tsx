"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChristmasTheme({ data }: any) {
  const [step, setStep] = useState(0);
  const totalSteps = 2 + data.images.length;

  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 360;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 640;

  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const bgm = new Audio('/audio/christmas.mp3');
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

  const nextStep = () => setStep((prev) => (prev + 1) % totalSteps);

  return (
    <div 
      onClick={nextStep}
      className="w-full h-dvh bg-red-800 text-white relative overflow-hidden font-serif cursor-pointer"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <div className="text-[20rem]">🎄</div>
      </div>
      
      {/* Hiệu ứng tuyết rơi (CSS animation giả lập) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full opacity-70"
            initial={{ y: -10, x: Math.random() * viewportWidth }}
            animate={{ y: viewportHeight + 10 }}
            transition={{ repeat: Infinity, duration: 3 + Math.random() * 5, delay: Math.random() * 5, ease: "linear" }}
            style={{ width: Math.random() * 6 + 2, height: Math.random() * 6 + 2 }}
          />
        ))}
      </div>

      {/* Nút điều khiển nhạc */}
      <button
        onClick={toggleMusic}
        className="absolute bottom-4 right-4 z-20 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur border border-white/40 hover:bg-white/30 transition"
      >
        {isPlaying ? '🔊 Đang phát' : '🔈 Bật nhạc'}
      </button>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="intro" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -50 }} className="h-full flex flex-col items-center justify-center p-6 text-center z-10">
            <motion.h1 className="text-5xl font-bold mb-4 text-green-300 drop-shadow-md">Merry Christmas</motion.h1>
            <div className="text-2xl">To: <span className="font-bold underline decoration-wavy decoration-green-400">{data.receiver}</span></div>
            <div className="mt-8 animate-bounce text-sm">Chạm để mở quà 🎁</div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="msg" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -100, opacity: 0 }} className="h-full flex flex-col items-center justify-center p-8 z-10">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-t-full rounded-b-3xl shadow-xl max-w-md w-full">
               <div className="text-center text-3xl mb-4">🎅🏻</div>
               <p className="text-xl italic leading-relaxed text-center">"{data.message}"</p>
               <div className="mt-6 text-right font-bold text-green-300">- {data.sender} -</div>
            </div>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div key={`img-${step}`} initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center p-4 z-10">
            <div className="bg-white p-3 pb-12 shadow-2xl rotate-2 hover:rotate-0 transition duration-500 max-w-sm w-full">
              <img src={data.images[step - 2]} className="w-full h-auto object-cover border border-gray-200" alt="Memory" />
              <div className="text-gray-600 font-sans text-center mt-4 text-sm font-bold tracking-widest">WINTER MEMORIES</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
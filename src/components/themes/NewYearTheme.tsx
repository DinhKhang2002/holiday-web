"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NewYearTheme({ data }: any) {
  const [step, setStep] = useState(0);
  const totalSteps = 2 + data.images.length;
  const nextStep = () => setStep((prev) => (prev + 1) % totalSteps);

  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const bgm = new Audio('/audio/newyear.mp3'); // đặt file vào public/audio/newyear.mp3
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
    <div onClick={nextStep} className="w-full h-dvh bg-slate-900 text-white relative overflow-hidden cursor-pointer font-mono">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-slate-900 via-indigo-950 to-purple-900"></div>

      {/* Fireworks Effect (Giả lập bằng các chấm tròn nổ) */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_20px_10px_rgba(250,204,21,0.5)]"
        animate={{ scale: [0, 20], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/4 w-2 h-2 bg-pink-500 rounded-full shadow-[0_0_20px_10px_rgba(236,72,153,0.5)]"
        animate={{ scale: [0, 15], opacity: [1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />

      {/* Nút điều khiển nhạc */}
      <button
        onClick={toggleMusic}
        className="absolute bottom-4 right-4 z-20 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur border border-white/40 hover:bg-white/20 transition"
      >
        {isPlaying ? '🔊 Nhạc countdown' : '🔈 Bật nhạc'}
      </button>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="intro" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.5 }} className="h-full flex flex-col items-center justify-center z-10 text-center">
             <div className="text-6xl mb-4 animate-pulse">🎆</div>
             <h1 className="text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-orange-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]">
               HAPPY<br/>NEW YEAR
             </h1>
             <p className="mt-6 text-purple-300 tracking-widest uppercase text-sm">To: {data.receiver}</p>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="msg" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }} className="h-full flex items-center justify-center p-8 z-10">
            <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-xl shadow-2xl max-w-md w-full">
              <h3 className="text-yellow-400 font-bold mb-4 text-xl border-b border-white/10 pb-2">New Year Wishlist</h3>
              <p className="text-lg text-gray-200 font-light leading-relaxed">
                {data.message}
              </p>
              <div className="mt-6 text-right text-purple-400 text-sm">From: {data.sender}</div>
            </div>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div key={`img-${step}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center p-4 z-10">
            <div className="relative group">
               <div className="absolute -inset-1 bg-linear-to-r from-yellow-400 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
               <img src={data.images[step - 2]} className="relative rounded-lg w-full max-h-[60vh] object-cover border-2 border-slate-800" alt="Moment" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
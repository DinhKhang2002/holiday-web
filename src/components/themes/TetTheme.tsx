"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TetTheme({ data }: any) {
  const [step, setStep] = useState(0);
  const totalSteps = 2 + data.images.length;
  const nextStep = () => setStep((prev) => (prev + 1) % totalSteps);

  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const bgm = new Audio('/audio/tet.mp3'); // đặt file vào public/audio/tet.mp3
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
    <div onClick={nextStep} className="w-full h-dvh bg-red-700 text-yellow-300 relative overflow-hidden cursor-pointer font-sans">
      {/* Pattern Background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#FDE047 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      {/* Trang trí hoa mai/đào */}
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -right-20 text-9xl opacity-30">🌸</motion.div>
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute -bottom-20 -left-20 text-9xl opacity-30">🌼</motion.div>

      {/* Nút điều khiển nhạc */}
      <button
        onClick={toggleMusic}
        className="absolute bottom-4 right-4 z-20 rounded-full bg-red-600/80 px-3 py-1 text-xs font-semibold text-yellow-200 shadow-md border border-yellow-400/60 hover:bg-red-600 transition"
      >
        {isPlaying ? '🔊 Nhạc Xuân' : '🔈 Bật nhạc'}
      </button>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col items-center justify-center p-4 z-10">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="border-4 border-yellow-400 p-8 rounded-full mb-6 bg-red-800 shadow-lg shadow-yellow-500/50">
               <span className="text-6xl">🧧</span>
            </motion.div>
            <h1 className="text-4xl font-black uppercase tracking-wider text-center text-yellow-400 mb-2">Chúc Mừng<br/>Năm Mới</h1>
            <p className="text-white mt-4 text-lg">Gửi đến: {data.receiver}</p>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="msg" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -100, opacity: 0 }} className="h-full flex items-center justify-center p-6 z-10">
            {/* Giao diện Câu đối đỏ */}
            <div className="bg-red-600 border-2 border-yellow-500 p-1 w-full max-w-md shadow-2xl">
              <div className="border border-yellow-500 border-dashed p-6 flex flex-col items-center">
                 <h2 className="text-2xl font-bold text-yellow-300 mb-4 border-b border-yellow-300 pb-2">Lời Chúc Xuân</h2>
                 <p className="text-xl text-center text-white leading-relaxed font-medium">
                   {data.message}
                 </p>
                 <div className="mt-8 text-yellow-300 w-full text-right italic">_ {data.sender} _</div>
              </div>
            </div>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div key={`img-${step}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center p-4 z-10">
            <div className="relative">
              <motion.div 
                initial={{ scale: 0.8, rotate: -5 }} animate={{ scale: 1, rotate: 0 }}
                className="border-[6px] border-yellow-500 rounded-lg overflow-hidden shadow-2xl"
              >
                <img src={data.images[step - 2]} className="max-h-[70vh] w-auto object-cover" alt="Tet" />
              </motion.div>
              <div className="absolute -bottom-4 -right-4 text-4xl">🎆</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
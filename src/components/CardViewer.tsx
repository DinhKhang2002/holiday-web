// src/components/CardViewer.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { themeConfig } from "@/lib/themeConfig";
import QRCode from "react-qr-code";

interface CardProps {
  data: {
    id: string;
    sender: string;
    receiver: string;
    message: string;
    theme: string;
    images: string[];
  };
}

export default function CardViewer({ data }: CardProps) {
  const [step, setStep] = useState(0); // 0: Cover, 1: Message, 2...: Images, End: QR
  const theme = themeConfig[data.theme as keyof typeof themeConfig] || themeConfig.christmas;
  
  // Tổng số slide = Cover + Message + Images + End
  const totalSteps = 2 + data.images.length + 1;

  const nextStep = () => {
    if (step < totalSteps - 1) setStep(step + 1);
    else setStep(0); // Replay
  };

  // Hiệu ứng chuyển cảnh
  const variants = {
    enter: { x: 1000, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -1000, opacity: 0 },
  };

  return (
    <div className={`w-full h-screen overflow-hidden flex flex-col items-center justify-center ${theme.bg} ${theme.text} relative`}>
      
      {/* Hiệu ứng nền (Giả lập bằng CSS/Divs đơn giản) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 flex justify-center items-center text-9xl">
        {theme.icon}
      </div>

      <AnimatePresence mode="wait">
        
        {/* Slide 1: Cover (Lời chào) */}
        {step === 0 && (
          <motion.div
            key="cover"
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="text-center z-10 p-5"
            onClick={nextStep}
          >
            <motion.h1 
              initial={{ scale: 0 }} animate={{ scale: 1 }} 
              className={`text-6xl font-bold mb-4 ${theme.accent}`}
            >
              {theme.icon}
            </motion.h1>
            <h2 className="text-3xl font-bold mb-2">Gửi {data.receiver}</h2>
            <p className="text-lg opacity-80">Chạm để mở thiệp</p>
          </motion.div>
        )}

        {/* Slide 2: Message (Lời chúc) */}
        {step === 1 && (
          <motion.div
            key="message"
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="text-center z-10 p-8 max-w-md"
            onClick={nextStep}
          >
            <h3 className="text-2xl font-bold mb-6 underline decoration-wavy">Lời nhắn gửi:</h3>
            <p className="text-xl leading-relaxed font-medium italic">
              "{data.message}"
            </p>
            <div className="mt-8 text-sm opacity-75">-- Từ: {data.sender} --</div>
          </motion.div>
        )}

        {/* Slide 3+: Images (Hiển thị từng ảnh) */}
        {step >= 2 && step < 2 + data.images.length && (
          <motion.div
            key={`img-${step}`}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="z-10 w-full h-full p-4 flex items-center justify-center"
            onClick={nextStep}
          >
            <div className="relative w-full max-w-md aspect-3/4 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30">
               {/* Lưu ý: Cần config next.config.js để load ảnh từ domain ngoài */}
              <img 
                src={data.images[step - 2]} 
                alt="Memory" 
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>
        )}

        {/* Slide Cuối: QR Code & Chia sẻ */}
        {step === totalSteps - 1 && (
          <motion.div
             key="end"
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             className="z-10 flex flex-col items-center bg-white/90 p-8 rounded-2xl text-black shadow-xl"
          >
            <h3 className="text-xl font-bold mb-4 text-center">Quét để nhận thiệp này</h3>
            <div className="bg-white p-2 rounded-lg">
                {/* QR Code dẫn tới chính trang hiện tại */}
                <QRCode value={typeof window !== 'undefined' ? window.location.href : ''} size={150} />
            </div>
            
            <button 
                onClick={() => setStep(0)}
                className={`mt-6 px-6 py-2 rounded-full text-white font-bold ${theme.bg}`}
            >
                Xem lại thiệp ↻
            </button>
             <button 
                onClick={() => window.location.href = '/'}
                className="mt-2 text-sm text-gray-500 underline"
            >
                Tạo thiệp mới
            </button>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Progress Bar (Chỉ số trang) */}
      <div className="absolute top-4 left-0 w-full flex gap-1 px-2 z-20">
        {Array.from({ length: totalSteps }).map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full bg-white"
                    initial={{ width: "0%" }}
                    animate={{ width: idx < step ? "100%" : idx === step ? "100%" : "0%" }}
                    transition={{ duration: idx === step ? 5 : 0 }} // Auto slide logic could go here
                />
            </div>
        ))}
      </div>
    </div>
  );
}
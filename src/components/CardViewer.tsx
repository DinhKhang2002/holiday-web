// src/components/CardViewer.tsx
"use client";

import { useEffect, useState } from "react";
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

type ThemeKey = keyof typeof themeConfig;

function getCopyByTheme(themeKey: ThemeKey) {
  switch (themeKey) {
    case "christmas":
      return {
        headline: "Merry Christmas",
        subline: "Gửi tặng bạn một mùa Giáng Sinh thật ấm áp và đầy phép màu.",
        blessingTitle: "Lời chúc Giáng Sinh",
        blessingBody:
          "Chúc bạn và những người thân yêu có một mùa Noel ngập tràn tiếng cười, những cái ôm thật chặt và những khoảnh khắc ấm áp bên nhau.",
        closing:
          "Mong rằng mọi điều an lành, bình yên và phép màu nhỏ bé luôn ở cạnh bạn trong mùa lễ này.",
      };
    case "newyear":
      return {
        headline: "Happy New Year",
        subline: "Khởi đầu mới, hi vọng mới, hành trình mới rực rỡ hơn.",
        blessingTitle: "Lời chúc Năm Mới",
        blessingBody:
          "Chúc bạn một năm mới tràn đầy sức khỏe, vạn sự hanh thông, luôn đủ dũng cảm để theo đuổi những điều mình yêu.",
        closing:
          "Hãy để từng khoảnh khắc phía trước đều là những ký ức đẹp xứng đáng được lưu giữ.",
      };
    case "valentine":
      return {
        headline: "Happy Valentine’s Day",
        subline: "Một chút ngọt ngào gửi đến trái tim đặc biệt trong ngày yêu thương.",
        blessingTitle: "Lời thì thầm trái tim",
        blessingBody:
          "Chúc cho những điều dịu dàng nhất, những cái nắm tay thật chặt và những ánh mắt dịu êm luôn đồng hành cùng hai bạn.",
        closing:
          "Mong rằng câu chuyện của chúng ta sẽ luôn tiếp tục, mỗi ngày một chương mới đẹp hơn.",
      };
    case "tet":
    default:
      return {
        headline: "Chúc Mừng Năm Mới",
        subline: "Gửi đến bạn những điều tốt lành nhất cho một năm đủ đầy và an yên.",
        blessingTitle: "Lời chúc Xuân",
        blessingBody:
          "Chúc bạn một năm mới an khang – thịnh vượng, gia đình sum vầy, mọi dự định đều nở hoa đúng lúc.",
        closing:
          "Hy vọng Tết này và mọi cái Tết sau, bạn luôn có người để trở về và nơi để nhớ.",
      };
  }
}

export default function CardViewer({ data }: CardProps) {
  const [step, setStep] = useState(0);
  const themeKey = (data.theme as ThemeKey) in themeConfig ? (data.theme as ThemeKey) : "christmas";
  const theme = themeConfig[themeKey];
  const copy = getCopyByTheme(themeKey);

  // Background music theo từng dịp lễ
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const musicMap: Record<ThemeKey, string> = {
      christmas: "/audio/christmas.mp3",
      newyear: "/audio/newyear.mp3",
      valentine: "/audio/valentine.mp3",
      tet: "/audio/tet.mp3",
    };

    const src = musicMap[themeKey];
    const bgm = new Audio(src);
    bgm.loop = true;
    bgm.volume = 0.6;

    bgm.play().catch(() => {
      setIsPlaying(false);
    });

    setAudio(bgm);

    return () => {
      bgm.pause();
    };
  }, [themeKey]);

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

  // Slides:
  // 0: Cover / Intro
  // 1: Personal message
  // 2: Curated blessing
  // 3..(3 + images.length - 1): Images
  // last: QR / share
  const imagesCount = data.images?.length ?? 0;
  const firstImageStep = 3;
  const lastImageStep = firstImageStep + Math.max(imagesCount - 1, 0);
  const lastStep = lastImageStep + 1;
  const totalSteps = lastStep + 1;

  const nextStep = () => {
    if (step < lastStep) setStep(step + 1);
    else setStep(0);
  };

  const goToStep = (index: number) => {
    if (index >= 0 && index <= lastStep) {
      setStep(index);
    }
  };

  const variants = {
    enter: { x: 80, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -80, opacity: 0 },
  };

  const isImageStep = step >= firstImageStep && step <= lastImageStep;

  return (
    <div
      className={`relative flex h-screen w-full items-center justify-center overflow-hidden ${theme.bg} ${theme.text} ${theme.font}`}
      onClick={nextStep}
    >
      {/* Background gradient + subtle glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_60%),_radial-gradient(circle_at_bottom,_rgba(255,255,255,0.15),_transparent_55%)]" />
        <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      </div>

      {/* Big icon watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-[9rem] opacity-10">
        {theme.icon}
      </div>

      {/* Card container */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex h-[80vh] w-full max-w-3xl items-center justify-center px-3 sm:px-6"
      >
        <div className="relative flex h-full w-full items-stretch rounded-3xl bg-white/10 backdrop-blur-xl shadow-[0_18px_45px_rgba(15,23,42,0.65)] overflow-hidden border border-white/20">
          {/* Left accent bar */}
          <div className="hidden w-2 bg-linear-to-b from-white/70 via-white/30 to-transparent sm:block" />

          {/* Slide content */}
          <div className="relative flex-1 p-4 sm:p-8 flex flex-col">
            <AnimatePresence mode="wait">
              {/* Slide 0: Cover */}
              {step === 0 && (
                <motion.div
                  key="cover"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="flex h-full flex-col items-center justify-center text-center space-y-4 sm:space-y-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14 }}
                    className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 shadow-inner border border-white/40"
                  >
                    <span className="text-5xl">{theme.icon}</span>
                  </motion.div>
                  <div className="space-y-2 sm:space-y-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                      Thiệp dành riêng cho
                    </p>
                    <h1 className="text-balance text-3xl sm:text-4xl font-extrabold tracking-tight">
                      <span className="block text-white">{copy.headline}</span>
                      <span className="mt-2 block text-sm font-medium text-white/80">
                        Gửi tới{" "}
                        <span className="underline decoration-wavy decoration-white/80">
                          {data.receiver}
                        </span>
                      </span>
                    </h1>
                    <p className="mx-auto max-w-md text-xs sm:text-sm text-white/80">
                      {copy.subline}
                    </p>
                  </div>
                  <div className="mt-2 text-[11px] text-white/80 rounded-full border border-white/40 px-3 py-1 bg-black/10">
                    Chạm vào màn hình để bắt đầu hành trình cảm xúc ✨
                  </div>
                </motion.div>
              )}

              {/* Slide 1: Personal message */}
              {step === 1 && (
                <motion.div
                  key="personal"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="flex h-full flex-col justify-center"
                >
                  <div className="mx-auto max-w-xl rounded-3xl bg-black/15 px-5 py-6 sm:px-7 sm:py-8 border border-white/20 shadow-lg">
                    <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 text-center">
                      Lời nhắn từ {data.sender}
                    </div>
                    <p className="text-center text-base sm:text-lg leading-relaxed text-white">
                      “{data.message}”
                    </p>
                    <div className="mt-6 flex items-center justify-between text-[11px] text-white/70">
                      <span>Chạm để xem lời chúc đặc biệt</span>
                      <span>
                        —{" "}
                        <span className="font-semibold">
                          {data.sender}
                        </span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Slide 2: Curated blessing */}
              {step === 2 && (
                <motion.div
                  key="blessing"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="flex h-full flex-col justify-center"
                >
                  <div className="mx-auto max-w-xl space-y-4 sm:space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold text-white/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      Lời hay ý đẹp dành riêng cho dịp này
                    </div>
                    <div className="rounded-3xl bg-white/10 px-5 py-5 sm:px-7 sm:py-7 border border-white/25 shadow-lg">
                      <h3 className="text-sm sm:text-base font-semibold tracking-wide uppercase text-white/90 mb-3">
                        {copy.blessingTitle}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-white/95">
                        {copy.blessingBody}
                      </p>
                      <p className="mt-4 text-xs text-white/80">
                        {copy.closing}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Image slides */}
              {isImageStep && imagesCount > 0 && (
                <motion.div
                  key={`img-${step}`}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="flex h-full flex-col justify-center"
                >
                  <div className="mx-auto flex w-full max-w-xl flex-col gap-4 sm:gap-5">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/30 bg-black/30 shadow-xl">
                      <img
                        src={data.images[step - firstImageStep]}
                        alt="Memory"
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-white/80">
                      <span>
                        Khoảnh khắc{" "}
                        <span className="font-semibold">
                          {step - firstImageStep + 1}/{imagesCount}
                        </span>
                      </span>
                      <span>Chạm để xem tiếp ⟶</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Last slide: QR / share */}
              {step === lastStep && (
                <motion.div
                  key="qr"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="flex h-full flex-col items-center justify-center"
                >
                  <div className="mx-auto flex max-w-sm flex-col items-center gap-4 rounded-3xl bg-white/90 px-6 py-7 text-slate-900 shadow-xl">
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                      Chia sẻ thiệp
                    </div>
                    <h3 className="text-center text-lg font-bold">
                      Quét mã để mở lại thiệp này
                    </h3>
                    <div className="rounded-2xl border border-slate-200 bg-white p-3">
                      <QRCode
                        value={
                          typeof window !== "undefined" ? window.location.href : ""
                        }
                        size={160}
                      />
                    </div>
                    <p className="text-center text-[11px] text-slate-600">
                      Bạn có thể lưu mã QR này hoặc gửi đường link trang này cho người
                      nhận để họ xem lại thiệp bất cứ lúc nào.
                    </p>
                    <div className="mt-1 flex w-full flex-col gap-2 text-[13px]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setStep(0);
                        }}
                        className={`w-full rounded-full px-4 py-2.5 font-semibold text-white ${theme.bg} shadow-md hover:brightness-110 transition`}
                      >
                        Xem lại từ đầu
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = "/";
                        }}
                        className="w-full rounded-full border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-700 hover:bg-slate-50 transition"
                      >
                        Tạo thiệp mới
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom hint */}
            <div className="mt-auto flex items-center justify-between pt-4 text-[10px] text-white/75">
              <span>
                Chạm vào màn hình để chuyển slide • {step + 1}/{totalSteps}
              </span>
              <span className="hidden sm:inline">Vuốt / chạm để tiếp tục hành trình ✨</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Nút bật/tắt nhạc nền */}
      <button
        type="button"
        onClick={toggleMusic}
        className="absolute bottom-4 right-4 z-30 rounded-full border border-white/40 bg-black/30 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur hover:bg-black/45 transition"
      >
        {isPlaying ? "🔊 Nhạc nền" : "🔈 Bật nhạc"}
      </button>

      {/* Progress dots + jump */}
      <div className="absolute bottom-6 left-0 flex w-full items-center justify-center gap-1.5 px-4 z-20">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const isActive = idx === step;
          const isPassed = idx < step;
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToStep(idx);
              }}
              className={`h-1.5 rounded-full transition-all ${
                isActive
                  ? "w-6 bg-white"
                  : isPassed
                  ? "w-4 bg-white/80"
                  : "w-2 bg-white/40"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
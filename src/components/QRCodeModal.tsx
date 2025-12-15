"use client";

import React from 'react';
import QRCode from 'react-qr-code';
import { X, Copy, Check, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export default function QRCodeModal({ isOpen, onClose, url }: QRCodeModalProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl flex flex-col items-center"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-bold text-gray-800 mb-2">Chia sẻ yêu thương 💌</h3>
            <p className="text-gray-500 text-sm mb-6 text-center">Quét mã để xem thiệp hoặc gửi link cho người nhận.</p>

            <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gray-300 mb-6">
              <QRCode value={url} size={200} />
            </div>

            <div className="w-full flex gap-3">
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? 'Đã chép' : 'Sao chép Link'}
              </button>
              
              <a
                href={url}
                target="_blank"
                className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition font-semibold"
              >
                Mở
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
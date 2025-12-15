"use client";

import React, { useState } from 'react';
import { Upload, Gift, Heart, Calendar, Snowflake, Loader2, X } from 'lucide-react';
import { motion } from 'framer-motion';
import QRCodeModal from './QRCodeModal';

export default function CardForm() {
  const [formData, setFormData] = useState({
    sender: '', receiver: '', message: '', theme: 'christmas', images: [] as string[]
  });
  const [loading, setLoading] = useState(false);
  const [createdCardId, setCreatedCardId] = useState<string | null>(null);

  // Xử lý upload ảnh (Max 5)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const remainingSlots = 5 - formData.images.length;
      const filesToProcess = files.slice(0, remainingSlots);

      filesToProcess.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prev => ({
            ...prev,
            images: [...prev.images, reader.result as string]
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.id) setCreatedCardId(data.id);
    } catch (error) {
      console.error(error);
      alert('Có lỗi xảy ra, vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  const themes = [
    { id: 'christmas', label: 'Giáng Sinh', icon: <Snowflake />, color: 'from-red-500 to-green-600' },
    { id: 'tet', label: 'Tết Nguyên Đán', icon: <Gift />, color: 'from-red-600 to-yellow-500' },
    { id: 'valentine', label: 'Lễ Tình Nhân', icon: <Heart />, color: 'from-pink-400 to-red-400' },
    { id: 'newyear', label: 'Năm Mới', icon: <Calendar />, color: 'from-blue-600 to-purple-600' },
  ];

  return (
    <>
      <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
            Tạo Thiệp Online ✨
          </h1>
          <p className="text-gray-500 mt-2">Gửi gắm yêu thương qua từng khoảnh khắc</p>
        </div>

        {/* Input Người gửi/Nhận */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Người gửi</label>
            <input required placeholder="Tên của bạn..." className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none transition"
              onChange={e => setFormData({ ...formData, sender: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Người nhận</label>
            <input required placeholder="Tên người nhận..." className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none transition"
              onChange={e => setFormData({ ...formData, receiver: e.target.value })} />
          </div>
        </div>

        {/* Chọn chủ đề */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Chọn chủ đề</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {themes.map((t) => (
              <motion.button
                key={t.id} type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setFormData({ ...formData, theme: t.id })}
                className={`relative p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                  formData.theme === t.id 
                  ? 'border-transparent text-white shadow-lg scale-105' 
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                {formData.theme === t.id && (
                  <div className={`absolute inset-0 rounded-xl bg-linear-to-br ${t.color} -z-10`} />
                )}
                {t.icon}
                <span className="text-xs font-bold">{t.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Lời chúc */}
        <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Lời chúc</label>
            <textarea required placeholder="Viết những lời yêu thương..." 
              className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none resize-none transition"
              onChange={e => setFormData({ ...formData, message: e.target.value })} />
        </div>

        {/* Upload Ảnh */}
        <div>
           <label className="text-sm font-medium text-gray-700 mb-2 block">Hình ảnh kỷ niệm (Tối đa 5)</label>
           <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-2">
              {formData.images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                  <img src={img} alt="preview" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition">
                    <X size={12} />
                  </button>
                </div>
              ))}
              {formData.images.length < 5 && (
                <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-purple-400 transition text-gray-400 hover:text-purple-500">
                  <Upload size={20} />
                  <span className="text-[10px] font-bold mt-1">Upload</span>
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              )}
           </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          disabled={loading} type="submit" 
          className="w-full py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Tạo Thiệp Ngay 🚀'}
        </motion.button>
      </form>

      {/* Modal QR Code */}
      <QRCodeModal 
        isOpen={!!createdCardId} 
        onClose={() => setCreatedCardId(null)} 
        url={createdCardId ? `${window.location.origin}/view/${createdCardId}` : ''} 
      />
    </>
  );
}
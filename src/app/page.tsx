"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, Gift, Heart, Calendar, Snowflake } from 'lucide-react';

export default function CreateCard() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    sender: '', receiver: '', message: '', theme: 'christmas', images: [] as string[]
  });
  const [loading, setLoading] = useState(false);

  // Xử lý upload ảnh chuyển sang Base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).slice(0, 5); // Tối đa 5
      const promises = files.map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });
      Promise.all(promises).then(imgs => setFormData({ ...formData, images: imgs }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/card', {
        method: 'POST',
        body: JSON.stringify(formData),
    });
    const data = await res.json();
    setLoading(false);
    if (data.id) router.push(`/view/${data.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg space-y-4">
        <h1 className="text-2xl font-bold text-center text-gray-800">Tạo Thiệp Lễ Hội 💌</h1>
        
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="Người gửi" className="border p-3 rounded-lg" value={formData.sender}
            onChange={e => setFormData({...formData, sender: e.target.value})} />
          <input required placeholder="Người nhận" className="border p-3 rounded-lg" value={formData.receiver}
            onChange={e => setFormData({...formData, receiver: e.target.value})} />
        </div>

        <textarea required placeholder="Lời chúc yêu thương..." className="border p-3 rounded-lg w-full h-24" value={formData.message}
            onChange={e => setFormData({...formData, message: e.target.value})} />

        {/* Chọn chủ đề */}
        <div className="grid grid-cols-4 gap-2">
            {[
                { id: 'christmas', icon: <Snowflake />, color: 'bg-red-500' },
                { id: 'tet', icon: <Gift />, color: 'bg-yellow-500' }, // Giả lập icon tet
                { id: 'valentine', icon: <Heart />, color: 'bg-pink-500' },
                { id: 'newyear', icon: <Calendar />, color: 'bg-blue-600' },
            ].map((t) => (
                <button type="button" key={t.id}
                    onClick={() => setFormData({...formData, theme: t.id})}
                    className={`p-3 rounded-xl flex justify-center text-white ${formData.theme === t.id ? 'ring-4 ring-offset-2 ring-gray-300' : 'opacity-70'} ${t.color}`}
                >
                    {t.icon}
                </button>
            ))}
        </div>

        {/* Upload Ảnh */}
        <div className="border-2 border-dashed p-4 rounded-lg text-center cursor-pointer hover:bg-gray-50 relative">
            <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
            <Upload className="mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Chọn tối đa 5 ảnh kỷ niệm</p>
            <p className="text-xs text-blue-500 mt-1">{formData.images.length} ảnh đã chọn</p>
        </div>

        <button disabled={loading} type="submit" className="w-full bg-linear-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl font-bold text-lg hover:shadow-lg transition">
            {loading ? 'Đang tạo phép màu...' : 'Tạo Thiệp Ngay ✨'}
        </button>
      </form>
    </div>
  );
}
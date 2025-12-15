"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import CardViewer from '@/components/CardViewer';

export default function CardViewPage() {
  const params = useParams();
  const id = params.id as string;
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const response = await fetch(`/api/card/${id}`);
        if (response.ok) {
          const data = await response.json();
          setCard(data);
        }
      } catch (error) {
        console.error('Failed to fetch card:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCard();
    }
  }, [id]);

  if (loading) {
    return <div className="flex h-dvh w-full items-center justify-center text-sm text-gray-200">Đang mở thiệp...</div>;
  }

  if (!card) {
    return <div className="flex h-dvh w-full items-center justify-center text-sm text-gray-200">Thiệp không tồn tại hoặc đã bị xóa.</div>;
  }

  const formattedCard = {
    id: card.id,
    sender: card.sender,
    receiver: card.receiver,
    message: card.message,
    theme: card.theme,
    images: Array.isArray(card.images) ? card.images : JSON.parse(card.images ?? '[]'),
  };

  return <CardViewer data={formattedCard} />;
}
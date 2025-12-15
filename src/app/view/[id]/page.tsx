"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ChristmasTheme from '@/components/themes/ChristmasTheme';
import TetTheme from '@/components/themes/TetTheme';
import ValentineTheme from '@/components/themes/ValentineTheme';
import NewYearTheme from '@/components/themes/NewYearTheme';

const themeMap = {
  christmas: ChristmasTheme,
  tet: TetTheme,
  valentine: ValentineTheme,
  newyear: NewYearTheme,
} as const;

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
    return <div className="w-full h-dvh flex items-center justify-center">Loading...</div>;
  }

  if (!card) {
    return <div className="w-full h-dvh flex items-center justify-center">Card not found</div>;
  }

  // Format card data
  const formattedCard = {
    sender: card.sender,
    receiver: card.receiver,
    message: card.message,
    images: Array.isArray(card.images) ? card.images : JSON.parse(card.images),
  };

  // Get the appropriate theme component
  const ThemeComponent =
    themeMap[card.theme as keyof typeof themeMap] || ChristmasTheme;

  return <ThemeComponent data={formattedCard} />;
}
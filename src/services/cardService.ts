import { prisma } from "@/lib/prisma";

export const createCard = async (data: any) => {
  // Validate dữ liệu ở đây nếu cần
  if (!data.sender || !data.receiver) {
    throw new Error("Missing required fields");
  }

  // Logic nghiệp vụ: Ví dụ format lại chuỗi, upload ảnh thật sự...
  
  // Gọi DB
  return await prisma.card.create({
    data: {
      sender: data.sender,
      receiver: data.receiver,
      message: data.message,
      theme: data.theme,
      images: JSON.stringify(data.images),
    },
  });
};
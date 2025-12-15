// src/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

// Khai báo kiểu cho biến global để tránh lỗi TypeScript
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Kiểm tra xem đã có instance nào tồn tại chưa, nếu chưa thì tạo mới
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // Tùy chọn: Log ra câu lệnh SQL để dễ debug (có thể bỏ nếu không thích)
  });

// Nếu không phải là production (tức là đang chạy dev), thì lưu instance vào biến global
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
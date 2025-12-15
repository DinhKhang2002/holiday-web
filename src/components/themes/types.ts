// Định nghĩa kiểu dữ liệu dùng chung (có thể để trong file types.ts)
interface ThemeProps {
  data: {
    sender: string;
    receiver: string;
    message: string;
    images: string[];
  };
}
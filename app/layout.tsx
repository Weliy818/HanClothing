import type { Metadata, Viewport } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "华夏霓裳 - 中国汉服文化",
  description: "探索汉服的历史、种类和文化意义，感受中国传统服饰之美",
  keywords: ["汉服", "中国文化", "传统服饰", "华夏霓裳", "汉服历史"],
  authors: [{ name: "华夏霓裳团队" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {/* 固定边框图片 */}
        <Image
          src="/img/oder.png"
          alt="边框装饰"
          fill
          className="border-frame"
          priority
        />
        
        {/* 内容容器 */}
        <div className="content-wrapper">
          {children}
        </div>
      </body>
    </html>
  );
}

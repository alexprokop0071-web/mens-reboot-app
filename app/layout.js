export const metadata = {
  title: "Мужская Перезагрузка",
  description: "60-дневный путь силы, дисциплины и характера.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="bg-gray-900 text-white font-sans">{children}</body>
    </html>
  );
}
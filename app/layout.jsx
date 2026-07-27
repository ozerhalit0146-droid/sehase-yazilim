export const metadata = {
  title: "Sehase Yazılım",
  description: "Web, mobil uygulama, QR menü ve işletme yazılımları.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}

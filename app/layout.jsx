export const metadata = { title: "Solvify Carousel" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, background: "#0a0a0a", color: "#fff" }}>
        {children}
      </body>
    </html>
  );
}

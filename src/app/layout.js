// Potongan kode src/app/layout.js
import AuthProvider from "@/components/AuthProvider";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

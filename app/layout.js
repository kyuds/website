import { Archivo, Cormorant } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export const metadata = {
  title: { default: "Daniel Shin", template: "%s | Daniel Shin" },
};

// Runs before anything is drawn, so a visitor who chose light never sees a dark flash.
const RESTORE_THEME = `try {
  if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light";
} catch {}`;

export default function RootLayout({ children }) {
  return (
    // The script below may change <html> before React starts, which is expected.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RESTORE_THEME }} />
      </head>
      <body
        className={`${cormorant.variable} ${archivo.variable} font-serif font-medium antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

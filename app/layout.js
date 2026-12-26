import { Lato, Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata = {
  title: "Turner's Forms",
  description:
    "Sign up, log in, and manage your profile with FormData, Zod, and Zustand",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${quicksand.variable} ${lato.variable}`}>
      <body>{children}</body>
    </html>
  );
}

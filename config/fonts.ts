import { Fira_Code as FontMono, Inter as FontSans } from "next/font/google";
import localFont from "next/font/local";

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const fontEudoSans = localFont({
  src: [
    {
      path: "../public/fonts/Eudoxus/EudoxusSans-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Eudoxus/EudoxusSans-Regular.ttf", 
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Eudoxus/EudoxusSans-Medium.ttf",
      weight: "500", 
      style: "normal",
    },
    {
      path: "../public/fonts/Eudoxus/EudoxusSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-eudo-sans",
  display: "swap",
  weight: "500",
});

export const fontAuthorSans = localFont({
  src: [
    {
      path: "../public/fonts/Author/Author-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Author/Author-Regular.ttf", 
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Author/Author-Medium.ttf",
      weight: "500", 
      style: "normal",
    },
    {
      path: "../public/fonts/Author/Author-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-author-sans",
  display: "swap",
  weight: "500",
});
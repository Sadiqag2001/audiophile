import "./globals.css";
import localFont from "next/font/local";

const manrope = localFont({
  src: [
    {
      path: "../fonts/manrope/Manrope-ExtraLight.ttf",
      weight: "200",
    },
    {
      path: "../fonts/manrope/Manrope-Light.ttf",
      weight: "300",
    },
    {
      path: "../fonts/manrope/Manrope-Regular.ttf",
      weight: "400",
    },
    {
      path: "../fonts/manrope/Manrope-Medium.ttf",
      weight: "500",
    },
    {
      path: "../fonts/manrope/Manrope-SemiBold.ttf",
      weight: "600",
    },
    {
      path: "../fonts/manrope/Manrope-Bold.ttf",
      weight: "700",
    },
    {
      path: "../fonts/manrope/Manrope-ExtraBold.ttf",
      weight: "800",
    },
  ],
  variable: "--font-manrope",
});


export const metadata = {
  title: "Audiophile",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>)
 {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}

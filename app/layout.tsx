import type { Metadata } from "next";
import "./globals.css";




export const metadata: Metadata = {
  title: "ORM SYSTEMS",
  icons:{
    icon:'/images/footerlogo.png'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={``}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import "@/styles/scroll/scroll.css";
import "@/styles/core/core.css";
import "@/styles/button/button.css";
import "@/styles/animations/animations.css";
import NavBar from "@/components/Common/NavBar/NavBar";
import { CartProvider } from "@/context/CartContext";


export const metadata: Metadata = {
  title: "Zara Web Challenge",
  description: "Desafío profesional para valorar las habilidades",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main className="margenPrincipal">
          <CartProvider>
            <NavBar />
            {children}
          </CartProvider>
        </main>

      </body>
    </html>
  );
}

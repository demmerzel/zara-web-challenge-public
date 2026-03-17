"use client";
//----------------------------------------------------
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import "./css/NavBar.css"
//----------------------------------------------------
export default function NavBar() {
  const { totalItems } = useCart();

  return (
    <nav className="nav-container">
      <Link href="/" aria-label="Ir al inicio">
        <div className="nav-logo-brand">
          <Image
            src="/images/logo.jpg"
            alt="Logo"
            fill
            className="object-contain"
            sizes="80px"
            loading="eager"
          />
        </div>
      </Link>

      <Link href="/Cart" prefetch={false} aria-label="Ir al carrito">
        <div className="nav-cart-container">
          <div className="nav-cart-logo">
            <Image
              src="/images/carrito.jpg"
              alt="Carrito"
              fill
              className="object-contain"
              sizes="20px"
              loading="eager"
            />
          </div>

          <div className="nav-cart-quantity">{totalItems}</div>
        </div>
      </Link>
    </nav>
  );
}

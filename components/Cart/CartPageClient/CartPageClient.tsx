"use client";
//----------------------------------------------------
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import CartListItem from "@/components/Cart/CartList/CartListItem/CartListItem";
import Price from "@/components/Common/Price/Price";
import CartButtonPay from "@/components/Cart/CartButtons/CartButtonPay/CartButtonPay";
import CartButtonContinueShopping from "@/components/Cart/CartButtons/CartButtonContinueShopping/CartButtonContinueShopping";
import CartListEmpty from "@/components/Cart/CartList/CartListEmpty/CartListEmpty";
import "@/app/Cart/css/cart.css";
//----------------------------------------------------

function DesktopButtons({ totalValue }: { totalValue: number }) {
  return (
    <div className="desktopButtons-wrapper">
      <CartButtonContinueShopping />
      <div className="price-wrapper">
        <span>TOTAL</span>
        <Price value={totalValue} />
      </div>
      <CartButtonPay />
    </div>
  );
}

function PhoneButtons({ totalValue }: { totalValue: number }) {
  return (
    <div className="phoneButtons-wrapper">
      <div className="price-wrapper">
        <span>TOTAL</span>
        <Price value={totalValue} />
      </div>
      <div className="buttons-grid">
        <CartButtonContinueShopping />
        <CartButtonPay />
      </div>
    </div>
  );
}

export default function CartPageClient() {
  const {
    items,
    totalItems,
    totalValue,
    removeItem,
    increaseItemQuantity,
    decreaseItemQuantity,
  } = useCart();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setIsMounted(true);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  if (!isMounted) {
    return (
      <section>
        <div className="totalItems">Cart (0)</div>
        <div className="bottom-space" />
      </section>
    );
  }

  return (
    <section className="cart-container">
      <div className="totalItems">Cart ({totalItems})</div>

      {totalItems ? (
        <div className="list-wrapper">
          {items.map((item) => (
            <CartListItem
              key={`${item.productId}-${item.storage}-${item.color}`}
              item={item}
              onRemove={(item) => {
                removeItem(item.productId, item.storage, item.color);
              }}
              onDecrease={(item) => {
                decreaseItemQuantity(item.productId, item.storage, item.color);
              }}
              onIncrease={(item) => {
                increaseItemQuantity(item.productId, item.storage, item.color);
              }}
            />
          ))}
        </div>
      ) : (
        <CartListEmpty />
      )}

      <div className="buttons-wrapper margenPrincipal">
        <div className="hidden md:block">
          <DesktopButtons totalValue={totalValue} />
        </div>

        <div className="md:hidden block">
          <PhoneButtons totalValue={totalValue} />
        </div>
      </div>

      <div className="bottom-space" />
    </section>
  );
}

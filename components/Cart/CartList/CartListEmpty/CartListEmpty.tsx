import Image from "next/image";
import "./css/CartListEmpty.css";
//----------------------------------------------------
export default function CartListEmpty() {
    return (
        <div className="cartListEmpty-container">
            <div className="cartListEmpty-image">
                <Image
                    src="/images/carrito.jpg"
                    alt="cart"
                    fill
                    className="object-contain"
                    sizes="20px"
                />
            </div>

            <div className="cartListEmpty-title">
                <span>TU CESTA ESTÁ VACÍA</span>
            </div>

            <p className="cartListEmpty-description">
                <span>Los artículos que añadas se mostrarán aquí</span>
            </p>
        </div>
    );
}
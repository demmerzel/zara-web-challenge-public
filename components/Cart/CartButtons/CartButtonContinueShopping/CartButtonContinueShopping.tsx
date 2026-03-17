import Link from "next/link";
import "./css/CartButtonContinueShopping.css"
//----------------------------------------------------
export default function CartButtonContinueShopping() {
    return (
        <Link href="/">
            <button className="button-continueShopping">
                Continue shopping
            </button>
        </Link>
    );
}

import { CartItem } from "@/types/product";
import "./css/CartButtonDecreaseIncrease.css"
//----------------------------------------------------
type Props = {
  item: CartItem;
  onDecrease: (item: CartItem) => void;
  onIncrease: (item: CartItem) => void;
};
//----------------------------------------------------
export default function CartButtonDecreaseIncrease({ item, onDecrease, onIncrease }: Props) {
    return (
        <div className="cartButtonDecreaseIncrease-container">
            <button
                type="button"
                onClick={() => onDecrease(item)}
                aria-label={`Reducir cantidad de ${item.name}`}
            >
                -
            </button>
            <span>{item.quantity}</span>
            <button
                type="button"
                onClick={() => onIncrease(item)}
                aria-label={`Aumentar cantidad de ${item.name}`}
            >
                +
            </button>
        </div>
    );
}
import { CartItem } from "@/types/product";
import "./css/CartButtonDelete.css"
//----------------------------------------------------
type Props = {
  item: CartItem;
  onRemove: (item: CartItem) => void;
};
//----------------------------------------------------
export default function CartButtonDelete({ item, onRemove }: Props) {
  return (
    <button
      type="button"
      onClick={() => onRemove(item)}
      className="cartButtonDelete"
    >
      Eliminar
    </button>
  );
}
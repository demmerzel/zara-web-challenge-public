import CartButtonDecreaseIncrease from "@/components/Cart/CartButtons/CartButtonDecreaseIncrease/CartButtonDecreaseIncrease";
import CartButtonDelete from "@/components/Cart/CartButtons/CartButtonDelete/CartButtonDelete";
import Price from "@/components/Common/Price/Price";
import { CartItem } from "@/types/product";
import Image from "next/image";
import "./css/CartListItem.css"
//----------------------------------------------------
type Props = {
    item: CartItem;
    onRemove: (item: CartItem) => void;
    onDecrease: (item: CartItem) => void;
    onIncrease: (item: CartItem) => void;
};
//----------------------------------------------------
export default function CartListItem({
    item,
    onRemove,
    onDecrease,
    onIncrease,
}: Props) {
    return (
        <div className="cartListItem-container">
            <div className="cartListItem-image">
                <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-contain object-right"
                    sizes="200px"
                    loading="eager"
                />
            </div>

            <div className="cartListItem-dataContainer">
                <div>
                    <h1>{item.name}</h1>
                    <h2>
                        {item.storage} | {item.color}
                    </h2>
                    <div className="mt-4">
                        <Price value={item.price * item.quantity} />
                    </div>
                </div>

                <div className="cartListItem-buttonsContainer">
                    <CartButtonDelete item={item} onRemove={onRemove} />
                    <CartButtonDecreaseIncrease item={item} onDecrease={onDecrease} onIncrease={onIncrease} />
                </div>
            </div>
        </div>
    );
}
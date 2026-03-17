import Link from "next/link";
import { Product } from "@/types/product";
import Image from "next/image";
import Price from "@/components/Common/Price/Price";
import "./css/PhoneListItem.css"
//----------------------------------------------------
type Props = {
  product: Product;
};
//----------------------------------------------------
export default function PhoneListItem({ product }: Props) {
  return (
    <Link href={`/Phone/${product.id}`} className="group" draggable={false}>
      <article className="phoneListItem-container">
        <div className="overlay" />
        <div className="image-container">
          <div className="image">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="180px"
              draggable={false}
            />
          </div>
        </div>

        <div className="data">
          <p className="brand">{product.brand}</p>
          <div className="namePrice">
            <p>{product.name}</p>
            <Price value={product.basePrice} />
          </div>
        </div>
      </article>
    </Link>
  );
}
import PhoneListItem from "../../PhoneListItem/PhoneListItem";
import DragScroll from "../../../Common/DragScroll";
import "./css/SimilarProductsLayer.css";
//----------------------------------------------------
type SimilarProduct = {
    id: string;
    brand: string;
    name: string;
    basePrice: number;
    imageUrl: string;
};

type Props = {
    options?: SimilarProduct[];
};
//----------------------------------------------------
export default function SimilarProductsLayer({ options }: Props) {
    // @@@ Indexamos para evitar valores repetidos


    const uniqueProducts = Array.from(
        new Map(options?.map((p) => [p.id, p])).values()
    );
    if (!options?.length) return null;

    return (
        <div className="similarProductsLayer-container">
            <h2 className="title">Similar items</h2>
            <DragScroll className="dragScroll horizontal-scroll">
                {uniqueProducts.map((product) => (
                    <PhoneListItem key={product.id} product={product} />
                ))}
            </DragScroll>
        </div>
    );
}
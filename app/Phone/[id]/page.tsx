import BackButton from "@/components/Common/BackButton/BackButton";
import { getProductById } from "@/lib/products";
import PhoneDetailView from "@/components/Phone/PhoneDetailView/PhoneDetailView/PhoneDetailView";
import "./css/phone.css";
//----------------------------------------------------
export const dynamic = "force-dynamic";

type Props = {
    params: Promise<{
        id: string;
    }>;
};
//----------------------------------------------------
export default async function PhoneDetail({ params }: Props) {
    const { id } = await params;
    const product = await getProductById(id);

    return (
        <div className="phonePage-wrapper">
            <BackButton />
            <div className="details-wrapper">
                <PhoneDetailView product={product} />
            </div>
        </div>
    );
}
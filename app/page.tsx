import { getProducts } from "@/lib/products";
import PhoneList from "../components/Phone/PhoneList/PhoneList";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();
  return (
    <PhoneList initialProducts={products.slice(0, 20)} />
  );
}

import { apiFetch } from "./api";
import {Product, ProductDetail} from "@/types/product"
//----------------------------------------------------
export async function getProducts(search?: string): Promise<Product[]> {
    
    // @@@ En caso de tener parametros de busqueda, los insertamos
    const products = await apiFetch<Product[]>("/products", {
        queryParams: search ? { search } : undefined,
    });

    // @@@ Indexamos para evitar valores repetidos
    const uniqueProducts = Array.from(
        new Map(products.map((p) => [p.id, p])).values()
    );

    // @@@ Mostramos los 20 primeros
    const first20 = uniqueProducts.slice(0, 20);

    return first20;
}


export async function getProductById(id: string): Promise<ProductDetail> {
    return apiFetch<ProductDetail>(`/products/${id}`);
}
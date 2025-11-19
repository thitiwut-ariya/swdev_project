import getProducts from "@/libs/products/getProducts";
import ProductClient from "@/components/ProductClient";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function ProductPage() {

    const products = await getProducts()
    const session = await getServerSession(authOptions)

    return (
        <ProductClient initialProducts={products} session={session} />
    );
}
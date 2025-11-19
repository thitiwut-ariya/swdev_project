import getProducts from "@/libs/products/getProducts";
import ProductClient from "@/components/ProductClient";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import getUser from "@/libs/authentication/getUser";
import { Suspense } from "react";
import { LinearProgress } from "@mui/material";

export default async function ProductPage() {

    const products = await getProducts()
    const session = await getServerSession(authOptions)
    if (!session) return (
        <Suspense fallback={<p className="text-xl text-center">Loading . . . <LinearProgress /></p>}>
            <ProductClient initialProducts={products} session={session} isAdmin={false} />
        </Suspense>
    );
    const user = await getUser(session?.user.token)

    return (
        <ProductClient initialProducts={products} session={session} isAdmin={user.data.role === "admin"} />
    );
}
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ProductDetailClient from "@/components/ProductDetailClient";
import getUser from "@/libs/authentication/getUser";
import getProductById from "@/libs/products/getProductById";
import { LinearProgress } from "@mui/material";
import { getServerSession } from "next-auth";
import { Suspense } from "react";

export default async function ProductDetailPage({ params }: { params: { pid: string } }) {

  const product = await getProductById(await params.pid)
  const session = await getServerSession(authOptions)
  console.log(session)
  if (!session) return (
    <Suspense fallback={<p className="text-xl text-center">Loading . . . <LinearProgress /></p>}>
      <ProductDetailClient product={product.data} isAdmin={false} isStaff={false} token={""} />
    </Suspense>
  );
  const user = await getUser(session?.user.token)

  return (
    <Suspense fallback={<p className="text-xl text-center">Loading . . . <LinearProgress /></p>}>
      <ProductDetailClient product={product.data} isAdmin={user.data.role === "admin"} isStaff={user.data.role === "staff"} token={session?.user.token} />
    </Suspense>
  );
}
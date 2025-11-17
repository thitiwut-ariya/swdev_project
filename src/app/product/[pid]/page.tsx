import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ProductDetailClient from "@/components/ProductDetailClient";
import getUser from "@/libs/authentication/getUser";
import getProductById from "@/libs/products/getProductById";
import { getServerSession } from "next-auth";

export default async function ProductDetailPage({ params }: { params: { pid: string } }) {

  const product = await getProductById(await params.pid)
  const session = await getServerSession(authOptions)
  if (!session) return <ProductDetailClient product={product.data} isAdmin={false} token={""} />;
  const user = await getUser(session?.user.token)

  return <ProductDetailClient product={product.data} isAdmin={user.data.role === "admin"} token={session?.user.token} />;
}
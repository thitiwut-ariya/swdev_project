import ProfileDetailClient from "@/components/ProfileDetailClient";
import getUser from "@/libs/authentication/getUser";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function UserPage() {

    const session = await getServerSession(authOptions)
    if (!session) redirect("/login");
    const user = await getUser(session?.user.token)
    console.log(user)

    return (
        <ProfileDetailClient name={user.data.name} email={user.data.email} tel={user.data.tel} role={user.data.role} />
    );
}
import RequestList from "@/components/RequestList";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function RequestsPage() {
    const session = await getServerSession(authOptions);
    if (!session) redirect("/login");
    const token = session?.user?.token || "";

    return (
        <main className="bg-slate-50 dark:bg-gray-900 mt-18 min-h-screen">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <RequestList token={token} />
            </div>
        </main>
    );
}

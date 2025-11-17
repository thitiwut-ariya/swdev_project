export default async function getUser(token: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/me`, {
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Get user failed with status ${response.status}`);
    }

    return await response.json()
}
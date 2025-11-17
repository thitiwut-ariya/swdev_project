export default async function getRequests(token: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/requests`, {
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Get requests failed with status ${response.status}`);
    }

    return await response.json()
}
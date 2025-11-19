export default async function createRequest(
    transactionType: string, 
    itemAmount: number,
    productId: string, 
    token: string,
    transactionDate?: string
) {
    // Use provided date or default to today in YYYY-MM-DD format
    const date = transactionDate || new Date().toISOString().split('T')[0];

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/requests`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            transactionDate: date,
            transactionType: transactionType,
            itemAmount: itemAmount,
            product_id: productId
        }),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Create request failed with status ${response.status}`);
    }

    return await response.json()
}
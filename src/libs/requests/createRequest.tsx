export default async function createRequest(transactionDate: string, transactionType: string, itemAmount: number,
    productId: string, token: string
) {

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/requests`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            transactionDate: transactionDate,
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
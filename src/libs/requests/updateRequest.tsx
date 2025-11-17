export default async function updateRequest(id: string, inputForm: {
    transactionDate: string, transactionType: string, itemAmount: number, productId: string
}, token: string
) {

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/requests/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            transactionDate: inputForm.transactionDate,
            transactionType: inputForm.transactionType,
            itemAmount: inputForm.itemAmount,
            product_id: inputForm.productId
        }),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Update request failed with status ${response.status}`);
    }

    return await response.json()
}
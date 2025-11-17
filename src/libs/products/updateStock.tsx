export default async function updateProduct(id: string, stockQuantity: number, token: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products/${id}/stock`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            stockQuantity: stockQuantity
        }),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Update stock failed with status ${response.status}`);
    }

    return await response.json()
}
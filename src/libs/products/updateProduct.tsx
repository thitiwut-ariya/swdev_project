export default async function updateProduct(id: string, inputForm: {
    name: string, sku: string, description: string, category: string, price: number,
    stockQuantity: number, unit: string, picture: string, isActive: boolean
}, token: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            name: inputForm.name,
            sku: inputForm.sku,
            description: inputForm.description,
            category: inputForm.category,
            price: inputForm.price,
            stockQuantity: inputForm.stockQuantity,
            unit: inputForm.unit,
            picture: inputForm.picture,
            isActive: inputForm.isActive
        }),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Update product failed with status ${response.status}`);
    }

    return await response.json()
}
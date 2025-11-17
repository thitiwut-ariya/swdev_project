export default async function getProductById(id: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products/${id}`)

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Get product by id failed with status ${response.status}`);
    }

    return await response.json()
}
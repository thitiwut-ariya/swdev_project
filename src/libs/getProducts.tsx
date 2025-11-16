export default async function getProducts() {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products`)

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || `Get products failed with status ${response.status}`);
    }

    return await response.json()
}
export default async function addProduct(inputForm: {
    name: string, sku: string, description: string, category: string, price: number,
    stockQuantity: number, unit: string, picture: string, isActive: boolean
}, token: string
) {
    const regexList = [
        /\/d\/([a-zA-Z0-9_-]+)/,            // .../d/FILE_ID/view
        /id=([a-zA-Z0-9_-]+)/,              // ...id=FILE_ID
        /\/file\/([a-zA-Z0-9_-]+)/          // .../file/FILE_ID
    ];

    for (const regex of regexList) {
        const match = inputForm.picture.match(regex);
        if (match && match[1]) {
            const fileId = match[1];
            inputForm.picture = `https://drive.google.com/uc?export=view&id=${fileId}`;
        }
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products`, {
        method: "POST",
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
        throw new Error(errorData?.message || `Add product failed with status ${response.status}`);
    }

    return await response.json()
}
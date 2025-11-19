export default async function userRegister(userName: string, userEmail: string, userTel: string, userRole: string, userPassword: string) {

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: userName,
            email: userEmail,
            tel: userTel,
            role: userRole,
            password: userPassword
        }),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        return {
            error: errorData?.message || errorData?.error || "Registration failed"
        };
    }

    return await response.json()
}
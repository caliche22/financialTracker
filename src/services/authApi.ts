import type { User } from "../types/userType";

type LoginPayload = {
    email: string;
    password: string;
};

type LoginResponse = {
    token: string;
    user: User;
};

const registeredUsers: { email: string; password: string }[] = [
    { email: "demo@finance.com", password: "123456" },
    { email: "carlos@finance.com", password: "password" },
];

export async function loginApi(payload: LoginPayload): Promise<LoginResponse> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const foundUser = registeredUsers.find(
                (u) => u.email === payload.email && u.password === payload.password
            );

            if (!foundUser) {
                reject(
                    new Error(
                        "Email o contraseña incorrectos. Si no tienes cuenta, contacta al administrador."
                    )
                );
                return;
            }

            const token = `fake-token-${foundUser.email}`;

            resolve({
                token,
                user: { email: foundUser.email },
            });
        }, 700);
    });
}

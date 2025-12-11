import { loginApi } from './authApi';

describe('authApi', () => {
    describe('loginApi', () => {
        it('should return token and user for valid credentials', async () => {
            const result = await loginApi({
                email: 'demo@finance.com',
                password: '123456'
            });

            expect(result).toHaveProperty('token');
            expect(result).toHaveProperty('user');
            expect(result.user.email).toBe('demo@finance.com');
            expect(typeof result.token).toBe('string');
            expect(result.token).toContain('fake-token');
        });

        it('should reject with invalid email', async () => {
            await expect(loginApi({
                email: 'invalid@example.com',
                password: '123456'
            })).rejects.toThrow('Email o contraseña incorrectos');
        });

        it('should reject with invalid password', async () => {
            await expect(loginApi({
                email: 'demo@finance.com',
                password: 'wrong-password'
            })).rejects.toThrow('Email o contraseña incorrectos');
        });

        it('should work with different registered users', async () => {
            const result1 = await loginApi({
                email: 'demo@finance.com',
                password: '123456'
            });

            const result2 = await loginApi({
                email: 'carlos@finance.com',
                password: 'password'
            });

            expect(result1.user.email).toBe('demo@finance.com');
            expect(result2.user.email).toBe('carlos@finance.com');
            expect(result1.token).not.toBe(result2.token);
        });

        it('should simulate async behavior', async () => {
            const startTime = Date.now();
            await loginApi({ email: 'demo@finance.com', password: '123456' });
            const endTime = Date.now();

            // Should take at least 700ms (simulated delay)
            expect(endTime - startTime).toBeGreaterThanOrEqual(700);
        });
    });
});

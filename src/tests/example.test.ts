import { describe, it, expect } from 'vitest';

// describe('My first test', () => {
//     it('Проверяя сложение двух чисел', () => {
//         expect(2 + 2).toBe(4)
//     })
// })

// const balance = 12500;
// describe('Balance', () => {
//     it('Testing balance', () => {
//         expect(balance).toBe(4000);
//     })
// })

function getDiscount(price: number) {
    if (price < 0) {
        throw new Error('Price cannot be negative!')
    }

    return price * 0.9
}
describe('Testing discount', () => {
    it('Testing discount', () => {
        expect(getDiscount(1000)).toBe(900);
    });

    it('Testing zero for a zero price', () => {
        expect(getDiscount(0)).toBe(0);
    });

    it('Testing error for a negative price', () => {
        expect(() => getDiscount(-1000)).toThrow('Price cannot be negative!')
    })
})

import { describe, it, expect } from 'vitest';
import type { CartItem } from '../../Context/Context';

function addToCart(cart: CartItem[], id: number) {
    const foundItem = cart.find((item) => item.id === id);
    if (foundItem) {
        return cart.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    } else {
        return [...cart, { id, quantity: 1 }]
    }
}

describe('Testing a cart', () => {
    it('Testing reward number to cart', () => {
        expect(addToCart([], 5)).toEqual([{id: 5, quantity: 1}]);
    })

    it('Adding an existing reward to cart', () => {
        const cart = [{ id: 5, quantity: 1 }];
        expect(addToCart(cart, 5)).toEqual([{id: 5, quantity: 2}]);
    })

    it('Testing the immutability of the array', () => {
        const cart = [{ id: 5, quantity: 1 }];
        addToCart(cart, 5);
        expect(cart).toEqual([{id: 5, quantity: 1}]);
    })

    it('Testing the immutability of the array test-2', () => {
        const cart = [{ id: 5, quantity: 1 }];
        const updatedCart = addToCart(cart, 5);
        expect(updatedCart).not.toBe(cart);
    })

    it('Increase a number of an existing reward if the cart', () => {
        const cart = [{ id: 5, quantity: 1}, { id: 8, quantity: 1 }];
        const increasedCart = addToCart(cart, 5);
        expect(increasedCart).toEqual([{id: 5, quantity: 2}, {id: 8, quantity: 1}]);
    })
});

function removeFromCart(cart: CartItem[], id: number) {
    const existingReward = cart.find((item) => item.id === id);
    if (existingReward) {
        if (existingReward.quantity > 1) {
            return cart.map((item) => item.id === id ? {...item, quantity: item.quantity - 1} : item);
        } else {
            return cart.filter((item) => item.id !== id);
        }
    } else {
        return cart;
    }
}

describe('Testing the removal of a reward from the cart', () => {
    it('Remove any reward with a quantity > 1', () => {
        const cart = [{ id: 2, quantity: 4 }];
        expect(removeFromCart(cart, 2)).toEqual([{id: 2, quantity: 3}]);
    })

    it('Remove the last item from the cart', () => {
        const cart = [{ id: 3, quantity: 1 }];
        expect(removeFromCart(cart, 3)).toEqual([]);
    })

    it('Removing non-existent reward from cart', () => {
        const cart = [{ id: 6, quantity: 1 }];
        expect(removeFromCart(cart, 1)).toEqual([{id: 6, quantity: 1}]);
    })

    it('Testing the immutability of the array', () => {
        const cart = [{ id: 4, quantity: 1 }];
        const updatedCart = removeFromCart(cart, 4);
        expect(updatedCart).not.toBe(cart);
        expect(cart).toEqual([{id: 4, quantity: 1}]);
    })
})
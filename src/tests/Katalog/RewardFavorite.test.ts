import { describe, it, expect } from "vitest";

function switchFavorite(favorite: number[], id: number) {
    if (favorite.includes(id)) {
        return favorite.filter((item) => item !== id);
    } else {
        return [...favorite, id]
    }
}

describe('Testing a favorite', () => {
    it('Trying to add the reward to favorite', () => {
        expect(switchFavorite([], 5)).toEqual([5]);
    })

    it('Trying to remove the reward favorite', () => {
        const favorite = [8]
        expect(switchFavorite(favorite, 8)).toEqual([]);
    })

    it('Trying to remove one reward from several', () => {
        const favorite = [7, 12, 49, 17, 8, 25, 4, 33, 59];
        expect(switchFavorite(favorite, 49)).toEqual([7, 12, 17, 8, 25, 4, 33, 59]);
    })

    it('Testing the immutability of the favorite array', () => {
        const favorite = [8, 16];
        const newFavorite = switchFavorite(favorite, 8);
        expect(newFavorite).not.toBe(favorite);
        expect(favorite).toEqual([8, 16]);
    })

    it('Trying to remove an existing reward to favorite', () => {
        const favorite = [1, 3, 7];
        expect(switchFavorite(favorite, 3)).toEqual([1, 7]);
    })
})
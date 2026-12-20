import { expect, test, afterEach } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { RewardsList } from "../../pages/Katalog/RewardsList/RewardsList";
import { Context, type CartItem } from "../../Context/Context";
import { useState, type ContextType } from "react";
import type { Reward } from "../../types/reward";
import userEvent from "@testing-library/user-event";
import { RewardPage } from "../../pages/RewardPage/RewardPage";

afterEach(() => {
    cleanup();
});

const rewards: Reward[] = [
    { 
        id: 1, 
        title: "Смарт-часы", 
        image: "/watch.png",
        availability: "3 шт",
        descr: "Lorem ipsum dolor sit amet",
        price: 3100,
        category: ["electronics"]
    },
    {
        id: 2,
        title: "Учебник по React",
        image: "/react-book.png",
        availability: "больше 10 шт",
        descr: "Lorem ipsum dolor sit amet",
        price: 2300,
        category: ["books"]
    },
    {
        id: 3,
        title: "Кофе-машина",
        image: "/kofe-machine.jpg",
        availability: "4 шт",
        descr: "Lorem ipsum dolor sit amet",
        price: 1500,
        category: ["home"]
    },
    {
        id: 4,
        title: "Сертификат Озон 5000р",
        image: "/sertifikat.gif",
        availability: "больше 10 шт",
        descr: "Lorem ipsum dolor sit amet",
        price: 4200,
        category: ["certificates"]
    },
    {
        id: 5,
        title: "iPhone 13",
        image: "/iFone.gif",
        availability: "2 шт",
        descr: "Lorem ipsum dolor sit amet",
        price: 5700,
        category: ["electronics"]
    },
    {
        id: 6,
        title: "Сертификат Пятёрочки",
        image: "/pyatyoročka.gif",
        availability: "больше 10 шт",
        descr: "Lorem ipsum dolor sit amet",
        price: 6200,
        category: ["certificates"]
    }
]

function TestWrapper() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [favorite, setFavorite] = useState<number[]>([]);

    function handleAdd(id: number) {
        const reward = rewards.find((item) => item.id === id);
        if (!reward) return;

        setCart((prevCart) => {
            const existingReward = prevCart.find((item) => item.id === id);
            if (existingReward) {
                return prevCart.map((item) => item.id === id ? {...item, quantity: item.quantity + 1} : item)
            } else {
                return [...prevCart, {...reward, quantity: 1}]
            }
        })
    }

    const handleFavorite = (id: number) => {
        const reward = rewards.find((item) => item.id === id);
        if (!reward) return
        setFavorite(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
    }

    const removeFromCart = (id: number) => {
        setCart((prevCart) => {
            const reward = cart.find((item) => item.id === id);
            if (!reward) return prevCart;

            if (reward) {
                if (reward.quantity > 1) {
                    return cart.map((item) => item.id === id ? {...item, quantity: item.quantity - 1} : item);
                } else {
                    return cart.filter((item) => item.id !== id);
                }
            } else {
                return cart;
            }
        })
    }

    const mockKontekst = {
        cart,
        favorite,
        handleAdd,
        handleFavorite,
        removeFromCart
    }

    return (
        <MemoryRouter initialEntries={['/loyalty']}>
            <Context.Provider value={mockKontekst as unknown as ContextType<typeof Context>}>
                <Routes>
                    <Route path="/loyalty" element={<RewardsList 
                                                        category="all" 
                                                        rewards={rewards}
                                                        sort="default"
                                                        search="" />} />
                    <Route path="/loyalty/rewards/:id" element={<RewardPage></RewardPage>} />
                </Routes>
                <pre data-testid="cart-test">{JSON.stringify(cart, null, 2)}</pre>
                <pre data-testid="favorite-test">{JSON.stringify(favorite, null, 2)}</pre>
            </Context.Provider>
        </MemoryRouter>
    )
}

test('trying to add or remove a reward from cart', async () => {
    render(<TestWrapper />);

    const title = screen.getByText("Учебник по React");
    const kard = title.closest('li');

    const user = userEvent.setup();
    const cartBtn = within(kard!).getByRole('button', { name: "Добавить в корзину" });

    await user.click(cartBtn);
    let cart = JSON.parse(screen.getByTestId("cart-test").textContent!);
    expect(screen.getByTestId("cart-test")).toHaveTextContent("Учебник по React");
    expect(cart.find((item: CartItem) => item.id === 2)).toHaveProperty('quantity', 1);

    await user.click(cartBtn);
    const plusBtn = within(kard!).getByRole('button', { name: "+" });

    await user.click(plusBtn);
    cart = JSON.parse(screen.getByTestId("cart-test").textContent!);
    expect(cart.find((item: CartItem) => item.id === 2)).toHaveProperty('quantity', 2);

    const minusBtn = within(kard!).getByRole('button', { name: "-" });
    await user.click(minusBtn);
    cart = JSON.parse(screen.getByTestId("cart-test").textContent!);
    expect(cart.find((item: CartItem) => item.id === 2)).toHaveProperty('quantity', 1)
});

test('trying to add or remove a reward from favorite', async () => {
    render(<TestWrapper />);

    const title = screen.getByText("Учебник по React");
    const kard = title.closest('li');

    const user = userEvent.setup();
    const favBtn = within(kard!).getByRole('button', { name: "Добавить в избранное" });

    await user.click(favBtn);
    let favorite = JSON.parse(screen.getByTestId("favorite-test").textContent!);
    expect(favorite).toContain(2);

    await user.click(favBtn);
    favorite = JSON.parse(screen.getByTestId("favorite-test").textContent!);
    expect(favorite).not.toContain(2);
});

test('go to the reward page via the link', async () => {
    render(<TestWrapper />);

    const title = screen.getByText("Учебник по React");
    const kard = title.closest('li');

    const user = userEvent.setup();
    const kardLink = within(kard!).getByRole('link', { name: /Учебник по React/i });

    await user.click(kardLink);
    expect(screen.getByRole('button', { name: "Получить награду" })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: "Добавить в корзину" })).toBeInTheDocument();
});
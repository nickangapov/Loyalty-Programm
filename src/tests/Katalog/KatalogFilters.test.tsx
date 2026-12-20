import { expect, test, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { RewardsList } from "../../pages/Katalog/RewardsList/RewardsList";
import { Context } from "../../Context/Context";
import { type ContextType } from "react";
import type { Reward } from "../../types/reward";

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

const mockKontekst = {
    cart: [],
    favorite: [],
    handleAdd: vi.fn(),
    handleFavorite: vi.fn(),
    removeFromCart: vi.fn()
}

type TestWrapperProps = {
    category?: string,
    sort?: string,
    search?: string,
    cart?: [],
    favorite?: []
}

function TestWrapper({ category="all", sort="default", search="" }: TestWrapperProps) {
    return (
        <MemoryRouter>
            <Context.Provider value={mockKontekst as unknown as ContextType<typeof Context>}>
                <RewardsList
                    category={category}
                    sort={sort}
                    rewards={rewards}
                    search={search}
                />
            </Context.Provider>
        </MemoryRouter>
    );
}

test('shows only rewards that match the search query', () => {
    render(<TestWrapper search="Учебник по React" />);

    expect(screen.queryByText("Смарт-часы")).not.toBeInTheDocument();
    expect(screen.getByText("Учебник по React")).toBeInTheDocument();
    expect(screen.queryByText("Кофе-машина")).not.toBeInTheDocument();
    expect(screen.queryByText("Сертификат Озон 5000р")).not.toBeInTheDocument();
    expect(screen.queryByText("iPhone 13")).not.toBeInTheDocument();
    expect(screen.queryByText("Сертификат Пятёрочки")).not.toBeInTheDocument();
});

test('shows only rewards the match the category', () => {
    render (<TestWrapper category="certificates" />);

    expect(screen.queryByText("Смарт-часы")).not.toBeInTheDocument();
    expect(screen.queryByText("Учебник по React")).not.toBeInTheDocument();
    expect(screen.queryByText("Кофе-машина")).not.toBeInTheDocument();
    expect(screen.getByText("Сертификат Озон 5000р")).toBeInTheDocument();
    expect(screen.queryByText("iPhone 13")).not.toBeInTheDocument();
    expect(screen.getByText("Сертификат Пятёрочки")).toBeInTheDocument();
});

test('shows rewards sorted by default', () => {
    render(<TestWrapper sort="default" />);

    const kards = screen.getAllByRole('listitem');
    const titles = kards.map((item) => {
        return item.querySelector('.reward__name')?.textContent;
    });

    expect(titles).toEqual([
        "Смарт-часы",
        "Учебник по React",
        "Кофе-машина",
        "Сертификат Озон 5000р",
        "iPhone 13",
        "Сертификат Пятёрочки"
    ]);
});

test('shows rewards sorted by asc', () => {
    render(<TestWrapper sort="asc" />);

    const kards = screen.getAllByRole('listitem');
    const titles = kards.map((item) => {
        return item.querySelector('.reward__name')?.textContent;
    });

    expect(titles).toEqual([    
        "Кофе-машина",
        "Учебник по React",
        "Смарт-часы",
        "Сертификат Озон 5000р",
        "iPhone 13",
        "Сертификат Пятёрочки"
    ]);
});

test('testing a few filters at the same time', () => {
    render(<TestWrapper category="certificates" search="Сертификат" sort="asc" />);

    const kards = screen.getAllByRole('listitem');
    const titles = kards.map((item) => {
        return item.querySelector('.reward__name')?.textContent;
    });

    expect(titles).toEqual([
        "Сертификат Озон 5000р",
        "Сертификат Пятёрочки"
    ]);

    expect(screen.queryByText("Смарт-часы")).not.toBeInTheDocument();
    expect(screen.queryByText("Учебник по React")).not.toBeInTheDocument();
    expect(screen.queryByText("Кофе-машина")).not.toBeInTheDocument();
    expect(screen.getByText("Сертификат Озон 5000р")).toBeInTheDocument();
    expect(screen.queryByText("iPhone 13")).not.toBeInTheDocument();
    expect(screen.getByText("Сертификат Пятёрочки")).toBeInTheDocument();
});
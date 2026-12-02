export const mockOperations = [
    {
        id: 1,
        title: "Название начисления",
        time: "12.05.2025 15:30",
        balance: "+500 баллов"
    },
    {
        id: 2,
        title: "Название начисления",
        time: "12.05.2025 15:30",
        balance: "+200 баллов"
    },
    {
        id: 3,
        title: "Название списания",
        time: "12.05.2025 15:30",
        balance: "-3 000 баллов"
    },
    {
        id: 4,
        title: "Название начисления",
        time: "12.05.2025 15:30",
        balance: "+500 баллов"
    },
    {
        id: 5,
        title: "Название начисления",
        time: "12.05.2025 15:30",
        balance: "+400 баллов"
    },
    {
        id: 6,
        title: "Название начисления",
        time: "12.05.2025 15:30",
        balance: "+400 баллов"
    }
]

export function getOps(): Promise<typeof mockOperations> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(mockOperations);
            reject(new Error("Failed to load operations history"));
        }, 3000)
    })
}
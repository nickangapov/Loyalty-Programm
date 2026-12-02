export const applications = [
    {
        id: 1,
        title: "Сертификат Ozon 5000р",
        descr: "Заявка на получение награды передана в платфopму",
        date: "26 авг., 13:39",
        dateValue: "2026-08-26T13:39:00",
        isDone: "создана",
        status: "запланирована"
    },
    {
        id: 2,
        title: "Кофе-машина",
        descr: "Заявка на получение награды передана в платфopму",
        date: "23 авг., 13:39",
        dateValue: "2026-08-23T13:39:00",
        isDone: "создана",
        status: "запланирована"
    },
    {
        id: 3,
        title: "Внешний аккумулятор",
        descr: "Заявка на получение награды передана в платфopму",
        date: "19 авг., 13:39",
        dateValue: "2026-08-19T13:39:00",
        isDone: "создана",
        status: "активна"
    },
    {
        id: 4,
        title: "Беспроводные наушники",
        descr: "Заявка на получение награды передана в платфopму",
        date: "13 авг., 11:53",
        dateValue: "2026-08-13T11:53:00",
        isDone: "создана",
        status: "активна"
    },
    {
        id: 5,
        title: "Сертификат Ozon 5000₽",
        descr: "Заявка на получение награды передана в платфopму",
        date: "30 июл., 11:53",
        dateValue: "2026-07-30T11:53:00",
        isDone: "создана",
        status: "завершена"
    },
    {
        id: 6,
        title: "Умная колонка",
        descr: "Заявка на получение награды передана в платфopму",
        date: "25 июл., 11:53",
        dateValue: "2026-07-25T11:53:00",
        isDone: "создана",
        status: "завершена"
    }
]

export function getApplications(): Promise<typeof applications> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(applications);
            reject(new Error("Данные не получены"))
        }, 2000)
    })
}
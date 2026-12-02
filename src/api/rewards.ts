import firstImg from '../assets/rewards/1.png';
import secondImg from '../assets/rewards/2.png';
import thirdImg from '../assets/rewards/3.png';
import fourthImg from '../assets/rewards/4.png';
import fifthImg from '../assets/rewards/5.png';
import sixthImg from '../assets/rewards/6.png';
import seventhImg from '../assets/rewards/7.png';
import eigthImg from '../assets/rewards/8.png';
import ninthImg from '../assets/rewards/9.png'

export const mockRewards = [
    {
        id: 1,
        image: firstImg,
        availability: "12 шт",
        title: "Беспроводные наушники",
        descr: "Отличный звук и комфорт на каждый день. Шумоподавление, до 30 часов работы аккумулятора.",
        describe: "Беспроводные наушники с активным шумоподавлением созданы для тех, кто ценит качественный звук и комфорт. Подходят для работы, учёбы и путешествий. Наушники могут работать до 30 часов без подзарядки. Имеют подключение по Bluetooth 5.3. Встроенный микрофон для разговоров.",
        price: 5000,
        link: "подробнее",
        category: ["electronics"],
        class: "Аксессуары, электроника",
        artikul: "WH-112",
    },
    {
        id: 2,
        image: secondImg,
        availability: "7 шт",
        title: "Смарт-часы",
        descr: "Помогают следить за активностью, сном и важными уведомлениями.",
        describe: "Смарт-часы создана для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 7000,
        link: "подробнее",
        category: ["electronics"],
        class: "Аксессуары, электроника",
        artikul: "SW-208"
    },
    {
        id: 3,
        image: thirdImg,
        availability: "3 шт",
        title: "Кофе-машина",
        descr: "Помогает начать утро с правильного настроя.",
        describe: "Кофе-машина создана для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 15000,
        link: "подробнее",
        category: ["home"],
        class: "Дом и уют",
        artikul: "CM-015"
    },
    {
        id: 4,
        image: fourthImg,
        availability: "больше 20 шт",
        title: "Сертификат Ozon 5000р ",
        descr: "Отличный подарок для родных и близких...",
        describe: "Отличный подарок для покупок в любимом маркетплейсе.",
        price: 5000,
        link: "подробнее",
        category: ["certificates"],
        class: "Сертификаты",
        artikul: "OZ-5000"
    },
    {
        id: 5,
        image: fifthImg,
        availability: "15 шт",
        title: "Фитнес-браслет",
        descr: "Помогает контролировать вашу активность и здоровье...",
        describe: "Фитнес-браслет создан для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 3000,
        link: "подробнее",
        category: ["sport"],
        class: "Спорт и отдых",
        artikul: "FB-300",
    },
    {
        id: 6,
        image: sixthImg,
        availability: "20 шт",
        title: "Внешний аккумулятор",
        descr: "Отличный помощник в заряде ваших устройств",
        describe: "Внешний аккумулятор создан для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 2500,
        link: "подробнее",
        category: ["electronics"],
        class: "Электроника, аксессуары",
        artikul: "PB-250"
    },
    {
        id: 7,
        image: seventhImg,
        availability: "5 шт",
        title: "Умная колонка",
        descr: "Помощник в подборе музыки и ответов на любой вопрос.",
        describe: "Умная колонка создана для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 6000,
        link: "подробнее",
        category: ["electronics"],
        class: "Электроника",
        artikul: "SP-600"
    },
    {
        id: 8,
        image: eigthImg,
        availability: "больше 20 шт",
        title: "Сертификат 3000р",
        descr: "Отличный подарок для родных и близких",
        describe: "Сертификат 3000р создан для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 3000,
        link: "подробнее",
        category: ["certificates"],
        class: "Сертификаты",
        artikul: "LT-3000"
    },
    {
        id: 9,
        image: ninthImg,
        availability: "9 шт",
        title: "Книга по React",
        descr: "Отличный подарок для родных и близких",
        describe: "Сертификат 3000р создан для тех, кто ценит качество и комфорт. Подходит для работы, отдыха и повседневных задач.",
        price: 3000,
        link: "подробнее",
        category: ["books"],
        class: "Книги",
        artikul: "WQ-1080"
    }
]

export function getRewards(): Promise<typeof mockRewards> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(mockRewards);
            reject(new Error("Данные не получены"));
        }, 2000);
    });
}
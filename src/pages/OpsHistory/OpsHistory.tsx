import './OpsHistory.css';
import { SelectKategory } from './Filters/SelectKategory';
import { SelectPeriod } from './Filters/SelectPeriod';
import { SelectSumma } from './Filters/SelectSumma';
import { Aside } from '../../components/Aside/Aside';
import Plus from '../../assets/ikons/plus.svg';
import Minus from '../../assets/ikons/minus.svg';
import { useContext, useState } from 'react';
import { Context, type OperationHistory } from '../../Context/Context';
import { Link, NavLink, useFetcher, useParams } from 'react-router-dom';
import Warning from '../../assets/ikons/!.svg'

export function OpsHistory() {
    const { history } = useContext(Context);
    // Состояние выбранных фильтров
    const [category, setCategory] = useState("all");
    const [period, setPeriod] = useState("all");
    const [summa, setSumma] = useState("all");
    // Получаем номер страницы из URL
    const { page } = useParams();

    // Фильтруем операции по типу: начисление или списание
    let filteredH: OperationHistory[] = history;
    if (category === "all") {
        filteredH = history;
    }
    if (category === "accrual") {
        filteredH = history.filter((item) => item.points > 0);
    }
    if (category === "debit") {
        filteredH = history.filter((item) => item.points < 0)
    }

    // Переводим номер страницы из URL из строки в число
    const сurrentPage = Number(page);

    // Получаем настоящую дату
    const now = Date.now();
    const day = 1000 * 60 * 60 * 24;
    // Получаем начало текущего дня
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startofday = today.getTime();
    // Вычисляем границы периодов
    const lastweek = now - day * 7;
    const lastthirty = now - day * 30;
    const lastninety = now - day * 90;

    // Фильтруем операции по выбранному периоду
    let filteredDate = filteredH;
    switch (period) {
        case "today":
            filteredDate = filteredH.filter((item) => item.createdAt >= startofday);
            break;
        case "lastweek":
            filteredDate = filteredH.filter((item) => item.createdAt >= lastweek);
            break;
        case "lastthirty":
            filteredDate = filteredH.filter((item) => item.createdAt >= lastthirty);
            break;
        case "lastninety":
            filteredDate = filteredH.filter((item) => item.createdAt >= lastninety);
            break;
        default:
            break
    }

    // Фильтруем операции по количеству баллов
    let filteredPrice = filteredDate;
    switch(summa) {
        case "upTo500":
            filteredPrice = filteredDate.filter((item) => item.points <= 500);
            break;
        case "501to3000":
            filteredPrice = filteredDate.filter((item) => item.points > 500 && item.points <= 3000);
            break;
        case "from3000":
            filteredPrice = filteredDate.filter((item) => item.points >= 3000);
            break;
        default:
            break;
    }

    // Форматируем дату для отображения в таблице
    function DateNow(createdAt: number) {
        return new Intl.DateTimeFormat("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(new Date(createdAt));
    }

    // Сбрасываем все фильтры
    function handleReset(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        setCategory("all");
        setPeriod("all");
        setSumma("all")
    }

    // Настройки пагинации
    const itemsPerPage = 6;
    const totalPages = Math.ceil(filteredPrice.length / itemsPerPage);
    // Определяем, какие элементы показать на текущей странице
    const start = (сurrentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const currentItem = filteredPrice.slice(start, end);
    // Создаём массив номеров страниц
    const pages = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <main className='operation__history'>
            <Aside />
            <div className="container">
                <header>
                <nav>
                    <ul className="breadcrumbs">
                        <li className='breadcrumbs__item'>
                            <a href="" className="breadcrumbs__link">
                            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.5 6.76484H1H0.5ZM0.5 11.4649H0H0.5ZM11.4615 12.375V11.875V11.875V12.375ZM1.41346 12.375V12.875H1.41346L1.41346 12.375ZM12.375 6.76486H11.875V6.76486H12.375ZM12.375 11.4649H12.875V11.4649H12.375ZM11.8916 5.53152L11.5246 5.871V5.871L11.8916 5.53152ZM7.78106 1.0868L7.41398 1.42628V1.42628L7.78106 1.0868ZM5.09394 1.08679L5.46102 1.42628V1.42628L5.09394 1.08679ZM0.983366 5.53149L0.616285 5.192H0.616285L0.983366 5.53149ZM4.61058 7.82465H5.11058V7.82465H4.61058ZM4.61058 11.92H4.11058V11.92H4.61058ZM7.80769 12.375V11.875V11.875V12.375ZM5.06731 12.375V12.875V12.875V12.375ZM8.26442 7.82466H8.76442V7.82466H8.26442ZM8.26442 11.92H7.76442V11.92H8.26442ZM7.80769 7.36962L7.80769 7.86962L7.80769 7.36962ZM5.06731 7.36962L5.06731 7.86962H5.06731L5.06731 7.36962ZM0.5 6.76484H2.08616e-07L0 11.4649H0.5H1L1 6.76484H0.5ZM11.4615 12.375V11.875L1.41346 11.875L1.41346 12.375L1.41346 12.875L11.4615 12.875V12.375ZM12.375 6.76486H11.875V11.4649H12.375H12.875V6.76486H12.375ZM11.8916 5.53152L12.2587 5.19203L8.14814 0.747311L7.78106 1.0868L7.41398 1.42628L11.5246 5.871L11.8916 5.53152ZM5.09394 1.08679L4.72686 0.747306L0.616285 5.192L0.983366 5.53149L1.35045 5.87098L5.46102 1.42628L5.09394 1.08679ZM7.78106 1.0868L8.14814 0.747311C7.22664 -0.2491 5.64837 -0.249105 4.72686 0.747306L5.09394 1.08679L5.46102 1.42628C5.98667 0.857906 6.88833 0.857907 7.41398 1.42628L7.78106 1.0868ZM12.375 6.76486H12.875C12.875 6.18177 12.6548 5.62033 12.2587 5.19203L11.8916 5.53152L11.5246 5.871C11.7501 6.11486 11.875 6.43396 11.875 6.76486H12.375ZM0.5 6.76484H1C1 6.43394 1.12492 6.11484 1.35045 5.87098L0.983366 5.53149L0.616285 5.192C0.220176 5.62031 2.38419e-07 6.18175 2.08616e-07 6.76484H0.5ZM0.5 11.4649H0C-5.96046e-08 12.2454 0.634583 12.875 1.41346 12.875V12.375V11.875C1.18336 11.875 1 11.6897 1 11.4649H0.5ZM11.4615 12.375V12.875C12.2404 12.875 12.875 12.2454 12.875 11.4649H12.375H11.875C11.875 11.6897 11.6916 11.875 11.4615 11.875V12.375ZM4.61058 7.82465H4.11058L4.11058 11.92H4.61058H5.11058V7.82465H4.61058ZM7.80769 12.375V11.875H5.06731V12.375V12.875H7.80769V12.375ZM8.26442 7.82466H7.76442L7.76442 11.92H8.26442H8.76442V7.82466H8.26442ZM7.80769 7.36962L7.8077 6.86962L5.06731 6.86962L5.06731 7.36962L5.06731 7.86962L7.80769 7.86962L7.80769 7.36962ZM8.26442 7.82466H8.76442C8.76442 7.29546 8.33433 6.86963 7.8077 6.86962L7.80769 7.36962L7.80769 7.86962C7.78555 7.86962 7.76442 7.85125 7.76442 7.82466H8.26442ZM4.61058 7.82465H5.11058C5.11058 7.85124 5.08945 7.86962 5.06731 7.86962L5.06731 7.36962L5.06731 6.86962C4.54068 6.86961 4.11058 7.29545 4.11058 7.82465H4.61058ZM4.61058 11.92H4.11058C4.11058 12.4492 4.54068 12.875 5.06731 12.875V12.375L5.06731 11.875C5.08945 11.875 5.11058 11.8934 5.11058 11.92H4.61058ZM7.80769 12.375V12.875C8.33433 12.875 8.76442 12.4492 8.76442 11.92H8.26442H7.76442C7.76442 11.8934 7.78555 11.875 7.80769 11.875V12.375Z" fill="#767A7F"/>
                            </svg>
                            </a>
                        </li>
                        <svg width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.499843 2.69512C0.22375 2.69517 -2.47002e-05 2.91911 2.82384e-05 3.1953C8.1177e-05 3.47149 0.223942 3.69535 0.500035 3.69529L0.499939 3.1952L0.499843 2.69512ZM10.4981 3.19328L10.8516 3.5469C11.0469 3.3516 11.0469 3.03496 10.8516 2.83967L10.4981 3.19328ZM8.15982 0.146896C7.96459 -0.0484013 7.64807 -0.0484011 7.45284 0.146896C7.25761 0.342193 7.25761 0.658832 7.45284 0.854129L7.80633 0.500512L8.15982 0.146896ZM7.45284 5.53247C7.25761 5.72776 7.25761 6.0444 7.45284 6.2397C7.64807 6.43499 7.9646 6.43499 8.15982 6.23969L7.80633 5.88608L7.45284 5.53247ZM0.499939 3.1952L0.500035 3.69529L10.4982 3.69337L10.4981 3.19328L10.498 2.69319L0.499843 2.69512L0.499939 3.1952ZM7.80633 0.500512L7.45284 0.854129L10.1447 3.5469L10.4981 3.19328L10.8516 2.83967L8.15982 0.146896L7.80633 0.500512ZM10.4981 3.19328L10.1447 2.83967L7.45284 5.53247L7.80633 5.88608L8.15982 6.23969L10.8516 3.5469L10.4981 3.19328Z" fill="#767A7F"/>
                        </svg>
                        <li className='breadcrumbs__item'><a href="" className="breadcrumbs__link">Главная</a></li>
                        <svg width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.499843 2.69512C0.22375 2.69517 -2.47002e-05 2.91911 2.82384e-05 3.1953C8.1177e-05 3.47149 0.223942 3.69535 0.500035 3.69529L0.499939 3.1952L0.499843 2.69512ZM10.4981 3.19328L10.8516 3.5469C11.0469 3.3516 11.0469 3.03496 10.8516 2.83967L10.4981 3.19328ZM8.15982 0.146896C7.96459 -0.0484013 7.64807 -0.0484011 7.45284 0.146896C7.25761 0.342193 7.25761 0.658832 7.45284 0.854129L7.80633 0.500512L8.15982 0.146896ZM7.45284 5.53247C7.25761 5.72776 7.25761 6.0444 7.45284 6.2397C7.64807 6.43499 7.9646 6.43499 8.15982 6.23969L7.80633 5.88608L7.45284 5.53247ZM0.499939 3.1952L0.500035 3.69529L10.4982 3.69337L10.4981 3.19328L10.498 2.69319L0.499843 2.69512L0.499939 3.1952ZM7.80633 0.500512L7.45284 0.854129L10.1447 3.5469L10.4981 3.19328L10.8516 2.83967L8.15982 0.146896L7.80633 0.500512ZM10.4981 3.19328L10.1447 2.83967L7.45284 5.53247L7.80633 5.88608L8.15982 6.23969L10.8516 3.5469L10.4981 3.19328Z" fill="#767A7F"/>
                        </svg>
                        <li className='breadcrumbs__item'>
                            <Link to='/loyalty' className='breadcrumbs__link'>Программа лояльности</Link>
                        </li>
                        <svg width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.499843 2.69512C0.22375 2.69517 -2.47002e-05 2.91911 2.82384e-05 3.1953C8.1177e-05 3.47149 0.223942 3.69535 0.500035 3.69529L0.499939 3.1952L0.499843 2.69512ZM10.4981 3.19328L10.8516 3.5469C11.0469 3.3516 11.0469 3.03496 10.8516 2.83967L10.4981 3.19328ZM8.15982 0.146896C7.96459 -0.0484013 7.64807 -0.0484011 7.45284 0.146896C7.25761 0.342193 7.25761 0.658832 7.45284 0.854129L7.80633 0.500512L8.15982 0.146896ZM7.45284 5.53247C7.25761 5.72776 7.25761 6.0444 7.45284 6.2397C7.64807 6.43499 7.9646 6.43499 8.15982 6.23969L7.80633 5.88608L7.45284 5.53247ZM0.499939 3.1952L0.500035 3.69529L10.4982 3.69337L10.4981 3.19328L10.498 2.69319L0.499843 2.69512L0.499939 3.1952ZM7.80633 0.500512L7.45284 0.854129L10.1447 3.5469L10.4981 3.19328L10.8516 2.83967L8.15982 0.146896L7.80633 0.500512ZM10.4981 3.19328L10.1447 2.83967L7.45284 5.53247L7.80633 5.88608L8.15982 6.23969L10.8516 3.5469L10.4981 3.19328Z" fill="#767A7F"/>
                        </svg>
                        <li className='breadcrumbs__item'><a href="" className="breadcrumbs__link">История операций</a></li>
                    </ul>
                </nav>
                <h1 className="loyalty__heading operation__heading">История операций</h1>
                <p className="loyalty__text operation__text">Узнай, за что были начислены или списаны баллы.</p>
                </header>
                <div className="opshistory__block">
                    <section className="filters">
                        <SelectKategory category={category} setCategory={setCategory} />
                        <SelectPeriod period={period} setPeriod={setPeriod} />
                        <SelectSumma summa={summa} setSumma={setSumma} />
                        <button onClick={handleReset} className='filter__button'>Очистить фильтры</button>
                    </section>
                    <section className="opsTable">
                        <table>
                            <thead>
                                <tr className="table__head">
                                    <th>Операция</th>
                                    <th>Дата</th>
                                    <th>ID</th>
                                    <th>Описание</th>
                                    <th>Баллы</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItem.length > 0 ? (
                                    currentItem.map((item) => (
                                        <tr key={item.id} className="table__row">
                                            <td>
                                                <div className="bold">
                                                    <img src={item.points > 0 ? Plus : Minus} width={25} height={25} />
                                                    <h5 className="ops__history-title">{item.title}</h5>
                                                </div>
                                            </td>
                                            <td><time className='ops__history-date'>{DateNow(item.createdAt)}</time></td>
                                            <td>{item.id}</td>
                                            <td>{item.descr}</td>
                                            <td className='table__points'>
                                                {item.points > 0 ? `+${item.points}` : `${item.points}`} баллов
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <td className='emply__message' colSpan={5}>
                                        <img src={Warning} width={40} height={40} style={{ marginBottom: 16 }} />
                                        <div className="empty__message-article">
                                            <h4 className='empty__title'>История пуста</h4>
                                            <p className='empty__text'>У вас пока нет операций по начислению или списанию баллов</p>
                                        </div>
                                        <Link to="/tasks" className='empty__btn'>Узнать как заработать баллы</Link>
                                    </td>
                                )}
                            </tbody>
                        </table>
                    </section>
                    <nav className="ops__history-pagination">
                        {pages.map((page) => <NavLink className={({ isActive }) => isActive 
                                                                ? "pagination__link-active" : "pagination__link"
                                                                } key={page} 
                                            to={`/loyalty/operation-history/${page}`}>
                                                {page}
                                            </NavLink>)}
                    </nav>
                </div>
            </div>
        </main>
    )
}

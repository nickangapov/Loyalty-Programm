import { useState, useEffect, useContext } from "react";
import { getApplications } from "../../api/applications";
import './Applications.css'
import { ApplicationError } from "./ApplicationError";
import { Context } from "../../Context/Context";

export function Applications() {
    const [status, setStatus] = useState("all");
    const [sortDate, setSortDate] = useState("default");
    const [, setApplication] = useState<typeof applications>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const { applications } = useContext(Context);

    async function getApplication() {
        try {
            setLoading(true);
            setError(false);
            const data = await getApplications();
            const formattedData = data.map(item => ({
                ...item,
                date: new Date(item.date).getTime()
            }));
            setApplication(formattedData)
        }
        catch(err) {
            setError(true);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getApplication();
    }, [])

    function sortApplications() {
        if (sortDate === "default") {
            setSortDate("asc");
        } else {
            setSortDate("default");
        }
    }

    function filterApplication() {
        if (status === "all") {
            return applications;
        }
        const filteredAp = applications.filter((item) => item.status.includes(status));
        if (filteredAp.length === 0) {
            return []
        }
        return filteredAp
    }

    const filteredAp = filterApplication();
    let sortedAp = filteredAp;

    function sejčas(dateValue: string) {
        return new Intl.DateTimeFormat("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(new Date(dateValue));
    }

    if (sortDate === "asc") {
        sortedAp = [...filteredAp].sort((a, b) => {
            return new Date(a.dateValue).getTime() - new Date(b.dateValue).getTime();
        })
    }

    if (sortDate === "desc") {
        sortedAp = [...filteredAp].sort((a, b) => {
            return new Date(b.dateValue).getTime() - new Date(a.dateValue).getTime();
        })
    }

    return (
        <div className="applications__block">
            <div className="applications__tab">
                <button onClick={sortApplications} className="application__filter">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.69136 11.6952L3.69135 0.83074M0.499451 3.66494L3.68785 0.5L6.87624 3.66494M10.4096 2.80466L10.4097 13.6691M13.6016 10.835L10.4132 13.9999L7.22477 10.835" stroke="#487BFE" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <button onClick={() => setStatus("all")} className={`application__btn ${
                    status === "all" ? "active" : ""
                }`}>Все заявки</button>
                <button onClick={() => setStatus("завершена")} className={`application__btn ${
                    status === "завершена" ? "active" : ""
                }`}>Завершенные</button>
                <button onClick={() => setStatus("активна")} className={`application__btn ${
                    status === "активна" ? "active" : ""
                }`}>Активные</button>
                <button onClick={() => setStatus("запланирована")} className={`application__btn ${
                    status === "запланирована" ? "active" : ""
                }`}>Запланированные</button>
                <button onClick={() => setStatus("черновик")} className={`application__btn ${
                    status === "черновик" ? "active" : ""
                }`}>Черновики</button>
                <button onClick={() => setStatus("архив")} className={`application__btn ${
                    status === "архив" ? "active" : ""
                }`}>Архив</button>
            </div>
            {loading && <h3 style={{ fontFamily: "Golos, sans-serif", textAlign: "center" }}>Загрузка заявок...</h3>}
            {error && <ApplicationError getApplication={getApplication} />}
            {!loading && !error && sortedAp.length === 0 && (<p className="no__applications">Заявок не найдено ☹️</p>)}
            {!loading && !error && sortedAp.length !== 0 && (
                <ul className="applications__list">
                    {sortedAp.slice(0, 6).map((item) => {
                        console.log("DATE:", item.dateValue)
                        return (
                            <li className="applications__item" key={item.id}>
                                <div className="application__descr">
                                    <h4 className="application__name">{item.title}</h4>
                                    <p className="application__text">{item.descr}</p>
                                </div>
                                <div className="application__time">
                                    {/* <time className="application__date">{item.date}</time> */}
                                    <time className="application__date">{sejčas(item.dateValue)}</time>
                                    <span className="application__done">{item.isDone}</span>
                                </div>
                                <p className={`application__status ${ item.status === "активна" ? "status__active" : item.status === "запланирована" ? "status__planned" : "status__done" }`}>{item.status}</p>
                            </li>
                        )
                    }
                    )}
                </ul>
            )}
        </div>
    )
}
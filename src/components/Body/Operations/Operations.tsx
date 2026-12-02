import { getOps, mockOperations } from "../../../data/mockOperations";
import { OpsError } from "./OpsError";
import { useState, useEffect, useContext } from "react";
import './Operations.css'
import { Context } from "../../../Context/Context";
import { Link } from "react-router-dom";

export function Operations() {
    const [operation, setOperation] = useState<typeof mockOperations>([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const { operations } = useContext(Context);

    async function getOp() {
        try {
            setLoading(true);
            setError(false);
            const data = await getOps();
            setOperation(data);
        }
        catch(err) {
            setError(true);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getOp()
    }, [])

    function sejčas(time: number) {
        return new Intl.DateTimeFormat("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(new Date(time))
    }

    return (
        <div className="operations__block">
            <h3 className="operations__title">Последние операции</h3>
            {loading && <h3 style={{ fontFamily: "Golos, sans-serif" }}>Загрузка...</h3>}
            {error && <OpsError getOp={getOp} />}
            {!loading && !error && mockOperations.length === 0 && (<p className="no__tasks">Список последних операции пуст</p>)}
            {!loading && !error && mockOperations.length !== 0 && (
                <ul className="operations__list">
                    {operations.slice(0, 6).map((item) =>
                    <li key={item.id}>
                        <div className="operation__heading">
                            <h4 className="operation__title">{item.title}</h4>
                            <p className="operation__balls">{item.balls > 0 ? `+${item.balls}` : item.balls} баллов</p>
                        </div>
                        <time>{sejčas(item.time)}</time>
                    </li>
                    )}
                </ul>
            )}
            <Link to='/loyalty/operation-history/1' className="operation__btn">перейти в историю операций</Link>
        </div>
    )
}
import { getTasks } from "../../api/tasks";
import './Tasks.css'
import { TasksError } from './TasksError';
import { useContext, useEffect, useState } from "react";
import { Context } from "../../Context/Context";
import { TaskPageDialog } from "./TaskPageDialog";
import { TaskPageSuccess } from "./TaskPageSuccess";
import { Link } from "react-router-dom";
import { TasksSelect } from "./TaskSelect";

interface TaskProps {
    id: number,
    title: string,
    descr: string,
    category: string,
    bonus: number,
    deadline: string
}

export function Tasks() {
    const [category, setCategory] = useState("all");
    const [taskList, setTaskList] = useState<TaskProps[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const { balance, 
            setBalance,
            setOperations,
            setApplications,
            dialog,
            setDialog,
            success, } = useContext(Context);

    async function getTask() {
        try {
            setLoading(true);
            setError(false);
            const data = await getTasks();
            setTaskList(data);
        }
        catch(err) {
            setError(true);
        }
        finally {
            setLoading(false);
        }
    }

    function handleDo(item: TaskProps) {
        if (item === undefined) {
            return;
        }
        setDialog(true);
        setBalance(balance + item.bonus);
        setApplications(prev => [{
            id: Date.now(),
            title: item.title,
            descr: "Заявка на получение награды передана в платфopму",
            date: Date.now(),
            dateValue: new Date().toISOString(),
            isDone: "Создана",
            status: "Активна"
        }, ...prev])
        setOperations(prev => [{
            id: Date.now(),
            title: item.title,
            time: Date.now(),
            balls: item.bonus
        }, ...prev]);
    }

    useEffect(() => {
        getTask();
    }, [])

    const filteredTasks = taskList.filter((item) => {
            switch(category) {
                case "all":
                    return true;
                    break;
                case "personal":
                    return item.category === "персональное";
                    break;
                case "team":
                    return item.category === "командное";
                    break;
                default:
                    return true
            }
        }
    )

    return (
        <div className="tasks__block">
            <div className="tasks__filters">
                <TasksSelect category={category} setCategory={setCategory} />
                <button onClick={() => setCategory('all')} className="filter__button">Сбросить фильтры</button>
            </div>
            {loading && <h3 style={{ fontFamily: "Golos, sans-serif", textAlign: "center" }}>Загрузка заданий...</h3>}
            {error && <TasksError getTask={getTask} />}
            {!loading && !error && taskList.length === 0 && (
                <>
                  <h4 style={{ fontFamily: "Golos, sans-serif", fontSize: 18 }}>Раздел пока пуст</h4>
                  <p className="no__tasks">Скоро тут появятся новые задания.</p>
                </>
            )}
            {!loading && !error && taskList.length !== 0 && (
                <ul className="tasks__list">
                    {filteredTasks.map((item) =>
                    <>
                    <Link to={`/loyalty/tasks/${item.id}`} className="task__link">
                        <li className="tasks__item" key={item.id}>
                            <span className="tasks__category">{item.category}</span>
                            <h2 className="tasks__name">{item.title}</h2>
                            <p className="tasks__text">{item.descr}</p>
                            <p className="tasks__bonus">+ {item.bonus} баллов</p>
                        </li>
                    </Link>
                    </>
                    )}
                </ul>
            )}
            {dialog && <TaskPageDialog />}
            {success && <TaskPageSuccess />}
        </div>
    )
}
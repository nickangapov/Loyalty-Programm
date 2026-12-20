// import { useContext } from "react";
import './TaskPage.css';
import { tasks } from "../../api/tasks";
import { TaskPageDialog } from './TaskPageDialog';
import { TaskPageSuccess } from './TaskPageSuccess';
import { Link, useParams } from "react-router-dom";
import { useContext } from 'react';
import Clock from "../../assets/ikons/clock.svg";
import Poll from "../../assets/ikons/poll.svg";
import Alarmround from "../../assets/ikons/alarmround.svg";
import { Context } from '../../Context/Context';

export function TaskPage() {
    const { dialog, setDialog, success, setSelectedTask } = useContext(Context)
    const { id } = useParams();
    // Находим задание по ID из адресной строки
    const task = tasks.find((item) => item.id === Number(id));

    // Если задание с таким ID не найдено, показываем сообщение
    if (!task) {
        return <h3 className="undefined__message">Задание не найдено</h3>
    }

    return (
        <>
        <hr />
        <Link to={`/loyalty/tasks`} className="backBtn">← Вернуться назад</Link>
        <div className="taskpage__block">
            <div className="taskpage__info">
                <h2 className="taskpage__title">{task.title}</h2>
                <div className="taskpage__descr">
                    <h4 className="taskpage__descr-title">Описание</h4>
                    <p className="taskpage__descr-text">Заполните все обязательные поля 
                        в вашем профиле такие, как: личные данные, контакты, информацию 
                        о себе, загрузите ваше фото. Это поможет нам узнать вас лучше 
                        и сделать программу лояльности ещё удобнее!</p>
                </div>
                <div className="taskpage__instruction">
                    <h4 className="taskpage__instruction-title">Что нужно сделать</h4>
                    <ol className="taskpage__instructions-list">
                        <li className="taskpage__instruction-item">Перейти в раздел «Профиль пользователя»</li>
                        <li className="taskpage__instruction-item">Заполнить все обязательные поля</li>
                        <li className="taskpage__instruction-item">Загрузить ваше фото (по желанию)</li>
                        <li className="taskpage__instruction-item">Нажмите «Сохранить»</li>
                    </ol>
                </div>
                <div className="taskpage__conditions">
                    <ul className="taskpage__conditions-list">
                        <li className="taskpage__conditions-item">
                            <div className="taskpage__condition">
                                <img src={Clock} />
                                <h5 className="condition__title">Срок выполнения</h5>
                                <p className="condition__text">{task.deadline}</p>
                            </div>
                        </li>
                        <li className="taskpage__conditions-item">
                            <div className="taskpage__condition">
                                <img src={Poll} />
                                <h5 className="condition__title">Как происходит начисление</h5>
                                <p className="condition__text">Баллы начисляются после успешного выполнения задания.</p>
                            </div>
                        </li>
                        <li className="taskpage__conditions-item">
                            <div className="taskpage__condition">
                                <img src={Alarmround} />
                                <h5 className="condition__title">Ограничения</h5>
                                <p className="condition__text">Данное задание можно выполнеть только один раз.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="taskpage__actions">
                <h2 className="taskpage__actions-title">
                    Стоимость: &nbsp;
                        <span className="title__green">
                             {task.bonus} баллов
                        </span>
                </h2>
                <div className="taskpage__actions-btns">
                    <Link to={`/loyalty/tasks`} className="taskpage__actions-backBtn">Вернуться обратно</Link>
                    <button 
                        onClick={() => {
                            setSelectedTask(task);
                            setDialog(true);
                        }} 
                        className="taskpage__actions-confirmBtn"
                    >
                        Участвовать
                    </button>
                </div>
                {/* Показываем диалог подтверждения или сообщение об успехе */}
                {dialog && <TaskPageDialog />}
                {success && <TaskPageSuccess />}
            </div>
        </div>
        </>
    )
}

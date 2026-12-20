import './TaskPageDialog.css';
import Ikon from '../../assets/ikons/!.svg';
import Close from '../../assets/ikons/close.svg';
import { useContext } from 'react';
import { Context } from '../../Context/Context';

export function TaskPageDialog() {
    // Получаем данные выбранного задания и функции для обновления состояния приложения
    const { setBalance,
            setApplications,
            setOperations,
            setHistory,
            setDialog,
            setSuccess,
            selectedTask,
            setSelectedTask
          } = useContext(Context);

    // Проверяем, выбрано ли задание
    if (selectedTask === undefined) {
        return <h3 style={{ fontFamily: "Golos, sans-serif" }}>Задание не найдено</h3>
    }

    // Обрабатываем подтверждение участия в задании
    function handleTask() {
        if (selectedTask === undefined) return;
        if (!selectedTask) {
            return null;
        }

        // Начисляем баллы за выполнение задания
        setBalance(prev => prev + selectedTask.bonus);
        // Закрываем диалог и показываем сообщение об успешном действии
        setDialog(false);
        setSuccess(true);

        // Добавляем новую заявку в начало списка
        setApplications(prev => [{
            id: Date.now(),
            title: selectedTask?.title,
            descr: "Заявка на получение награды передана в платфopму",
            date: Date.now(),
            dateValue: new Date().toISOString(),
            isDone: "создана",
            status: "Активна"
        }, ...prev]);

        // Записываем начисление баллов в список операций
        setOperations(prev => [{
            id: Date.now(),
            title: selectedTask.title,
            time: Date.now(),
            balls: +selectedTask.bonus
        }, ...prev]);

        // Сохраняем операцию в истории программы лояльности
        setHistory(prev => [{
            id: crypto.randomUUID(),
            title: selectedTask.title,
            createdAt: Date.now(),
            descr: "Операция программы лояльности",
            points: selectedTask.bonus
        }, ...prev]);
    }

    // Закрываем диалог и сбрасываем выбранное задание
    function handleClose() {
        setDialog(false);
        setSelectedTask(null);
    }

    return (
        <div className="taskdialog__block">
            <div className="taskdialog__kontent">
                <button aria-label='Закрыть окно' onClick={handleClose} className='dialog__close taskpage__close'>
                    <img src={Close} />
                </button>
                <img src={Ikon} width={46} height={46} />
                <div className="taskblock__descr">
                    <h3 className="taskdialog__title">Подтвердите участие в задании</h3>
                    <p className="taskdialog__text">
                        После подтверждения вы станите участником данного задания. Вы уверены, что хотите участвовать?
                    </p>
                </div>
                <div className="taskdialog__btns">
                    <button onClick={() => setDialog(false)} className='taskdialog__closeBtn'>Закрыть</button>
                    <button onClick={handleTask} className='taskdialog__confirmBtn'>Подтвердить участие</button>
                </div>
            </div>
        </div>
    )
}

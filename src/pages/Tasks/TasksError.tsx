import './TasksError.css'

type TasksErrorProps = {
    getTask: () => Promise<void>
}

export function TasksError({ getTask }: TasksErrorProps) {
    return (
        <div className="error__block">
          <p className="error__message">He удалось загрузить данные</p>
          <button onClick={() => getTask()} className="error__btn">Повторить</button>
        </div>
    )
}
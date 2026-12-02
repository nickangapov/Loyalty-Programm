import './ApplicationError.css'

type ApplicationErrorProps = {
    getApplication: () => Promise<void>
}

export function ApplicationError({ getApplication }: ApplicationErrorProps) {
    return (
        <div className="error__block">
          <p className="error__message">He удалось загрузить данные</p>
          <button onClick={() => getApplication()} className="error__btn">Повторить</button>
        </div>
    )
}
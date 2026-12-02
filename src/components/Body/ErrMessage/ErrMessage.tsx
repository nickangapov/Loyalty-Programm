import './ErrMessage.css'

type ErrorMessageProps = {
    getData: () => Promise<void>
}

export function ErrMessage({ getData }: ErrorMessageProps) {
    return (
        <div className="error__block">
          <p className="error__message">He удалось загрузить данные</p>
          <button onClick={() => getData()} className="error__btn">Повторить</button>
        </div>
    )
}
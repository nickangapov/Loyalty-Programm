import './BalanceError.css';

type BalanceErrorProps = {
    getUser(): Promise<void>
}

export function BalanceError({ getUser }: BalanceErrorProps) {
    return (
        <div className="balance__error-block">
          <p className="balance__error-message">Не удалось загрузить баланс</p>
          <button onClick={getUser} className="balance__error-btn">Повторить</button>
        </div>
    )
}
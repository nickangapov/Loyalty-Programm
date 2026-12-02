import './OpsError.css';

interface OpsErrorProps {
    getOp: () => Promise<void>;
}

export function OpsError({getOp}: OpsErrorProps) {
    return (
        <div className="ops__error-block">
            <p className="ops__error-message">Ошибка загрузки операции</p>
            <button className="ops__error-btn" onClick={getOp}>Повторить</button>
        </div>
    )
}
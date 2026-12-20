interface SelectPeriodProps {
    period: string,
    setPeriod: React.Dispatch<React.SetStateAction<string>>;
}

export function SelectPeriod({ period, setPeriod }: SelectPeriodProps) {
    return (
        <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="select"
            aria-label="period">
            <option value="all">Все</option>
            <option value="today">За сегодня</option>
            <option value="lastweek">Последние 7 дней</option>
            <option value="lastthirty">Последние 30 дней</option>
            <option value="lastninety">Последние 90 дней</option>
        </select>
    )
}
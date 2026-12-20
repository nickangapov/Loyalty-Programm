interface SelectSummaProps {
    summa: string,
    setSumma: React.Dispatch<React.SetStateAction<string>>
}

export function SelectSumma({ summa, setSumma }: SelectSummaProps) {
    return (
        <select
            value={summa} 
            onChange={(e) => setSumma(e.target.value)} 
            className="select" 
            aria-label="summa">
            <option value="all">Любая сумма</option>
            <option value="upTo500">До 500 баллов</option>
            <option value="501to3000">От 501 до 3000 баллов</option>
            <option value="from3000">От 3000 баллов</option>
        </select>
    )
}
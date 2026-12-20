interface SelectKategoryProps {
    category: string,
    setCategory: React.Dispatch<React.SetStateAction<string>>
}

export function SelectKategory({ category, setCategory }: SelectKategoryProps) {
    return (
        <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select" name="operation__category"
            aria-label="category">
            <option value="all">Все категории</option>
            <option value="accrual">Начисления</option>
            <option value="debit">Списания</option>
        </select>
    )
}
interface SelectKategoryProps {
    category: string,
    setCategory: React.Dispatch<React.SetStateAction<string>>
}

export function SelectKategory({ setCategory }: SelectKategoryProps) {
    return (
        <select onChange={(e) => setCategory(e.target.value)} className="select" name="operation__category">
            <option value="all">Все категории</option>
            <option value="accrual">Начисления</option>
            <option value="debit">Списания</option>
        </select>
    )
}
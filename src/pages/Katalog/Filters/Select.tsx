import './Filters.css';

interface SelectProps {
    category: string,
    setCategory: (category: string) => void
}

export function Select({ category, setCategory }: SelectProps) {
    return (
        <select 
            className="select"
            name="filters__select" 
            id="select" 
            value={category} 
            onChange={(event) => setCategory(event.target.value)}
        >
            <option value="all">Bce категории</option>
            <option value="electronics">Аксессуары и электроника</option>
            <option value="certificates">Сертификаты</option>
            <option value="home">Дом и уют</option>
            <option value="sport">Спорт и отдых</option>
            <option value="books">Книги</option>
            <option value="amusement">Развлечения</option>
            <option value="merch">Мерч</option>
        </select>
    )
}
interface FilterButtonProps {
    setCategory: (category: string) => void,
    setSearch: (search: string) => void
}

export function FilterButton({ setCategory, setSearch }: FilterButtonProps) {
    function handleReset() {
        setCategory('all');
        setSearch('');
    }

    return (
        <button onClick={handleReset} className="filter__button">Сбросить фильтры</button>
    )
}
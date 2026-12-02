import { FilterBtns } from "./FilterBtns";
import { FilterButton } from "./FilterButton";
import { SearchInput } from "./SearchInput";
import { Select } from "./Select";

interface FiltersProps {
    category: string,
    setCategory: (category: string) => void,
    sort: string,
    setSort: (sort: string) => void,
    search: string,
    setSearch: (search: string) => void
}

export function Filters({ category, setCategory, sort, setSort, search, setSearch }: FiltersProps) {
    return (
        <div className="filters">
            <FilterBtns sort={sort} setSort={setSort} />
            <SearchInput search={search} setSearch={setSearch} />
            <Select category={category} setCategory={setCategory} />
            <FilterButton setCategory={setCategory} setSearch={setSearch} />
        </div>
    )
}
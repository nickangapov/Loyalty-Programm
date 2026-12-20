import './Filters.css';

interface FilterBtnProps {
    sort: string
    setSort: (sort: string) => void
}

export function FilterBtns({ sort, setSort }: FilterBtnProps) {
    function handleSortAsc() {
        if (sort === "asc") {
            setSort("default")
        } else if (sort === "desc") {
            setSort("asc")
        } else {
            setSort("asc")
        }
    }

    return (
        <div className="filterBtns">
            <button onClick={() => handleSortAsc()} className="filterBtn">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.69136 11.6952L3.69135 0.83074M0.499451 3.66494L3.68785 0.5L6.87624 3.66494M10.4096 2.80466L10.4097 13.6691M13.6016 10.835L10.4132 13.9999L7.22477 10.835" stroke="#487BFE" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
            <button className="filterBtn">
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.93117 0.499999L12.5688 0.500008C13.3592 0.500008 14 1.14076 14 1.93117C14 2.29649 13.8603 2.64798 13.6095 2.91363L8.80769 8L8.80769 11.5212C8.80769 12.669 7.60844 13.4226 6.57425 12.9246C6.0351 12.665 5.69231 12.1195 5.69231 11.5212L5.69231 8L0.890488 2.91363C0.639704 2.64798 0.5 2.29649 0.5 1.93117C0.5 1.14076 1.14076 0.499999 1.93117 0.499999Z" stroke="#487BFE"/>
                </svg>
            </button>
        </div>
    )
}
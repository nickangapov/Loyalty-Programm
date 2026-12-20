import './TaskSelect.css';

interface TasksSelectProps {
    category: string,
    setCategory: (category: string) => void
}

export function TasksSelect({ category, setCategory }: TasksSelectProps) {
    return (
        <select 
            aria-label='taskSelect'
            className='select'
            id='taskselect'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
        >
            <option value="all">Все</option>
            <option value="team">Командные</option>
            <option value="personal">Персональные</option>
        </select>
    )
}
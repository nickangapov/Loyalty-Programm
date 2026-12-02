import './CategoryBtns.css';

interface CategoryBtnProps {
    category: string,
    setCategory: (category: string) => void
}

export function CategoryBtns({ category, setCategory }: CategoryBtnProps) {
    return (
        <div className="categoryBtns__list">
            <button onClick={() => setCategory("all")} className={`category__btn ${
                category === "all" ? "active" : ""
            }`}>Bce категории</button>
            <button onClick={() => setCategory("electronics")} className={`category__btn ${
                category === "electronics" ? "active" : ""
            }`}>Аксессуары и электроника</button>
            <button onClick={() => setCategory("certificates")} className={`category__btn ${
                category === "certificates" ? "active" : ""
            }`}>Сертификаты</button>
            <button onClick={() => setCategory("home")} className={`category__btn ${
                category === "home" ? "active" : ""
            }`}>Дом и уют</button>
            <button onClick={() => setCategory("sport")} className={`category__btn ${
                category === "sport" ? "active" : ""
            }`}>Спорт и отдых</button>
            <button onClick={() => setCategory("books")} className={`category__btn ${
                category === "books" ? "active" : ""
            }`}>Книги</button>
            <button onClick={() => setCategory("amusement")} className={`category__btn ${
                category === "amusement" ? "active" : ""
            }`}>Развлечения</button>
            <button onClick={() => setCategory("merch")} className={`category__btn ${
                category === "merch" ? "active" : ""
            }`}>Мерч</button>
        </div>
    )
}
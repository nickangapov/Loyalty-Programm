import { Filters } from "./Filters/Filters"
import { CategoryBtns } from "./CategoryBtns/CategoryBtns";
import { RewardsList } from "./RewardsList/RewardsList";
import { useState, useEffect, useContext } from "react";
import { ErrMessage } from "../../components/Body/ErrMessage/ErrMessage";
import { useLocation } from "react-router-dom";
import { Context } from "../../Context/Context";

export function Katalog() {
    // Состояния фильтров каталога
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");
    const [search, setSearch] = useState("");
    const { katalog, loading, error, getData  } = useContext(Context);
    const location = useLocation();

    // Проверяем, передавалась ли категория при переходе со страницы награды
    useEffect(() => {
        if (location.state?.category) {
            setCategory(location.state.category)
        }
    }, [location.state])

    return (
        <div className="katalog">
            <Filters 
                category={category}
                setCategory={setCategory}
                sort={sort}
                setSort={setSort}
                search={search}
                setSearch={setSearch}
            />
            <CategoryBtns 
                category={category} 
                setCategory={setCategory} 
            />
            {/* Отображаем состояние загрузки или ошибку запроса */}
            {loading && <h3 style={{ fontFamily: "Golos, sans-serif", textAlign: "center" }}>Загрузка каталога...</h3>}
            {error && <ErrMessage getData={getData} />}
            {/* Показываем страницу каталога при успешной загрузке */}
            {!loading && !error && (<RewardsList 
                                        category={category} 
                                        rewards={katalog} 
                                        sort={sort} 
                                        search={search} 
                                    />)}

        </div>
    )
}
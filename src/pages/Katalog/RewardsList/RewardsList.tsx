import './RewardsList.css';
import type { Reward } from '../../../types/reward';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { Context } from '../../../Context/Context';
import { Cart } from '../Cart/Cart';

type RewardsProps = {
    category: string,
    rewards: Reward[],
    sort: string,
    search: string
}

export function RewardsList({ category, rewards, sort, search }: RewardsProps) {
    const { cart, favorite, handleAdd, handleFavorite, removeFromCart, removeFromFavorite } = useContext(Context)

    // Фильтруем список наград по категориям
    function filteredRewards() {
        if (category === "all") {
            return rewards
        }

        const filtered = rewards.filter((item) =>
            category === "all" || item.category.includes(category));

        if (filtered.length === 0) {
            return [];
        }

        return filtered;
    }

    // Получаем отфильтрованный список наград
    const filtered = filteredRewards();
    let sortedRewards = filtered;

    // Ищем награды по названию и считаем количество найденных наград
    let searchRewards = sortedRewards.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
    const total = searchRewards.length;

    // Сортируем награды по возрастанию стоимости
    if (sort === "asc") {
        searchRewards = [...filtered].sort((a, b) => a.price - b.price);
    }

    // const cartItem = cart.find((item) => item.id === rewards.id);
    // const quantity = cartItem ? cartItem.quantity : 0;

    return (
        <div className="rewards__kontent">
            <div className="rewards__header">
                <h2 className="rewards__title">Найдено: {total} наград</h2>
            </div>
            {/* Если награды не найдены, показываем сообщение, если найдены – выводим карточки наград */}
            {filtered.length === 0 ? (
                <p className='notfound'>Ничего не найдено ☹️</p>
            ) : (
                <ul className='rewards__list'>
                    {searchRewards.map((item) =>
                        <li className='rewards__item' key={item.id}>
                            <span className="reward__availability">{item.availability}</span>
                            <svg 
                                onClick={() => handleFavorite(item.id)} 
                                className={favorite.includes(item.id) ? 'reward__favorite--active' : 'reward__favorite'}
                                viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20.7982 2.57857C18.6958 0.473809 15.2871 0.473809 13.1846 2.57857L11.6875 4.07738L10.1904 2.57857C8.08793 0.473811 4.67924 0.47381 2.57682 2.57857C0.474395 4.68334 0.474395 8.09583 2.57682 10.2006L11.6875 20.0848L20.7982 10.2006C22.9006 8.09583 22.9006 4.68334 20.7982 2.57857Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <Link className='reward__link' to={`/loyalty/rewards/${item.id}`}>
                                <img src={item.image} alt={item.title} />
                                <h3 className="reward__name">{item.title}</h3>
                                <p className="reward__descr">{item.descr}</p>
                                <span className="reward__price">{item.price} баллов</span>
                                <div className="reward__button">
                                    <button className='reward__more-btn'>подробнее</button>
                                    <svg width="24" height="14" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0.499766 6.06266C0.223674 6.06271 -0.000100496 6.28665 -4.75578e-05 6.56284C5.38083e-06 6.83903 0.223865 7.06289 0.499959 7.06283L0.499863 6.56274L0.499766 6.06266ZM22.9958 6.55842L23.3493 6.91204C23.5445 6.71674 23.5445 6.40011 23.3493 6.20481L22.9958 6.55842ZM17.2927 0.146071C17.0975 -0.0492253 16.781 -0.0492255 16.5858 0.146071C16.3905 0.341368 16.3905 0.658008 16.5858 0.853304L16.9392 0.499688L17.2927 0.146071ZM16.5858 12.2636C16.3905 12.4589 16.3905 12.7755 16.5858 12.9708C16.781 13.1661 17.0975 13.1661 17.2927 12.9708L16.9392 12.6172L16.5858 12.2636ZM0.499863 6.56274L0.499959 7.06283L22.9959 7.05851L22.9958 6.55842L22.9957 6.05834L0.499766 6.06266L0.499863 6.56274ZM16.9392 0.499688L16.5858 0.853304L22.6423 6.91204L22.9958 6.55842L23.3493 6.20481L17.2927 0.146071L16.9392 0.499688ZM22.9958 6.55842L22.6423 6.20481L16.5858 12.2636L16.9392 12.6172L17.2927 12.9708L23.3493 6.91204L22.9958 6.55842Z" fill="#064CFE"/>
                                    </svg>
                                </div>
                            </Link>
                            {cart.some(cartItem => cartItem.id === item.id) ? (
                                <div className="quantity__kontrol">
                                    <button className="quantity__btn" onClick={() => removeFromCart(item.id)}>-</button>
                                    <span className='reward__quantity'>
                                        {cart.find(cartItem => cartItem.id === item.id)?.quantity}
                                    </span>
                                    <button className="quantity__btn" onClick={() => handleAdd(item.id)}>+</button>
                                </div>
                            ) : (
                                <button onClick={() => handleAdd(item.id)} className='rewards__btn'>Добавить в корзину</button>
                            )}
                        </li>
                    )}
                </ul>
            )}
        </div>
    )
}

// const handleAdd = useCallback((product) => {
//     setCart(prevCart => {
//         const existingP = prevCart.find((item) => item.id === product.id);
//         // Если товар уже есть, увеличиваем его количество.
//         if (existingP) {
//           // Создаем новый массив, не изменяя исходный cart.
//           const newCart = prevCart.map((item) => {
//             // Для нужного товара создаем копию и увеличиваем quantity.
//             if (item.id === product.id) {
//               return {
//                 ...item,
//                 quantity: item.quantity + 1
//               };
//             } else {
//               // Остальные товары оставляем без изменений.
//               return item;
//             }
//           });
//           // Обновляем состояние корзины.
//           return newCart;
//         } else {
//           // Если товара нет, создаем его копию с quantity = 1.
//           const cartProduct = {
//             ...product,
//             quantity: 1
//           };
//           // Добавляем новый товар в корзину.
//           return [...prevCart, cartProduct];
//         }
//     })
// }, [])

// const handleMinus = useCallback((product) => {
//     setCart(prevCart => {
//       /* Находим нужный товар в корзине и если его нет, ничего не делаем.
//         Если товар есть, то есть его количество > 1 – возвращаем новый массив 
//         на основе старого со свойством количества, уменьшенного на единицу. */
//       const existingP = prevCart.find((item) => item.id === product.id);
//       if (!existingP) return prevCart;
//       if (existingP.quantity > 1) {
//         const newCart = prevCart.map((item) => {
//           if (item.id === product.id) {
//             return {
//               ...item,
//               quantity: item.quantity - 1
//             }
//           } else {
//             return item;
//           }
//         });
//         // Обновляем состояние cart, записав в setCart новую переменную
//         return newCart;
//       } else {
//         // Иначе оставляем только те товары, id которых не совпадает c id удаляемого товара
//         const newCart = prevCart.filter((item) => item.id !== product.id);
//         return newCart;
//       }
//     })
// }, []);

// const handleDelete = useCallback((id) => {
//   setCart(prevCart => {
//     return prevCart.filter((item) => item.id !== id)
//   });
// }, [])

// /* Добавление/удаление товара из избранного. Если id товара совпадает
//   с id товара из массива товаров, то удаляем товар из массива путем
//   фильтрации старого массива, иначе добавляем в массив новый товар */
// const handleToggle = useCallback((product) => {
//   setFavorite(prevFav => {
//     const existingF = prevFav.find((item) => item.id === product.id);
//     if (existingF) {
//       const newFav = prevFav.filter((item) => item.id !== product.id);
//       return newFav;
//     } else {
//       const newItem = [...prevFav, product];
//       return newItem;
//     }
//   })
// }, [])
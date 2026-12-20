import './Cart.css'
import { Context } from '../../../Context/Context';
import { useContext } from 'react';
import { Link } from 'react-router-dom';

export function Cart() {
    const { cart, katalog, favorite, handleFavorite, handleAdd, removeFromCart } = useContext(Context);
    const cartRewards = katalog.filter(item => cart.some(cartItem => cartItem.id === item.id));

    const totalPrice = cart.reduce((total, cartItem) => {
        const reward = katalog.find((item) => cartItem.id === item.id);
        if (!reward) return total
        return total + reward.price * cartItem.quantity
    }, 0)

    console.log('Cart:', cart);
    console.log('Katalog:', katalog);
    console.log('Cart rewards:', cartRewards);

    return (
        <section className='rewards__cart'>
            <h2 className="cart__title">Корзина</h2>
            <h3 className="cart__points">Итого: {totalPrice} баллов</h3>
            {cartRewards.length === 0 ? (
                    <p className="cart__empty">Корзина пуста</p>
                ): (
                    <ul className="cart__list">
                        {cartRewards.map((item) => (
                            <li className='rewards__item' key={item.id}>
                                <span className="reward__availability">{item.availability}</span>
                                <button 
                                    className='favorite__btn' 
                                    onClick={() => handleFavorite(item.id)}
                                    aria-label='Добавить в избранное'
                                >
                                    <svg 
                                        className={favorite.includes(item.id) ? 'reward__favorite--active' : 'reward__favorite'}
                                        viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M20.7982 2.57857C18.6958 0.473809 15.2871 0.473809 13.1846 2.57857L11.6875 4.07738L10.1904 2.57857C8.08793 0.473811 4.67924 0.47381 2.57682 2.57857C0.474395 4.68334 0.474395 8.09583 2.57682 10.2006L11.6875 20.0848L20.7982 10.2006C22.9006 8.09583 22.9006 4.68334 20.7982 2.57857Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </button>
                                <Link className='reward__link' to={`/loyalty/rewards/${item.id}`}>
                                    <img src={item.image} alt={item.title} />
                                    <h3 className="reward__name">{item.title}</h3>
                                    <p className="reward__descr">{item.descr}</p>
                                    <span className="reward__price">{item.price} баллов</span>
                                    <div className="reward__button">
                                        <span className="reward__more-btn">подробнее</span>
                                        <svg width="24" height="14" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.499766 6.06266C0.223674 6.06271 -0.000100496 6.28665 -4.75578e-05 6.56284C5.38083e-06 6.83903 0.223865 7.06289 0.499959 7.06283L0.499863 6.56274L0.499766 6.06266ZM22.9958 6.55842L23.3493 6.91204C23.5445 6.71674 23.5445 6.40011 23.3493 6.20481L22.9958 6.55842ZM17.2927 0.146071C17.0975 -0.0492253 16.781 -0.0492255 16.5858 0.146071C16.3905 0.341368 16.3905 0.658008 16.5858 0.853304L16.9392 0.499688L17.2927 0.146071ZM16.5858 12.2636C16.3905 12.4589 16.3905 12.7755 16.5858 12.9708C16.781 13.1661 17.0975 13.1661 17.2927 12.9708L16.9392 12.6172L16.5858 12.2636ZM0.499863 6.56274L0.499959 7.06283L22.9959 7.05851L22.9958 6.55842L22.9957 6.05834L0.499766 6.06266L0.499863 6.56274ZM16.9392 0.499688L16.5858 0.853304L22.6423 6.91204L22.9958 6.55842L23.3493 6.20481L17.2927 0.146071L16.9392 0.499688ZM22.9958 6.55842L22.6423 6.20481L16.5858 12.2636L16.9392 12.6172L17.2927 12.9708L23.3493 6.91204L22.9958 6.55842Z" fill="#064CFE"/>
                                        </svg>
                                    </div>
                                </Link>
                                <div className="quantity__kontrol">
                                    <button className="quantity__btn" onClick={() => removeFromCart(item.id)}>-</button>
                                    <span className='reward__quantity'>
                                        {cart.find(cartItem => cartItem.id === item.id)?.quantity}
                                    </span>
                                    <button className="quantity__btn" onClick={() => handleAdd(item.id)}>+</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
        </section>
    )
}
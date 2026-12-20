import { mockRewards } from "../../api/rewards";
import './RewardPage.css';
import { useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import Arrow from '../../assets/ikons/top-right.svg'
import { RewardDialog } from "./RewardDialog/RewardDialog";
import { SuccessDialog } from "./RewardDialog/SuccessDialog";
import { Context } from "../../Context/Context";

export function RewardPage() {
    const [aktiveTab, setAktiveTab] = useState('description');
    const [dialog, setDialog] = useState(false);
    const [successDialog, setSuccessDialog] = useState(false);
    const { 
        balance,
        cart,
        favorite,
        handleAdd,
        handleFavorite,
        removeFromCart } = useContext(Context);

    const { id } = useParams();
    const reward = mockRewards.find((item) => item.id === Number(id));
    const basket = cart.some((item) => item.id === reward?.id);

    if (reward === undefined) {
        return (
            <h3 className="undefined__message">Награда не найдена</h3>
        )
    }

    return (
        <>
            <nav className="breadcrumbs">
                <Link className="breadcrumbs__link" to={'/loyalty'}>Каталог наград</Link>
                <span>
                    <img src={Arrow} />
                </span>
                <Link 
                    to={'/loyalty'} 
                    className="breadcrumbs__link"
                    state={{ category: reward.category[0] }}
                >
                    {reward.class}
                </Link>
                <span>
                    <img src={Arrow} />
                </span>
                <span className="breadcrumbs__link">{reward.title}</span>
            </nav>
            <div className="reward__page-block">
                <div className="reward__page-characteristics">
                    <div className="reward__page-img">
                        <img src={reward?.image} alt={reward?.title} />
                    </div>
                    <button 
                        className='reward-page__favorite-btn' 
                        onClick={() => handleFavorite(reward.id)}
                        aria-label='Добавить в избранное'
                    >
                        <svg 
                            className={favorite.includes(reward.id) 
                                ? 'reward-page__favorite--active' 
                                : 'reward-page__favorite'}
                            viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M20.7982 2.57857C18.6958 0.473809 15.2871 0.473809 13.1846 2.57857L11.6875 4.07738L10.1904 2.57857C8.08793 0.473811 4.67924 0.47381 2.57682 2.57857C0.474395 4.68334 0.474395 8.09583 2.57682 10.2006L11.6875 20.0848L20.7982 10.2006C22.9006 8.09583 22.9006 4.68334 20.7982 2.57857Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <div className="reward__description">
                        <div className="reward__page-tags">
                            <span className="reward__tag">
                                <svg className="tag__icon" width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.90385 2.69231C9.50924 2.69231 10 2.20154 10 1.59615C10 0.990765 9.50924 0.5 8.90385 0.5C8.29846 0.5 7.80769 0.990765 7.80769 1.59615M8.90385 2.69231C8.29846 2.69231 7.80769 2.20154 7.80769 1.59615M8.90385 2.69231V7.80769M7.80769 1.59615H2.69231M7.80769 8.90385C7.80769 9.50924 8.29846 10 8.90385 10C9.50924 10 10 9.50924 10 8.90385C10 8.29846 9.50924 7.80769 8.90385 7.80769M7.80769 8.90385C7.80769 8.29846 8.29846 7.80769 8.90385 7.80769M7.80769 8.90385H2.69231M2.69231 1.59615C2.69231 2.20154 2.20154 2.69231 1.59615 2.69231M2.69231 1.59615C2.69231 0.990765 2.20154 0.5 1.59615 0.5C0.990765 0.5 0.5 0.990765 0.5 1.59615C0.5 2.20154 0.990765 2.69231 1.59615 2.69231M1.59615 2.69231V7.80769M2.69231 8.90385C2.69231 9.50924 2.20154 10 1.59615 10C0.990765 10 0.5 9.50924 0.5 8.90385C0.5 8.29846 0.990765 7.80769 1.59615 7.80769M2.69231 8.90385C2.69231 8.29846 2.20154 7.80769 1.59615 7.80769" stroke="#487BFE" stroke-linecap="round"/>
                                </svg>
                                {reward?.class}
                            </span>
                            <span className="reward__tag">
                                <svg className="tag__icon" width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.90385 2.69231C9.50924 2.69231 10 2.20154 10 1.59615C10 0.990765 9.50924 0.5 8.90385 0.5C8.29846 0.5 7.80769 0.990765 7.80769 1.59615M8.90385 2.69231C8.29846 2.69231 7.80769 2.20154 7.80769 1.59615M8.90385 2.69231V7.80769M7.80769 1.59615H2.69231M7.80769 8.90385C7.80769 9.50924 8.29846 10 8.90385 10C9.50924 10 10 9.50924 10 8.90385C10 8.29846 9.50924 7.80769 8.90385 7.80769M7.80769 8.90385C7.80769 8.29846 8.29846 7.80769 8.90385 7.80769M7.80769 8.90385H2.69231M2.69231 1.59615C2.69231 2.20154 2.20154 2.69231 1.59615 2.69231M2.69231 1.59615C2.69231 0.990765 2.20154 0.5 1.59615 0.5C0.990765 0.5 0.5 0.990765 0.5 1.59615C0.5 2.20154 0.990765 2.69231 1.59615 2.69231M1.59615 2.69231V7.80769M2.69231 8.90385C2.69231 9.50924 2.20154 10 1.59615 10C0.990765 10 0.5 9.50924 0.5 8.90385C0.5 8.29846 0.990765 7.80769 1.59615 7.80769M2.69231 8.90385C2.69231 8.29846 2.20154 7.80769 1.59615 7.80769" stroke="#487BFE" stroke-linecap="round"/>
                                </svg>
                                {reward?.title}
                            </span>
                        </div>
                        <div className="reward__page-deskr">
                            <h3 className="reward__name">{reward?.title}</h3>
                            <p className="reward__text">{reward?.descr}</p>
                        </div>
                        <div className="reward__page-info">
                            <p className="reward__cost">стоимость: <span className="reward__price">{reward?.price} баллов</span></p>
                            <p className="reward__dostupnost">доступность: {reward?.availability}</p>
                            <p className="reward__artikul">артикул: {reward?.artikul}</p>
                        </div>
                        <div className="reward__buttons">
                            <button 
                                onClick={() => setDialog(true)} 
                                className="reward__btn"
                                disabled={balance < reward.price}
                            >
                                Получить награду
                            </button>
                            {cart.some(cartItem => cartItem.id === reward.id) ? (
                            <div className="cart__btns">
                                <div className="quantity__kontrol">
                                    <button className="quantity__btn" onClick={() => removeFromCart(reward.id)}>-</button>
                                    <span className='reward__quantity'>
                                        {cart.find(cartItem => cartItem.id === reward.id)?.quantity}
                                    </span>
                                    <button className="quantity__btn" onClick={() => handleAdd(reward.id)}>+</button>
                                </div>
                                {basket ? (
                                    <Link to={'/loyalty/cart'} className="rewards__btn">В корзине</Link>
                                ) : (
                                    <button className="rewards__btn">Добавить в корзину</button>
                                )}
                            </div>
                            ) : (
                                <button onClick={() => handleAdd(reward.id)} className='rewards__btn'>Добавить в корзину</button>
                            )}
                        </div>
                        {dialog && (<RewardDialog 
                                    dialog={dialog} 
                                    setDialog={setDialog}
                                    successDialog={successDialog}
                                    setSuccessDialog={setSuccessDialog}
                                    />)}
                        {successDialog && (<SuccessDialog 
                                            successDialog={successDialog}
                                            setSuccessDialog={setSuccessDialog}
                                          />)}
                    </div>
                </div>
                <div className="reward__tabs">
                    <nav className="tabs__btns">
                        <button onClick={() => setAktiveTab('description')} 
                        className={`tab__btn ${aktiveTab === 'description' ? "active" : ""}`}>
                            Описание
                        </button>
                        <button onClick={() => setAktiveTab('characteristics')} 
                        className={`tab__btn ${aktiveTab === 'characteristics' ? "active" : ""}`}>
                            Характеристика
                        </button>
                        <button onClick={() => setAktiveTab('delivery')} 
                        className={`tab__btn ${aktiveTab === 'delivery' ? "active" : ""}`}>
                            Доставка и получение
                        </button>
                        <button onClick={() => setAktiveTab('condition')} 
                        className={`tab__btn ${aktiveTab === 'condition' ? "active" : ""}`}>
                            Условия
                        </button>
                    </nav>
                    {aktiveTab === 'description' && (<p style={{ fontFamily: "Golos, sans-serif", fontSize: 16 }}>
                                                        {reward.describe}
                                                    </p>)}
                    {aktiveTab === 'characteristics' && (<p style={{ fontFamily: "Golos, sans-serif", fontSize: 16 }}>
                                                            Категория: {reward.class}. Артикул: {reward.artikul}. 
                                                            Наличие: {reward.availability}.
                                                        </p>)}
                    {aktiveTab === 'delivery' && (<p style={{ fontFamily: "Golos, sans-serif", fontSize: 16 }}>
                                                    После подтверждения заявки координатор свяжется с вами 
                                                    и уточнит удобный способ и срок получения награды.
                                                </p>)}
                    {aktiveTab === 'condition' && (<p style={{ fontFamily: "Golos, sans-serif", fontSize: 16 }}>
                                                    Получить награду может авторизованный участник программы при 
                                                    достаточном балансе и наличии товара.
                                                </p>)}
                </div>
            </div>
        </>
    )
}
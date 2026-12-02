import { useContext } from 'react';
import './MainTabs.css';
import { NavLink } from 'react-router-dom';
import { Context } from '../../../Context/Context';

export function MainTabs() {
    const { cart } = useContext(Context);
    const cartLength = cart.reduce((total, item) => total + item.quantity, 0);
    const { favorite } = useContext(Context);
    const favoriteLength = favorite.length;

    return (
        <nav className="tabs__btns">
            <NavLink 
                to="/loyalty" 
                end
                className={({ isActive }) => 
                    isActive ? "tab__btn active" : "tab__btn"
            }>Каталог наград</NavLink>
            <NavLink 
                to="/loyalty/applications" 
                end
                className={({ isActive }) => 
                    isActive ? "tab__btn active" : "tab__btn"
            }>История заявок</NavLink>
            <NavLink 
                to="/loyalty/tasks" 
                end
                className={({ isActive }) => 
                    isActive ? "tab__btn active" : "tab__btn"
            }>Задания</NavLink>
            <NavLink 
                to="/loyalty/about" 
                end
                className={({ isActive }) => 
                    isActive ? "tab__btn active" : "tab__btn"
            }>О программе</NavLink>
            <NavLink
                to='/loyalty/cart'
                end
                className={({ isActive }) => 
                    isActive ? "tab__btn tab__btn--icon active" : "tab__btn tab__btn--icon"
            }>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.68 1.3641H0.682051C0.305365 1.3641 0 1.05874 0 0.682051C0 0.305365 0.305365 0 0.682052 0H2.52L3.92 3.54667H14L11.76 10.64H4.76L1.68 1.3641Z" fill="currentColor"/>
                    <circle cx="5.31998" cy="12.5998" r="0.84" fill="currentColor"/>
                    <circle cx="10.9201" cy="12.5998" r="0.84" fill="currentColor"/>
                </svg>
                {cartLength > 0 && (
                    <span className="cart__length">{cartLength}</span>
                )}
            </NavLink>
            <NavLink
                to='/loyalty/favorite'
                end
                className={({ isActive }) => 
                    isActive ? "tab__btn tab__btn--icon active" : "tab__btn tab__btn--icon"
            }>
                <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.0806 1.3182C12.3194 -0.434028 9.46394 -0.435667 7.70165 1.31492C5.941 -0.437305 3.08442 -0.438398 1.32323 1.31219C-0.439611 3.06223 -0.441259 5.90196 1.31938 7.65418L7.6956 14L14.0768 7.66074C15.8396 5.91015 15.8413 3.07043 14.0806 1.3182Z" fill="currentColor"/>
                </svg>
                {favoriteLength > 0 && (
                    <span className="cart__length">{favoriteLength}</span>
                )}
            </NavLink>
        </nav>
    )
}
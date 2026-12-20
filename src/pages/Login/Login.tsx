import './Login.css';
import { mockUser } from '../../data/mockUser';
import { useContext, useState } from 'react';
import { Context, type User } from '../../Context/Context';
import { useNavigate } from 'react-router-dom';

export function Login() {
    const {
        setUser,
        setIsAuthenticated,
        loadUserData } = useContext(Context);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    function handleLogin(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const users = JSON.parse(localStorage.getItem('users') || ('[]'));
        const existingUser = users.find((user: User) => user.email === email);
        
        if (existingUser) {
            if (existingUser.password !== password) {
                alert('Неверный пароль!');
                return
            }

            setUser(existingUser);
            loadUserData(existingUser.id);
        }
        else {
            const newUser = {
                ...mockUser,
                id: Date.now(),
                name,
                email,
                password
            }
            setUser(newUser);
            localStorage.setItem('users', JSON.stringify([...users, newUser]));
            loadUserData(newUser.id)
        }
        setIsAuthenticated(true);

        navigate('/loyalty')
    }

    return (
        <div className="login__page">
            <form onSubmit={handleLogin}>
                <legend>Авторизация</legend>
                <div className="form__input">
                    <label htmlFor="username">Ваше имя</label>
                    <input 
                        type="text"
                        name="username"
                        id="username"
                        placeholder='Джон'
                        required
                        autoComplete="off"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                </div>
                <div className="form__input">
                    <label htmlFor="email">Ваш email</label>
                    <input 
                        type="email"
                        name="email"
                        id="email"
                        placeholder='user@mail.com'
                        required
                        autoComplete="off"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                </div>
                <div className="form__input">
                    <label htmlFor="password">Пароль</label>
                    <input 
                        type="password"
                        name="password"
                        id="password"
                        placeholder='От 6 до 16 символов'
                        required
                        autoComplete="off"
                        value={password}
                        minLength={6}
                        maxLength={16}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>
                <button type='submit' className='form__btn'>Авторизоваться</button>
            </form>
        </div>
    )
}
import './UserProfile.css';
import './Aside.css';
import Avatar from '../../assets/user/avatar.png';
import { useContext } from 'react';
import { Context } from '../../Context/Context';
import { mockUser } from '../../data/mockUser';

interface UserProfileProps {
    onClose: () => void
}

export function UserProfile({ onClose }: UserProfileProps) {
    const { user, setUser, setIsAuthenticated } = useContext(Context);
    const handleLogout = () => {
        setIsAuthenticated(false);
        setUser(mockUser);
        onClose();
    }

    return (
        <div className="user__profile">
            <div className="user__profile-section">
                <div className="aside__avatar">
                    <img src={Avatar} alt="User foto" />
                </div>
                <div className="aside__userinfo">
                    <h4>{user.name}</h4>
                    <var>{user.email}</var>
                </div>
            </div>
            <hr />
            <button className='logout__btn' onClick={handleLogout}>
                <svg width="17" height="17" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_875_152)">
                        <path d="M6.09374 12.1875H0.812511V0.812477H6.09374C6.318 0.812477 6.49998 0.630463 6.49998 0.406238C6.49998 0.182014 6.31797 0 6.09374 0H0.406238C0.182014 0 0 0.18198 0 0.406238V12.5937C0 12.818 0.182014 12.9999 0.406238 12.9999H6.09371C6.31797 12.9999 6.49995 12.8179 6.49995 12.5937C6.49998 12.3694 6.31797 12.1875 6.09374 12.1875Z" fill="black"/>
                        <path d="M12.8829 6.21744L10.0798 3.37411C9.9209 3.21364 9.66375 3.21404 9.50531 3.37411C9.34646 3.53417 9.34646 3.79416 9.50531 3.95422L11.6178 6.09719H3.25194C3.02768 6.09719 2.8457 6.28082 2.8457 6.50751C2.8457 6.7342 3.02772 6.91784 3.25194 6.91784H11.6178L9.50531 9.0608C9.34646 9.22127 9.34646 9.48085 9.50531 9.64091C9.66416 9.80138 9.92131 9.80138 10.0798 9.64091L12.8825 6.79759C13.0393 6.63955 13.0409 6.37507 12.8829 6.21744Z" fill="black"/>
                    </g>
                    <defs>
                        <clipPath id="clip0_875_152">
                            <rect width="13" height="13" fill="white"/>
                        </clipPath>
                    </defs>
                </svg>
                Выйти
            </button>
        </div>
    )
}
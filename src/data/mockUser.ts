import Avatar from '../assets/user/avatar.png';

export const mockUser = {
    id: 1,
    name: "Мария",
    email: "mail@mail.ru",
    avatar: Avatar,
    balance: '12 500',
    balls: 12500
}

export function getInfo(): Promise<typeof mockUser> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(mockUser);
            reject("Failed to get user info");
        }, 3000)
    })
}
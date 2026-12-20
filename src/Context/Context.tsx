import React, { createContext, useState, useEffect, type ReactNode } from "react";
import { getRewards } from '../api/rewards';
import { mockUser } from "../data/mockUser";
import type { Reward } from "../types/reward";

interface Application {
    id: number,
    title: string,
    descr: string,
    date: number,
    dateValue: string,
    isDone: string,
    status: string
}

interface Operation {
    id: number,
    title: string,
    time: number,
    balls: number,
}

interface TaskProps {
    id: number;
    title: string;
    descr: string;
    bonus: number;
    deadline: string;
}

export interface OperationHistory {
    id: string,
    title: string,
    createdAt: number,
    descr: string,
    points: number
}

export interface CartItem {
    id: number,
    quantity: number
}

export interface User {
    id: number,
    name: string,
    email: string
}

export interface UserData {
    balance: number,
    cart: CartItem[],
    favorite: number[],
    applications: Application[],
    operations: Operation[],
    history: OperationHistory[]
}

type ProviderProps = {
    children: ReactNode
}

type ContextType = {
    balance: number,
    setBalance: React.Dispatch<React.SetStateAction<number>>,
    applications: Application[],
    setApplications: React.Dispatch<React.SetStateAction<Application[]>>,
    operations: Operation[],
    setOperations: React.Dispatch<React.SetStateAction<Operation[]>>,
    history: OperationHistory[],
    setHistory: React.Dispatch<React.SetStateAction<OperationHistory[]>>,
    dialog: boolean,
    setDialog: React.Dispatch<React.SetStateAction<boolean>>,
    success: boolean,
    setSuccess: React.Dispatch<React.SetStateAction<boolean>>,
    selectedTask: TaskProps | null,
    setSelectedTask: React.Dispatch<React.SetStateAction<TaskProps | null>>,
    cart: CartItem[],
    setCart: React.Dispatch<React.SetStateAction<CartItem[]>>,
    favorite: number[],
    setFavorite: React.Dispatch<React.SetStateAction<number[]>>,
    katalog: Reward[],
    setKatalog: React.Dispatch<React.SetStateAction<Reward[]>>,
    loading: boolean,
    setLoading: React.Dispatch<React.SetStateAction<boolean>>,
    error: boolean,
    setError: React.Dispatch<React.SetStateAction<boolean>>,
    user: typeof mockUser,
    setUser: React.Dispatch<React.SetStateAction<typeof mockUser>>,
    isAuthenticated: boolean,
    setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>,
    handleAdd: (id: number) => void,
    handleFavorite: (id: number) => void,
    removeFromCart: (id: number) => void,
    removeFromFavorite: (id: number) => void,
    getData: () => Promise<void>,
    loadUserData: (id: number) => void
}

export const Context = createContext<ContextType>({
    balance: Number(mockUser.balance),
    setBalance: () => {},
    applications: [],
    setApplications: () => {},
    operations: [],
    setOperations: () => {},
    history: [],
    setHistory: () => {},
    dialog: false,
    setDialog: () => {},
    success: false,
    setSuccess: () => {},
    selectedTask: null,
    setSelectedTask: () => {},
    cart: [],
    setCart: () => {},
    favorite: [],
    setFavorite: () => {},
    katalog: [],
    setKatalog: () => {},
    loading: true,
    setLoading: () => {},
    error: false,
    setError: () => {},
    user: mockUser,
    setUser: () => {},
    isAuthenticated: false,
    setIsAuthenticated: () => {},
    handleAdd: () => {},
    handleFavorite: () => {},
    removeFromCart: () => {},
    removeFromFavorite: () => {},
    getData: async () => {},
    loadUserData: () => {}
});

export function ContextProvider({ children }: ProviderProps) {
    const [balance, setBalance] = useState(() => {
        const savedBalance = localStorage.getItem('balance');
        return savedBalance ? Number(savedBalance) : mockUser.balls;
    });

    const [applications, setApplications] = useState<Application[]>(() => {
        try {
            const savedAp = localStorage.getItem('applications');
            return savedAp ? JSON.parse(savedAp) : [];
        } catch (error) {
            console.error('Ошибка при чтении данных: ', error);
            return [];
        }
    });

    const [operations, setOperations] = useState<Operation[]>(() => {
        try {
            const savedOp = localStorage.getItem('operations');
            return savedOp ? JSON.parse(savedOp) : [];
        } catch (error) {
            console.error('Ошибка при чтении данных: ', error);
            return [];
        }
    });

    const [history, setHistory] = useState<OperationHistory[]>(() => {
        try {
            const savedH = localStorage.getItem('history');
            return savedH ? JSON.parse(savedH) : [];
        } catch (error) {
            console.error('Ошибка при чтении данных: ', error);
            return [];
        }
    })

    const [dialog, setDialog] = useState(false);
    const [success, setSuccess] = useState(false);
    const [selectedTask, setSelectedTask] = useState<TaskProps | null>(null);

    const [cart, setCart] = useState<CartItem[]>(() => {
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart): []
        } catch (error) {
            console.error('Ошибка при чтении данных: ', error);
            return [];
        }
    });

    const [favorite, setFavorite] = useState<number[]>(() => {
        try {
            const savedFav = localStorage.getItem('favorite');
            return savedFav ? JSON.parse(savedFav) : []
        } catch (error) {
            return [];
        }
    });

    const [katalog, setKatalog] = useState<Reward[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [user, setUser] = useState<typeof mockUser>(() => {
        try {
            const savedUser = localStorage.getItem('user');
            return savedUser ? JSON.parse(savedUser) : mockUser;
        } catch (error) {
            return mockUser;
        }
    })

    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        try {
            const isAuthorized = localStorage.getItem('isAuthenticated');
            return isAuthorized ? JSON.parse(isAuthorized) : false
        } catch (error) {
            return false
        }
    })

    const handleAdd = (id: number) => {
        setCart(prev => {
            const existingItem = prev.find(item => item.id === id);

            if (existingItem) {
                return prev.map(item =>
                    item.id === id 
                    ? { ...item, quantity: item.quantity + 1 } 
                    : item)
            }

            return [...prev, { id, quantity: 1 }]
        })
    }

    const removeFromCart = (id: number) => {
        setCart(prev => 
            prev
                .map(item => item.id === id 
                    ? { ...item, quantity: item.quantity - 1 } 
                    : item 
                )
                .filter(item => item.quantity > 0)
        );
    }

    const handleFavorite = (id: number) => {
        setFavorite(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
    }

    const removeFromFavorite = (id: number) => {
        setFavorite(prev => prev.filter(item => item !== id));
    }

    const loadUserData = (id: number) => {
        const savedData = localStorage.getItem(`userData_${id}`);

        if (savedData) {
            const data: UserData = JSON.parse(savedData);
            setBalance(data.balance);
            setCart(data.cart);
            setFavorite(data.favorite);
            setApplications(data.applications);
            setOperations(data.operations);
            setHistory(data.history)
        } else {
            setBalance(30000);
            setCart([]);
            setFavorite([]);
            setApplications([]);
            setOperations([]);
            setHistory([]);
        }
    }

    // Получаем список наград
    async function getData() {
        try {
            setLoading(true);
            setError(false);
            const data = await getRewards();
            setKatalog(data);
        } catch(err) {
            // Показываем сообщение об ошибке, если запрос не удался
            setError(true)
        } finally {
            setLoading(false)
        }
    }

    // Загружаем каталог при первом открытии страницы
    useEffect(() => {
        getData();
    }, [])

    useEffect(() => {
        localStorage.setItem('balance', JSON.stringify(balance));
    }, [balance]);

    useEffect(() => {
        localStorage.setItem('applications', JSON.stringify(applications))
    }, [applications]);

    useEffect(() => {
        localStorage.setItem('operations', JSON.stringify(operations))
    }, [operations]);

    useEffect(() => {
        localStorage.setItem('history', JSON.stringify(history))
    }, [history]);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart]);

    useEffect(() => {
        localStorage.setItem('favorite', JSON.stringify(favorite))
    }, [favorite]);

    useEffect(() => {
        localStorage.setItem('user', JSON.stringify(user))
    }, [user]);

    useEffect(() => {
        localStorage.setItem('isAuthenticated', JSON.stringify(isAuthenticated))
    }, [isAuthenticated]);

    useEffect(() => {
        if (!isAuthenticated) return;

        const userData: UserData = {
            balance,
            cart,
            favorite,
            applications,
            operations,
            history
        }

        localStorage.setItem(`userData_${user.id}`, JSON.stringify(userData));
    }, [user.id, balance, cart, favorite, applications, operations, history])

    return (
        <Context.Provider 
            value={{ 
                balance,
                setBalance,
                applications,
                setApplications,
                operations,
                setOperations,
                history,
                setHistory,
                dialog,
                setDialog,
                success,
                setSuccess,
                selectedTask,
                setSelectedTask,
                cart,
                setCart,
                favorite,
                setFavorite,
                katalog,
                setKatalog,
                loading,
                setLoading,
                error,
                setError,
                user,
                setUser,
                isAuthenticated,
                setIsAuthenticated,
                handleAdd,
                handleFavorite,
                removeFromCart,
                removeFromFavorite,
                getData,
                loadUserData
            }}>
            { children }
        </Context.Provider>
    )
}

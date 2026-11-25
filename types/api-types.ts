/** Пользователь JSONPlaceholder */
export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

/** Пост пользователя */
export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

/** Тело запроса на создание пользователя (без id — его присваивает сервер) */
export interface Newuser {
    name: string;
    username: string;
    email: string;
}
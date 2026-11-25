import { BASE_URL } from "../utils/api-helpers";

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
// export interface NewUser {
//     name: string;
//     username: string;
//     email: string;
// }

export type NewUser = Pick<User, 'name'| 'username' | 'email'>

export type CreatedUser = NewUser & { id: number };

export type UserUpdate = Partial<NewUser>;

export type CompleteUser = Required<UserUpdate>;

export type UserRole = 'standard' | 'problem' | 'locked';

export type Credentials = {
    username: string;
    password: string;
};

export type Config = Readonly<{
    baseUrl: string;
    timeout: number;
}>;
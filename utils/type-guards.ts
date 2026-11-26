import type { User, Post } from "../types/api-types";

/** Проверяет, что значение — объект User (по полям, которые используем) */
export function isUser(value: unknown): value is User {
    // Шаг 1: это вообще объект? (null тоже 'object' — отсекаем!)
    if (typeof value !== 'object' || value === null) return false;

    // Шаг 2: приводим к "словарю неизвестных" и проверяем каждое поле
    const obj = value as Record<string, unknown>;
    return (
        typeof obj.id === 'number' &&
        typeof obj.name === 'string' &&
        typeof obj.username === 'string' &&
        typeof obj.email === 'string'
    );
}

/** Проверяет, что значение — массив User */
export function isUserArray(value: unknown): value is User[] {
    return Array.isArray(value) && value.every(isUser);
}

/** Проверяет Post */
export function isPost(value: unknown): value is Post {
    if (typeof value !== 'object' || value === null) return false;
    const obj = value as Record<string, unknown>;
    return (
        typeof obj.userId === 'number' &&
        typeof obj.id === 'number' &&
        typeof obj.title === 'string' &&
        typeof obj.body === 'string'
    );
}

export function isPostArray(value: unknown): value is Post[] {
    return Array.isArray(value) && value.every(isPost);
}
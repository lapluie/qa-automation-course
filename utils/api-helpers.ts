import { expect, type APIRequestContext } from "@playwright/test";

export const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Generic GET-хелпер: получает JSON и типизирует его как T.
 * Использование: getJson<User[]>(request, url)
 */
export async function getJson<T>(
    request: APIRequestContext,
    url: string
): Promise<T> {
    const response = await request.get(url);
    expect(response.status()).toBe(200);
    return (await response.json()) as T;
}

/**
 * Находит элемент по id в массиве любых объектов с полем id.
 * T extends { id: number } — constraint: T обязан иметь id: number
 */
export function findById<T extends { id: number }>(
    items: T[],
    id: number
) : T | undefined {
    return items.find((item) => item.id === id);
}
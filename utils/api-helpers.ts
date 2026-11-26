import { expect, type APIRequestContext } from "@playwright/test";

export const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Типизированный GET с RUNTIME-валидацией через type guard.
 */
export async function getJson<T>(
    request: APIRequestContext,
    url: string,
    guard: (data: unknown) => data is T
): Promise<T> {
    const response = await request.get(url);
    expect(response.status()).toBe(200);

    const data: unknown = await response.json();
    
    if (!guard(data)) {
        throw new Error(
            `Ответ от ${url} не соответствует ожидаемой структуре:\n` +
            JSON.stringify(data, null, 2)
        );
    }

    return data;
}

export function findById<T extends { id: number }>(
    items: T[],
    id: number
) : T | undefined {
    return items.find((item) => item.id === id);
}
/**
 * Generic-фабрика: базовые данные + частичные переопределения.
 * Partial<T> — встроенный utility type: делает все поля T опциональными.
 */
export function createData<T extends object>(
    defaults: T,
    overrides: Partial<T> = {}
) : T {
    return { ...defaults, ...overrides };
}
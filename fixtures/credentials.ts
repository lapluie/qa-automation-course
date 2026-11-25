import type { UserRole, Credentials } from "../types/api-types";

export const CREDENTIALS: Record<UserRole, Credentials> = {
    standard: { username: 'standard_user', password: 'secret_sauce' },
    problem: { username: 'problem_user', password: 'secret_sauce' },
    locked: { username: 'locked_out_user', password: 'secret_sauce' },
};
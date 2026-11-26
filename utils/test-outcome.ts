export type TestOutcome =
    | { status: 'passed'; duration: number }
    | { status: 'failed'; error: string, duration: number}
    | { status: 'skipped'; reason: string }
    | { status: 'flaky'; retries: number };

export function formatOutcome(outcome: TestOutcome): string {
    switch (outcome.status) {
        case "passed":
            return `✅ Passed за ${outcome.duration}ms`;
        case "failed":
            return `❌ Failed: ${outcome.error}`;
        case "skipped":
            return `⏭️ Skipped: ${outcome.reason}`;
        case "flaky":
            return `🔁 Flaky после ${outcome.retries} попыток`;
        default: {
            const _exhaustive: never = outcome;
            throw new Error(`Необработанный статус: ${JSON.stringify(_exhaustive)}`);
        }
    }
}
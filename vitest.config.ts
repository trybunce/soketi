import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        globals: true,
        include: ['tests/**/*.test.ts'],
        // The tests start servers on fixed ports (6001, 6002), so files must run one at a time.
        fileParallelism: false,
        testTimeout: 20_000,
        retry: Number(process.env.RETRY_TIMES || 1),
        coverage: {
            enabled: true,
            provider: 'v8',
            include: ['src/**/*.ts'],
            // Same reporters as Jest, so the Codecov upload in CI keeps working.
            reporter: ['clover', 'json', 'lcov', 'text'],
        },
    },
});

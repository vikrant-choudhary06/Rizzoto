/**
 * Prisma's default 5 s limit is too tight when every statement is a round trip
 * to a database in another region: sign-up (about 15 statements) failed with
 * "expired transaction". Row locks still keep these transactions short.
 */
export const TRANSACTION_OPTIONS = { maxWait: 10_000, timeout: 30_000 };

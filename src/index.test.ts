import { afterAll, describe, expect, it } from "vitest";

import { useFakeTimers } from "./index.ts";

describe(useFakeTimers, () => {
	// Vitest hangs if timers are still faked when tests finish
	// https://github.com/vitest-dev/vitest/issues/7790
	afterAll(() => {
		useFakeTimers().restore();
	});

	it("returns the same object when called twice", () => {
		const first = useFakeTimers();
		const second = useFakeTimers();
		expect(first).toEqual(second);
	});

	it("does not throw an error when called in another test", () => {
		expect(() => useFakeTimers()).not.toThrow();
	});
});

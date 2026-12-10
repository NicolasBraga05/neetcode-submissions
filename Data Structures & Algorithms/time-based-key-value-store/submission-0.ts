type CacheEntry = {
    value: string;
    timestamp: number;
};

class TimeMap {
    private keyStore: Map<string, CacheEntry[]>;

    constructor() {
        this.keyStore = new Map<string, CacheEntry[]>();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (!this.keyStore.has(key)) {
            this.keyStore.set(key, []);
        }

        const entries = this.keyStore.get(key)!;
        entries.push({ value, timestamp });
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        let res = '';

        const values = this.keyStore.get(key) || [];

        let l = 0;
        let r = values.length - 1;

        while (l <= r) {
            const mid = Math.floor((l + r) / 2);
            if (values[mid].timestamp <= timestamp) {
                res = values[mid].value;
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }

        return res;
    }
}
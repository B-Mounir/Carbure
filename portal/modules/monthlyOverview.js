/** Gross movements in the selected month, including transfers and uncategorized rows.
 * Group by accounting day, not the card purchase date. Accumulate in cents.
 */
export function monthlyOverview(transactions, categories) {
    const days = new Map();
    const groups = new Map();
    let credit = 0;
    let debit = 0;
    for (const row of transactions) {
        const cents = Math.round(Number(row.amount) * 100);
        if (!Number.isFinite(cents)) continue;
        const day = row.date.slice(0, 10);
        days.set(day, (days.get(day) || 0) + cents);
        if (cents >= 0) {
            credit += cents;
        } else {
            debit -= cents;
            const id = Number(row.category) || 0;
            groups.set(id, (groups.get(id) || 0) - cents);
        }
    }

    const names = new Map(categories.map(c => [Number(c.id), c.name]));
    const ranked = [...groups].sort((a, b) => b[1] - a[1]);
    const slices = ranked.slice(0, 4).map(([id, value]) => ({ id, name: id && names.get(id), value }));
    if (ranked.length > 4) {
        slices.push({ id: -1, value: ranked.slice(4).reduce((sum, pair) => sum + pair[1], 0) });
    }
    let end = 0;
    const stops = slices.map((slice, index) => {
        end += slice.value;
        return 'var(--slice-' + index + ') 0 ' + (100 * end / debit) + '%';
    });
    let cumulative = 0;
    const totals = [0];
    const dates = [...days.keys()].sort();
    for (const date of dates) {
        cumulative += days.get(date);
        totals.push(cumulative);
    }
    const high = Math.max(...totals);
    const span = high - Math.min(...totals) || 1;
    const points = totals.map((value, i) => {
        const x = i ? 400 * Number(dates[i - 1].slice(8)) / Number(dates.at(-1).slice(8)) : 0;
        return x + ',' + (6 + 88 * (high - value) / span);
    });
    return {
        credit: credit / 100, debit: debit / 100, net: cumulative / 100,
        slices, ring: stops.length ? 'conic-gradient(' + stops.join(',') + ')' : 'none',
        points: points.join(' ')
    };
}

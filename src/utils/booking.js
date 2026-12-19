const DURATION = 120;

const toMin = (t) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
};

export function isTableFree(db, restaurantId, tableId, date, time) {
    return !db.reservations.some(
        (r) =>
            r.restaurantId === restaurantId &&
            r.tableId === tableId &&
            r.date === date &&
            r.status !== "cancelled" &&
            Math.abs(toMin(r.time) - toMin(time)) < DURATION
    );
}

export function findFreeTables(db, restaurant, date, time, guests) {
    return restaurant.tables
        .filter((t) => t.seats >= guests)
        .filter((t) => isTableFree(db, restaurant.id, t.id, date, time))
        .sort((a, b) => a.seats - b.seats);
}
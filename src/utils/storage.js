import { initialData } from "../data/mockData";

const KEY = "yashil-dasturxon-db";

export function loadDB() {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
        const fresh = structuredClone(initialData);
        fresh.users = [];
        localStorage.setItem(KEY, JSON.stringify(fresh));
        return fresh;
    }
    const db = JSON.parse(raw);
    db.users ||= [];
    return db;
}

export function saveDB(db) {
    localStorage.setItem(KEY, JSON.stringify(db));
}

export function updateDB(mutator) {
    const db = loadDB();
    mutator(db);
    saveDB(db);
    return db;
}
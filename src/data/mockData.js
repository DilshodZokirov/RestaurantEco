export const initialData = {
    restaurants: [
        {
            id: 1,
            name: "Rayxon",
            address: "Toshkent, Chilonzor",
            rating: 4.7,
            workHours: "10:00 - 23:00",
            tables: [
                { id: 1, number: 1, seats: 4, status: "free" },
                { id: 2, number: 2, seats: 8, status: "free" },
                { id: 3, number: 3, seats: 2, status: "free" },
            ],
            menu: [
                { id: 1, name: "Qiyma shashlik", price: 15000, category: "Shashlik", description: "Mol go'shtidan, ko'mirda pishirilgan" },
                { id: 2, name: "Lag'mon", price: 32000, category: "Birinchi taom", description: "Qo'lda cho'zilgan lag'mon" },
                { id: 3, name: "Choy", price: 5000, category: "Ichimlik", description: "Qora yoki ko'k choy" },
            ],
            staff: [
                { id: 1, name: "Anvar", role: "waiter" },
                { id: 2, name: "Dilshod", role: "chef" },
                { id: 3, name: "Sardor", role: "manager" },
            ],
        },
    ],
    reservations: [],
    orders: [],
    reviews: [],
};
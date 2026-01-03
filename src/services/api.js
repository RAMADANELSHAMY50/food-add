// Mock Data
const MENU_ITEMS = [
    {
        id: 1,
        name: "Supreme Pizza",
        description: "Fresh mozzarella, tomato sauce, pepperoni, sausage, peppers, and onions.",
        price: 18.99,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        time: "30-40 min"
    },
    {
        id: 2,
        name: "Classic Cheeseburger",
        description: "Juicy beef patty, cheddar cheese, lettuce, tomato, and secret sauce on a brioche bun.",
        price: 12.50,
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        time: "20-30 min"
    },
    {
        id: 3,
        name: "Spicy Chicken Sandwich",
        description: "Crispy fried chicken breast, spicy mayo, pickles, and slaw.",
        price: 11.99,
        category: "Sandwiches",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        time: "15-25 min"
    },
    {
        id: 4,
        name: "Margherita Pizza",
        description: "San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.",
        price: 14.99,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        time: "25-35 min"
    },
    {
        id: 5,
        name: "Caesar Salad",
        description: "Romaine hearts, shaved parmesan, garlic croutons, and classic Caesar dressing.",
        price: 9.99,
        category: "Salads",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.3,
        time: "10-15 min"
    },
    {
        id: 6,
        name: "Sushi Platter",
        description: "Assorted nigiri and maki rolls with fresh fish and sushi rice.",
        price: 24.99,
        category: "Sushi",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        time: "40-50 min"
    },
    {
        id: 7,
        name: "Pasta Carbonara",
        description: "Spaghetti with creamy egg sauce, pancetta, and pecorino cheese.",
        price: 16.50,
        category: "Pasta",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        time: "20-30 min"
    },
    {
        id: 8,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.",
        price: 8.99,
        category: "Dessert",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        time: "15 min"
    }
];

export const getMenuItems = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MENU_ITEMS);
        }, 800); // Simulate network delay
    });
};

export const getProductById = async (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = MENU_ITEMS.find(item => item.id === parseInt(id));
            if (product) {
                resolve(product);
            } else {
                reject(new Error("Product not found"));
            }
        }, 500);
    });
};

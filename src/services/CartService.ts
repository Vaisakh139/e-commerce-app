import { Cart, selecteCarts } from "../types/cart";
import { api_local } from "./api_local"

export const saveToCart = async (cart: Cart): Promise<Cart | null> => {
    try {
        const response = await api_local.post<Cart>("/cart/add-to-cart", cart)
        return response.data;
    } catch (error) {
        return null;
    }
} 

export const getcartItems = async (id: number): Promise<selecteCarts[] | null> => {
    try {
        const res = await api_local.get<selecteCarts[]>(`/cart/items`);
        return res.data;
    } catch (error) {
        console.error("Error fetching cart items:", error);
        return null;
    }
};


import { Product } from "./product";

export interface Cart{
    productId: number,
    quantity: number,
    userId: number,
}

export interface selecteCarts{
    cartId: number;
    userId: number;
    product: Product;
}
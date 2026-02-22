import { UserRegister } from "../types/user";
import { api_local } from "./api_local";


export const register = async (user: UserRegister): Promise<boolean> => {
    
    const response = await api_local.post<UserRegister>("/register", user);
    return response.data ? true : false;
    
}
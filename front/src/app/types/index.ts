
 interface ICategory {
    id: string;
    name: string;
}

interface IOrder {
    id: number;
    status: string;
    date: Date;
    products: IProduct[];
}


 export interface  IProduct {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    image: string;
    categoryId: number;
    category?: ICategory
}


enum eRole {
    ADMIN = "admin",
    USER = "user"
}

export interface  IUser {
    id: number;
    name: string;
    email: string;
    address: string;
    phone: string;
    role: eRole;
    orders: IOrder[];

}



 interface CreateOrderDTO {//POST
   userId: number;
   products: number[];
}
 
interface LoginUserDto { //POST
    email: string;
    password: string
}

interface RegisterUserDto { // POST
    name: string;
    email: string;
    password: string;
    address: string;
    phone: string
}
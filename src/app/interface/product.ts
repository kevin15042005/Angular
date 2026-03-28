import { Rating } from "./rating";

export interface Product{
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    imageUrl: string,
    ratings: Rating
}
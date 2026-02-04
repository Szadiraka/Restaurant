import type { MealType } from "./MealType"


export type BasketType = {
    item:{
        meal: MealType,
        count: number
    }
}
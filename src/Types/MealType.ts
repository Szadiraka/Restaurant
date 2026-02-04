
export type MealRequest = {    
    idMeal: string,
    strMeal: string,
    strCategory: string,
    strArea: string,
    strMealThumb: string
};

export type MealDataRequest = {
    meals: MealRequest[]
}


export type MealType ={
    id: number,
    name: string,
    category: string,
    area: string,
    image: string,
    price: number
}

export type MealCollectionType={
    meals: MealType[],
    size: number,
    current: number,
    take: number

}


import { makeAutoObservable } from "mobx";
import type { MealType } from "../Types/MealType";
class MealRepository{

    private meals:MealType[]  = []

    constructor()
    {
        makeAutoObservable(this);
    } 
 

    getallMeals()
    {
        return this.meals;
    }

    updateMeals(meals:MealType[])
    {
        this.meals = meals;
    }

    cleanAMeals()
    {
        this.meals = [];
    } 
    
    isEmpty(){
        return this.meals.length === 0;
    }

}



export const mealStore = new MealRepository();

import { makeAutoObservable } from "mobx";
import type { CategoryType } from "../Types/CategoryTypes";
class CategoryRepository{

    private categories:CategoryType[]  = []

    constructor()
    {
        makeAutoObservable(this);
    } 
 

    getallCategories()
    {
        return this.categories;
    }

    updateCategories(categories:CategoryType[])
    {
        this.categories = categories;
    }

    cleanACategories()
    {
        this.categories = [];
    } 
    
    isEmpty(){
        return this.categories.length === 0;
    }


}

export const categoryStore = new CategoryRepository();

import { makeAutoObservable } from "mobx";
import type{ AreaType } from "../Types/AreaTypes";
class AreaRepository{

    private areas:AreaType[]  = []

    constructor()
    {
        makeAutoObservable(this);
    } 
 

    getallAreas()
    {
        return this.areas;
    }

    updateAreas(areas:AreaType[])
    {
        this.areas = areas;
    }

    cleanAreas()
    {
        this.areas = [];
    } 
    
    isEmpty(){
        return this.areas.length === 0;
    }


}

export const areaStore = new AreaRepository();
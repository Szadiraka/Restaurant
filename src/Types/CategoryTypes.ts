

export type CategoryRequest = {
    idCategory: string,
    strCategory: string
};

export type CategoryDataRequest = {
    categories: CategoryRequest[]
}

export type CategoryType =
{
    id: number,
    name: string
}

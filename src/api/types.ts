export interface Category {
    id: number;
    name: string;
    color?: string;
}

export interface Subcategory {
    id: number;
    name: string;
    categoryId: number;
}

export interface City {
    id: number;
    name: string;
}

export interface Skill {
    id: number;
    subcategoryId: number;
    name: string;
    description: string;
}

export interface User {
    id: number;
    avatarUrl: string;
    name: string;
    location: City;
    dateOfBirth: string;
    age: string;
    gender: string;
    about: string;
    liked: number;
    skillCanTeach: Skill;
    images: string[];
    subcategoriesWantToLearn: Subcategory[];
}

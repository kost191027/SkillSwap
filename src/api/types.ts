export interface Category {
    id: number;
    name: string;
    color?: string;
    icon?: string;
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
    categoryId: number;
    subcategoryId: number;
    userId: number;
    name: string;
    description: string;
    category: string;
    subcategory: string;
}

export interface User {
    id: number;
    avatarUrl: string;
    name: string;
    location: string;
    age: string;
    gender: string;
    skillCanTeach: {
        id: number;
        name: string;
        description: string;
    };
    images: string[];
    subcategoriesWantToLearn: {
        id: number;
        name: string;
    }[];
}

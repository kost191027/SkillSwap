import type { Category, Subcategory, City, Skill, User } from './types';

const BASE_URL = '/db';

const get = async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}: ${response.statusText}`);
    }
    return response.json();
};

export const getCategories = async (): Promise<{ categories: Category[]; subcategories: Subcategory[] }> => {
    return get<{ categories: Category[]; subcategories: Subcategory[] }>('/category.json');
};

export const getCities = async (): Promise<City[]> => {
    const data = await get<{ cities: City[] }>('/city.json');
    return data.cities;
};

export const getSkills = async (): Promise<Skill[]> => {
    const data = await get<{ skills: Skill[] }>('/skills.json');
    return data.skills;
};

export const getUsers = async (): Promise<User[]> => {
    const data = await get<{ users: User[] }>('/users.json');
    return data.users;
};

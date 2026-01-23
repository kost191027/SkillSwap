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
  // Добавлен дополнотельный тип Приветствие-greeting. 
  // По макету это отличается от описания - description
  // TODO - обновить users.json либо вернуть как было, но тогда информация будет дублироваться в CardSkill.tsx и SkillDescription
  greeting: string;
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

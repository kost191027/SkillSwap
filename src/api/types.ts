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
  email: string;
  password: string;
  about: string;
  email?: string;
  password?: string;
  // Добавлен дополнотельный тип Приветствие-greeting.

  // По макету это отличается от описания - description
  // TODO - обновить users.json либо вернуть как было, но тогда информация будет дублироваться в CardSkill.tsx и SkillDescription
  greeting: string;
  liked: number;
  likedUserIds?: number[];
  skillCanTeach: Skill;

  images: string[];
  subcategoriesWantToLearn: Subcategory[];
}

// JSON содержит email/password, но в доменной модели User их нет
//export type UserFromJson = User & { email: string; password: string };

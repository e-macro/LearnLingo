export interface Teacher {
    avatar_url: string;
    conditions: Condition[];
    experience: string;
    languages: Language[];
    lesson_info: string;
    lessons_done: number;
    levels: Level[];
    name: string;
    price_per_hour: number;
    rating: number;
    reviews: Review[];
    surname: string;
}

export interface Condition {
    condition: string;
}

export interface Language {
    language: string;
}

export interface Level {
    level: string;
    // level: 'A1 Beginner' | 'A2 Elementary' | 'B1 Intermediate' | 'B2 Upper-Intermediate' | 'C1 Advanced' | 'C2 Proficiency';
}

export interface Review {
    comment: string;
    reviewer_name: string;
    reviewer_rating: number;
}

export type TeacherWithKey = Teacher & { _key: string };
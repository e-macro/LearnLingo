export interface Teacher {
    avatar_url: string;
    conditions: condition[];
    experience: string;
    languages: language[];
    lesson_info: string;
    lessons_done: number;
    levels: level[];
    name: string;
    price_per_hour: number;
    rating: number;
    reviews: review[];
    surname: string;
}

export interface condition {
    condition: string;
}

export interface language {
    language: string;
}

export interface level {
    level: 'A1 Beginner' | 'A2 Elementary' | 'B1 Intermediate' | 'B2 Upper-Intermediate' | 'C1 Advanced' | 'C2 Proficiency';
}

export interface review {
    comment: string;
    reviewer_name: string;
    reviewer_rating: number;
}
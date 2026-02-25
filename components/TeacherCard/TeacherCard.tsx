'use client'

import { Teacher } from "@/types/teacher"
import Image from "next/image";
import { useState } from "react"
import { ReviewCard } from "../ReviewCard/ReviewCard";

interface TeacherCardProps {
    index: number;
    teacher: Teacher;
}

export const TeacherCard = ({ teacher }: TeacherCardProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    

    const toggleFavorite = () => {
        setIsFavorite((prev) => !prev);
    }
    return (
        <li className="flex gap-12 rounded-3xl p-6 bg-white">
            <div className="flex flex-none h-30 w-30 items-center justify-center rounded-full border-[3px] border-solid border-silver-strawberry">
                <div className="relative h-24 w-24">
                    <Image
                        src={teacher.avatar_url}
                        alt={`${teacher.name} ${teacher.surname}`}
                        width={96}
                        height={96}
                        className="h-full w-full rounded-full object-cover"
                    />
                    <svg className="absolute right-3.75 top-2.75 h-3 w-3 translate-x-1 -translate-y-1">
                        <use href="/sprite.svg#icon-online" />
                    </svg>
                </div>
            </div>
            <div className="flex flex-col gap-8 flex-1">
                <div className="flex flex-row justify-between">
                    <h2 className="flex flex-col gap-2 font-medium text-2xl leading-[100%] text-text"><span className="font-medium text-base leading-[150%] text-[#8a8a89]">Languages</span>{teacher.name} {teacher.surname}</h2>
                    <div className="flex flex-row gap-16 items-start">
                        <ul className="flex flex-row gap-2 items-center">
                            <li className="text-base font-medium leading-[150%] text-text flex flex-row gap-2 items-center after:mx-2 after:content-['|'] after:text-semi-transparent">
                                <svg className="fill-none stroke-text" width={16} height={16}>
                                    <use href="/sprite.svg#icon-book"/>
                                </svg>
                                Lessons online
                            </li>
                            <li className="text-base font-medium leading-[150%] text-text flex flex-row gap-2 items-center after:mx-2 after:content-['|'] after:text-semi-transparent">Lessons done: {teacher.lessons_done}</li>
                            <li className="text-base font-medium leading-[150%] text-text flex flex-row gap-2 items-center after:mx-2 after:content-['|'] after:text-semi-transparent">
                                <svg width={16} height={16}>
                                    <use href="/sprite.svg#icon-star"/>
                                </svg>
                                Rating: {teacher.rating}
                            </li>
                            <li className="text-base font-medium leading-[150%] text-text">Price / 1 hour: <span className="text-green-500">{teacher.price_per_hour}$</span></li>
                        </ul>
                        <button onClick={toggleFavorite}>
                            <svg className={isFavorite ? `fill-dark-salmon` : `fill-none stroke-text`} width={26} height={26}>
                                <use href='/sprite.svg#icon-heart'/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <p className="font-medium text-base leading-[150%] text-[#8a8a89]">Speaks: <span className="underline text-text">{teacher.languages.join(', ')}</span></p>
                        <p className="font-medium text-base leading-[150%] text-[#8a8a89]">Lesson info: <span className="text-text">{teacher.lesson_info}</span></p>
                        <p className="font-medium text-base leading-[150%] text-[#8a8a89]">Conditions: <span className="text-text">{teacher.conditions.join('. ')}</span></p>
                    </div>
                    <div>
                        {!isOpen ? <button className="underline font-medium text-base leading-[150%]" onClick={() => setIsOpen(true)}>Read More</button> 
                        : <div className="flex flex-col gap-8">
                            <p className="font-normal text-base leading-[150%] text-text">{teacher.experience}</p>
                            <ul className="flex flex-col gap-8">
                                {teacher.reviews.map((review, index) => (
                                    <ReviewCard key={index} {...review} />
                                ))}
                            </ul>
                        </div>  
                        }
                    </div>
                </div>
                <ul className="flex flex-row gap-4">
                    {teacher.levels.map((level, index) => (
                        <li key={index} className="font-medium text-base leading-[150%] text-text rounded-[35px] px-3 py-2 border border-semi-transparent first:bg-dark-salmon first:border-0">#{level as unknown as string}</li>
                    ))}
                </ul>
                {isOpen && <button className="w-58 bg-dark-salmon hover:bg-silver-strawberry transition duration-300 ease-in-out font-bold text-lg leading-[156%] text-text rounded-xl px-12 py-4">Book trial lesson</button>}
            </div>
        </li> 
    )
}
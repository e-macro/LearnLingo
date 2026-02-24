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
    return (
        <li className="flex gap-12 rounded-3xl p-6 bg-white">
            <div className="flex h-30 w-30 items-center justify-center rounded-full border-[3px] border-solid border-silver-strawberry">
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
            <div className="flex flex-col gap-8">
                <div className="flex flex-row ">
                    <h2 className="flex flex-col gap-2 font-medium text-2xl leading-[100%] text-text"><span className="font-medium text-base leading-[150%] text-[#8a8a89]">Languages</span>{teacher.name} {teacher.surname}</h2>
                    <div className="flex flex-row gap-16">
                        <ul className="flex flex-row gap-8">
                            <li className="text-base font-medium leading-[150%] text-text flex flex-row gap-2 justify-center after:content-['|'] after:text-">
                                <svg width={16} height={16}>
                                    <use href="/sprite.svg#icon-book"/>
                                </svg>
                                Lessons online
                            </li>
                            <li></li>
                            <li></li>
                            <li></li>
                        </ul>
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
                
            </div>
        </li> 
    )
}
'use client'

import { Teacher } from "@/types/teacher"
import Image from "next/image";
import { useState } from "react"

interface TeacherCardProps {
    index: number;
    teacher: Teacher;
}

export const TeacherCard = ({ teacher }: TeacherCardProps) => {
    const [isOpen, setIsOpen] = useState(false);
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
        </li>
    )
}
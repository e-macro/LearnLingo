import { TeacherWithKey } from "@/types/teacher";
import { TeacherCard } from "../TeacherCard/TeacherCard";

interface TeachersListProps {
    teachers: TeacherWithKey[];
}

export const TeachersList = ({ teachers }: TeachersListProps) => {
    return (
        <ul className="flex gap-8 flex-col">
                {teachers.map((teacher, index) => (
                    <TeacherCard key={teacher._key} index={index} teacher={teacher} />
                ))}
            </ul>
    )
}
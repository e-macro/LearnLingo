'use client'
import { TeacherCard } from "@/components/TeacherCard/TeacherCard"
import { db } from "@/lib/firebase/firebase"
import { Teacher } from "@/types/teacher"
import { child, get, ref } from "firebase/database"
import { useEffect, useState } from "react"

type TeacherWithKey = Teacher & { _key: string };

const Teachers = () => {
    const [teachers, setTeachers] = useState<TeacherWithKey[]>([]);
    useEffect(() => {
        const data = ref(db);
        get(child(data, '/')).then((snapshot) => {
        if (snapshot.exists()) {
        const raw = snapshot.val() as Record<string, Teacher>;

        const list: TeacherWithKey[] = Object.entries(raw).map(([key, value]) => ({
          _key: key,
          ...value,
        }));
        console.log(list);
        
        setTeachers(list);
        } else {
            console.log("No data available");
        }
        });
    }, [])
    return (
        <section className="bg-[#f8f8f8] px-32 pt-24">
            <ul className="flex gap-8 flex-col">
                {teachers.map((teacher, index) => (
                    <TeacherCard key={teacher._key} index={index} teacher={teacher} />
                ))}
            </ul>
        </section>
    )
}
export default Teachers;
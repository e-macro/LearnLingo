'use client'
import { TeacherCard } from "@/components/TeacherCard/TeacherCard"
import { db } from "@/lib/firebase/firebase"
import { Teacher } from "@/types/teacher"
import { 
    get,
    ref,
    limitToFirst,
    orderByKey,
    startAt,
    query,
    type DataSnapshot
} from "firebase/database"
import { useEffect, useState } from "react"

type TeacherWithKey = Teacher & { _key: string };

const PAGE_SIZE = 4;
const DB_PATH = "/";

function mapSnapshot(snapshot: DataSnapshot): TeacherWithKey[] {
  if (!snapshot.exists()) return [];
  const raw = snapshot.val() as Record<string, Teacher>;
  return Object.entries(raw).map(([key, value]) => ({
    _key: key,
    ...value,
  }));
}

async function loadPage(
    sourceRef: ReturnType<typeof ref>,
    pageSize: number,
    cursorKey?: string
): Promise<TeacherWithKey[]> {
    const q = cursorKey
        ? query(sourceRef, orderByKey(), startAt(cursorKey), limitToFirst(pageSize + 1))
        : query(sourceRef, orderByKey(), limitToFirst(pageSize));

    const snapshot = await get(q);
    const list = mapSnapshot(snapshot);
    return cursorKey ? list.slice(1) : list;
}

const Teachers = () => {
    const [teachers, setTeachers] = useState<TeacherWithKey[]>([]);
    const [lastKey, setLastKey] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [sourcePath, setSourcePath] = useState(DB_PATH);

    const teachersRef = ref(db, sourcePath);

    const loadFirstPage = async () => {
    setIsLoading(true);
    try {
            let list = await loadPage(ref(db, sourcePath), PAGE_SIZE);
            if (!list.length) {
                const alternativePath = sourcePath === "" ? DB_PATH : "";
                const fallbackList = await loadPage(ref(db, alternativePath), PAGE_SIZE);
                if (fallbackList.length) {
                    list = fallbackList;
                    setSourcePath(alternativePath);
                }
            }

      setTeachers(list);
      setLastKey(list.length ? list[list.length - 1]._key : null);
      setHasMore(list.length === PAGE_SIZE);
    } finally {
      setIsLoading(false);
    }
  };

  const loadNextPage = async () => {
    if (!lastKey || isLoading || !hasMore) return;

    setIsLoading(true);
    try {
        const nextPage = await loadPage(teachersRef, PAGE_SIZE, lastKey);

    if (!nextPage.length) {
        setHasMore(false);
        return;
    }
    setTeachers((prev) => [...prev, ...nextPage]);
    setLastKey(nextPage[nextPage.length - 1]._key);
    setHasMore(nextPage.length === PAGE_SIZE);
    } finally {
    setIsLoading(false);
    }
};

    useEffect(() => {
        void loadFirstPage();
    }, []);

    return (
        <section className="bg-[#f8f8f8] px-32 pt-24 pb-24">
            <ul className="flex gap-8 flex-col">
                {teachers.map((teacher, index) => (
                    <TeacherCard key={teacher._key} index={index} teacher={teacher} />
                ))}
            </ul>
            <div className="flex justify-center">
                {hasMore && (
                    <button
                    onClick={loadNextPage}
                    className="px-12 py-4 mt-16 bg-dark-salmon hover:bg-silver-strawberry transition duration-300 ease-in-out font-bold text-lg rounded-xl leading-[156%]">
                        {isLoading ? "Loading..." : hasMore ? "Load more" : "No more teachers"}
                    </button>
                )}
            </div>
        </section>
    )
}
export default Teachers;
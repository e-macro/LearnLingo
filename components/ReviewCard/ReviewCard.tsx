import { Review } from "@/types/teacher";

export const ReviewCard = (review: Review) => {
    return (
        <li className="flex flex-col gap-4">
            <div className="flex flex-col gap-0.5">
                <p className="font-medium text-base leading-[150%] text-[#8a8a89]">{review.reviewer_name}</p>
                <div className="flex flex-row gap-2">
                    <svg width={16} height={16}>
                        <use href="/sprite.svg#icon-star" />
                    </svg>
                    <p className="font-medium text-sm leading-[129%] text-text">{review.reviewer_rating}</p>
                </div>
            </div>
            <p className="font-medium text-sm leading-[150%] text-text">{review.comment}</p>
        </li>
    )
}
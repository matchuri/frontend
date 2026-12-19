"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";

import { personalRecommendationResultPageStyles } from "@/ui/styles/personalRecommendationResultPageStyles";

export default function PersonalRecommendationSelectionGuide() {
    const [isTooltipOpen, setIsTooltipOpen] = useState(false);
    const tooltipId = useId();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isTooltipOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                setIsTooltipOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsTooltipOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isTooltipOpen]);

    return (
        <div className={personalRecommendationResultPageStyles.selectionGuide}>
            <div
                ref={wrapperRef}
                className={personalRecommendationResultPageStyles.selectionGuideInfo}
                onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                        setIsTooltipOpen(true);
                    }
                }}
                onPointerLeave={(event) => {
                    if (
                        event.pointerType === "mouse" &&
                        !buttonRef.current?.matches(":focus-visible")
                    ) {
                        setIsTooltipOpen(false);
                    }
                }}
            >
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => setIsTooltipOpen(true)}
                    onFocus={() => setIsTooltipOpen(true)}
                    onBlur={() => setIsTooltipOpen(false)}
                    className={personalRecommendationResultPageStyles.selectionGuideInfoButton}
                    aria-label="메뉴 선택 안내"
                    aria-describedby={tooltipId}
                >
                    <Info
                        size={18}
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                </button>

                <div
                    id={tooltipId}
                    role="tooltip"
                    hidden={!isTooltipOpen}
                    className={personalRecommendationResultPageStyles.selectionGuideTooltip}
                >
                    <div className={personalRecommendationResultPageStyles.selectionGuideTooltipContent}>
                        <p className={personalRecommendationResultPageStyles.selectionGuideTooltipTitle}>
                            메뉴를 왜 선택하나요?
                        </p>

                        <p className={personalRecommendationResultPageStyles.selectionGuideTooltipDescription}>
                            선택한 메뉴의 특징을 취향에 반영해
                            다음 추천에서 더 잘 맞는 메뉴를 찾아드려요.
                        </p>

                        <p className={personalRecommendationResultPageStyles.selectionGuideTooltipDescription}>
                            메뉴를 선택할수록 내 취향에 가까운 추천을 받을 수 있어요.
                        </p>
                    </div>
                </div>
            </div>

            <span>
            마음에 드는 메뉴를 선택하면 다음 추천에 반영돼요.
        </span>
        </div>
    );
}
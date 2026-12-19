"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

import type { LocationSetting } from "@/features/locationSetting/domain/model/LocationSetting";
import type { PersonalRecommendation } from "@/features/personalRecommendation/domain/model/PersonalRecommendation";

import PersonalRecommendationResultCard from "@/features/personalRecommendation/ui/components/PersonalRecommendationResultCard";
import PersonalRecommendationResultActionButtons from "@/features/personalRecommendation/ui/components/PersonalRecommendationResultActionButtons";
import PersonalRecommendationSelectedResultContent from "@/features/personalRecommendation/ui/components/PersonalRecommendationSelectedResultContent";
import PersonalRecommendationSelectionGuide from "@/features/personalRecommendation/ui/components/PersonalRecommendationSelectionGuide";
import PersonalRecommendationExitConfirmModal from "@/features/personalRecommendation/ui/components/PersonalRecommendationExitConfirmModal";

import { personalRecommendationResultPageStyles } from "@/ui/styles/personalRecommendationResultPageStyles";

interface PersonalRecommendationResultContentProps {
    readonly recommendation: PersonalRecommendation;
    readonly keywords: readonly string[];
    readonly location: LocationSetting | null;
    readonly isLocationLoading: boolean;

    readonly isCompleting: boolean;
    readonly isRerolling: boolean;

    readonly onBack: () => void;
    readonly onCompleteSelection: (
        selectedCandidateId: number,
    ) => Promise<void>;
    readonly onRetryRecommendation: () => Promise<void>;
    readonly onClickRestaurant: (candidateId: number) => void;
}

const RETRY_HIGHLIGHT_DURATION_MS = 1800;

export default function PersonalRecommendationResultContent({
    recommendation,
    keywords,
    location,
    isLocationLoading,
    isCompleting,
    isRerolling,
    onBack,
    onCompleteSelection,
    onRetryRecommendation,
    onClickRestaurant,
}: PersonalRecommendationResultContentProps) {
    const [selectedCandidateId, setSelectedCandidateId] =
        useState<number | null>(
            recommendation.selectedCandidateId ?? null,
        );
    const [isExitModalOpen, setIsExitModalOpen] = useState(false);
    const [isRetryHighlighted, setIsRetryHighlighted] = useState(false);

    const isClosed = recommendation.status !== "OPEN";

    const selectedCandidate = recommendation.candidates.find(
        (candidate) =>
            candidate.id === recommendation.selectedCandidateId,
    );

    useEffect(() => {
        document.title =
            isClosed && selectedCandidate
                ? "개인 메뉴 추천: 메뉴 선택 완료 | 맛추리"
                : "개인 메뉴 추천: 메뉴 추천 결과 | 맛추리";
    }, [isClosed, selectedCandidate]);

    useEffect(() => {
        if (!isRetryHighlighted) {
            return;
        }

        const timeoutId = window.setTimeout(() => {
            setIsRetryHighlighted(false);
        }, RETRY_HIGHLIGHT_DURATION_MS);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [isRetryHighlighted]);

    const handleBack = () => {
        if (isClosed) {
            onBack();
            return;
        }

        if (isCompleting || isRerolling) {
            return;
        }

        setIsRetryHighlighted(false);
        setIsExitModalOpen(true);
    };

    const handleConfirmExit = () => {
        setIsExitModalOpen(false);
        onBack();
    };

    const handleStay = () => {
        setIsExitModalOpen(false);
        setIsRetryHighlighted(true);
    };

    const handleRetryRecommendation = async () => {
        setIsRetryHighlighted(false);

        await onRetryRecommendation();
    };

    const handleSelectCandidate = (candidateId: number) => {
        setSelectedCandidateId((currentCandidateId) =>
            currentCandidateId === candidateId
                ? null
                : candidateId,
        );
    };

    const handleCompleteSelection = async () => {
        if (selectedCandidateId === null) {
            alert("추천 메뉴를 먼저 선택해 주세요.");
            return;
        }

        setIsRetryHighlighted(false);

        await onCompleteSelection(selectedCandidateId);
    };

    if (isClosed && selectedCandidate) {
        return (
            <PersonalRecommendationSelectedResultContent
                selectedCandidate={selectedCandidate}
                keywords={keywords}
                location={location}
                isLocationLoading={isLocationLoading}
                onBack={onBack}
            />
        );
    }

    return (
        <main className={personalRecommendationResultPageStyles.page}>
            <header className={personalRecommendationResultPageStyles.header}>
                <button
                    type="button"
                    onClick={handleBack}
                    disabled={!isClosed && (isCompleting || isRerolling)}
                    className={personalRecommendationResultPageStyles.backButton}
                    aria-label="홈으로 돌아가기"
                >
                    <ArrowLeft size={22} strokeWidth={2} aria-hidden="true" />
                </button>

                <h1 className={personalRecommendationResultPageStyles.headerTitle}>
                    메뉴 추천 결과
                </h1>

                <div className={personalRecommendationResultPageStyles.headerSpacer} />
            </header>

            <div className={personalRecommendationResultPageStyles.content}>
                <section className={personalRecommendationResultPageStyles.summaryCard}>
                    <div className={personalRecommendationResultPageStyles.summaryHeader}>
                        <span className={personalRecommendationResultPageStyles.summaryEyebrow}>
                            MY TASTE
                        </span>

                        <h2 className={personalRecommendationResultPageStyles.summaryTitle}>
                            취향 프로필 요약
                        </h2>
                    </div>

                    <div className={personalRecommendationResultPageStyles.keywordGroup}>
                        {keywords.length > 0 ? (
                            keywords.map((keyword) => (
                                <span
                                    key={keyword}
                                    className={personalRecommendationResultPageStyles.keywordChip}
                                >
                                    #{keyword}
                                </span>
                            ))
                        ) : (
                            <span className={personalRecommendationResultPageStyles.emptyText}>
                                표시할 취향 정보가 없습니다.
                            </span>
                        )}
                    </div>
                </section>

                <section className={personalRecommendationResultPageStyles.resultSection}>
                    <div className={personalRecommendationResultPageStyles.resultHeader}>
                        <div className={personalRecommendationResultPageStyles.resultHeading}>
                            <span className={personalRecommendationResultPageStyles.resultEyebrow}>
                                MATCHURI PICK
                            </span>

                            <h2 className={personalRecommendationResultPageStyles.resultTitle}>
                                추천 메뉴
                            </h2>
                        </div>

                        {!isClosed && (
                            <PersonalRecommendationSelectionGuide />
                        )}
                    </div>

                    <div className={personalRecommendationResultPageStyles.cardList}>
                        {recommendation.candidates.map((candidate) => (
                            <PersonalRecommendationResultCard
                                key={candidate.id}
                                candidateId={candidate.id}
                                menuName={candidate.menuName}
                                rankNo={candidate.rankNo}
                                score={candidate.score}
                                thumbnailUrl={candidate.thumbnailUrl}
                                selected={selectedCandidateId === candidate.id}
                                disabled={isClosed}
                                onSelect={handleSelectCandidate}
                                onClickRestaurant={onClickRestaurant}
                            />
                        ))}
                    </div>
                </section>
            </div>

            <PersonalRecommendationResultActionButtons
                onRetryRecommendation={handleRetryRecommendation}
                onCompleteSelection={handleCompleteSelection}
                canCompleteSelection={selectedCandidateId !== null}
                isRetryRecommendationLoading={isRerolling}
                isCompleteSelectionLoading={isCompleting}
                isClosed={isClosed}
                isRetryHighlighted={isRetryHighlighted}
            />

            <PersonalRecommendationExitConfirmModal
                isOpen={isExitModalOpen && !isClosed}
                onLeave={handleConfirmExit}
                onStay={handleStay}
            />
        </main>
    );
}
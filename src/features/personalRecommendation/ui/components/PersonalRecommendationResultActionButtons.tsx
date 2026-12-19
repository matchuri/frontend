import { RotateCcw } from "lucide-react";
import { personalRecommendationResultActionButtonsStyles } from "@/ui/styles/personalRecommendationResultActionButtonsStyles";

interface PersonalRecommendationResultActionButtonsProps {
    readonly onRetryRecommendation: () => void;
    readonly onCompleteSelection: () => void;
    readonly canCompleteSelection: boolean;
    readonly isRetryRecommendationLoading?: boolean;
    readonly isCompleteSelectionLoading?: boolean;
    readonly isClosed?: boolean;
    readonly isRetryHighlighted?: boolean;
}

export default function PersonalRecommendationResultActionButtons({
    onRetryRecommendation,
    onCompleteSelection,
    canCompleteSelection,
    isRetryRecommendationLoading = false,
    isCompleteSelectionLoading = false,
    isClosed = false,
    isRetryHighlighted = false,
}: PersonalRecommendationResultActionButtonsProps) {
    const isActionLoading =
        isRetryRecommendationLoading || isCompleteSelectionLoading;

    return (
        <div className={personalRecommendationResultActionButtonsStyles.container}>
            <button
                type="button"
                onClick={onRetryRecommendation}
                disabled={isActionLoading || isClosed}
                className={`${personalRecommendationResultActionButtonsStyles.retryRecommendationButton} ${
                    isRetryHighlighted && !isActionLoading && !isClosed
                        ? personalRecommendationResultActionButtonsStyles.retryRecommendationButtonHighlighted
                        : ""
                }`}
            >
                {isRetryRecommendationLoading ? (
                    "재요청 중..."
                ) : (
                    <>
                        <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
                        재요청
                    </>
                )}
            </button>

            <button
                type="button"
                onClick={onCompleteSelection}
                disabled={isActionLoading || !canCompleteSelection || isClosed}
                className={`${personalRecommendationResultActionButtonsStyles.completeSelectionButton} ${
                    canCompleteSelection && !isClosed
                        ? personalRecommendationResultActionButtonsStyles.completeSelectionButtonEnabled
                        : personalRecommendationResultActionButtonsStyles.completeSelectionButtonDisabled
                }`}
            >
                {isClosed ? "선택 완료됨" : "이 메뉴로 선택"}
            </button>
        </div>
    );
}
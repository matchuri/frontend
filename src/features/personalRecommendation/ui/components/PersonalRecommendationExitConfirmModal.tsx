"use client";

import { useEffect, useRef } from "react";
import { Info } from "lucide-react";

import { personalRecommendationExitConfirmModalStyles } from "@/ui/styles/personalRecommendationExitConfirmModalStyles";

interface PersonalRecommendationExitConfirmModalProps {
    readonly isOpen: boolean;
    readonly onLeave: () => void;
    readonly onStay: () => void;
}

export default function PersonalRecommendationExitConfirmModal({
   isOpen,
   onLeave,
   onStay,
}: PersonalRecommendationExitConfirmModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const stayButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!isOpen || !dialog) {
            return;
        }

        if (!dialog.open) {
            dialog.showModal();
        }

        stayButtonRef.current?.focus();

        return () => {
            if (dialog.open) {
                dialog.close();
            }
        };
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            className={personalRecommendationExitConfirmModalStyles.modal}
            aria-labelledby="personal-recommendation-exit-confirm-title"
            aria-describedby="personal-recommendation-exit-confirm-description"
            onCancel={(event) => {
                event.preventDefault();
                onStay();
            }}
        >
            <div className={personalRecommendationExitConfirmModalStyles.icon}>
                <Info
                    size={28}
                    strokeWidth={2}
                    aria-hidden="true"
                />
            </div>

            <h2
                id="personal-recommendation-exit-confirm-title"
                className={personalRecommendationExitConfirmModalStyles.title}
            >
                아직 메뉴를 선택하지 않았어요
            </h2>

            <p
                id="personal-recommendation-exit-confirm-description"
                className={personalRecommendationExitConfirmModalStyles.description}
            >
                마음에 드는 메뉴가 없나요?
                <br />
                재요청을 통해 새로운 메뉴를 추천받을 수 있어요.
            </p>

            <div className={personalRecommendationExitConfirmModalStyles.buttonGroup}>
                <button
                    type="button"
                    onClick={onLeave}
                    className={personalRecommendationExitConfirmModalStyles.leaveButton}
                >
                    뒤로 갈래요
                </button>

                <button
                    ref={stayButtonRef}
                    type="button"
                    onClick={onStay}
                    className={personalRecommendationExitConfirmModalStyles.stayButton}
                >
                    계속 있을래요
                </button>
            </div>
        </dialog>
    );
}
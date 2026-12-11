"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchGroupRecommendationHistories } from "@/features/groupRecommendation/application/usecase/fetchGroupRecommendationHistories";
import type { GroupRecommendationHistory } from "@/features/groupRecommendation/domain/model/GroupRecommendationHistory";

export function useGroupRecommendationHistories(
    groupId: number,
) {
    const [histories, setHistories] = useState<
        readonly GroupRecommendationHistory[]
    >([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [previousGroupId, setPreviousGroupId] = useState(groupId);

    const requestSequenceRef = useRef(0);

    if (!Object.is(previousGroupId, groupId)) {
        setPreviousGroupId(groupId);
        setHistories([]);
        setIsLoading(true);
        setErrorMessage(null);
    }

    // 최초 조회 및 공통 서버 요청
    const loadHistories = useCallback(() => {
        const sequence = ++requestSequenceRef.current;

        return fetchGroupRecommendationHistories(groupId)
            .then((data) => {
                if (requestSequenceRef.current !== sequence) {
                    return;
                }

                setHistories(data);
            })
            .catch((error: unknown) => {
                if (requestSequenceRef.current !== sequence) {
                    return;
                }

                setHistories([]);

                setErrorMessage(
                    error instanceof Error
                        ? error.message
                        : "그룹 추천 결과 기록을 불러오는데 실패했습니다.",
                );
            })
            .finally(() => {
                if (requestSequenceRef.current === sequence) {
                    setIsLoading(false);
                }
            });
    }, [groupId]);

    // 사용자 재조회
    const refetchHistories = useCallback(async () => {
        setIsLoading(true);
        setErrorMessage(null);

        await loadHistories();
    }, [loadHistories]);

    useEffect(() => {
        void loadHistories();

        return () => {
            requestSequenceRef.current += 1;
        };
    }, [loadHistories]);

    return {
        histories,
        isLoading,
        errorMessage,
        refetchHistories,
    };
}
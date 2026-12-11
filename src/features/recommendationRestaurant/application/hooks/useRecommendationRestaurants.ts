"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchRecommendationRestaurants } from "@/features/recommendationRestaurant/application/usecase/fetchRecommendationRestaurants";
import {
    createRestaurantSearchRadiusSteps,
    MAX_RESTAURANT_SEARCH_RADIUS_METERS,
} from "@/features/locationSetting/domain/config/locationRadiusPolicy";

import type { RecommendationRestaurant } from "@/features/recommendationRestaurant/domain/model/RecommendationRestaurant";
import type { RecommendationRestaurantSearchContext } from "@/features/recommendationRestaurant/domain/model/RecommendationRestaurantSearchContext";
import type { LocationRadiusMeters } from "@/features/locationSetting/domain/config/locationRadiusPolicy";

interface UseRecommendationRestaurantsParams {
    readonly menuName: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly baseRadiusMeters: LocationRadiusMeters;
    readonly selectFirstRestaurant?: boolean;
}

export function useRecommendationRestaurants({
    menuName,
    latitude,
    longitude,
    baseRadiusMeters,
    selectFirstRestaurant = true,
}: UseRecommendationRestaurantsParams) {
    const canSearch =
        Boolean(menuName.trim()) &&
        Number.isFinite(latitude) &&
        Number.isFinite(longitude);

    const [restaurants, setRestaurants] = useState<
        readonly RecommendationRestaurant[]
    >([]);

    const [
        selectedRestaurantId,
        setSelectedRestaurantId,
    ] = useState<string | null>(null);

    const [isLoading, setIsLoading] = useState(canSearch);

    const [
        hasCompletedSearch,
        setHasCompletedSearch,
    ] = useState(false);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [
        effectiveRadiusMeters,
        setEffectiveRadiusMeters,
    ] = useState<LocationRadiusMeters>(
        baseRadiusMeters,
    );

    const requestSequenceRef = useRef(0);

    const searchKey = JSON.stringify([
        menuName,
        String(latitude),
        String(longitude),
        baseRadiusMeters,
        selectFirstRestaurant,
    ]);

    const [
        previousSearchKey,
        setPreviousSearchKey,
    ] = useState(searchKey);

    if (previousSearchKey !== searchKey) {
        setPreviousSearchKey(searchKey);

        setRestaurants([]);
        setSelectedRestaurantId(null);
        setErrorMessage(null);
        setEffectiveRadiusMeters(baseRadiusMeters);
        setHasCompletedSearch(false);
        setIsLoading(canSearch);
    }

    const resetSearchState = useCallback(() => {
        setRestaurants([]);
        setSelectedRestaurantId(null);
        setErrorMessage(null);
        setEffectiveRadiusMeters(baseRadiusMeters);
        setHasCompletedSearch(false);
    }, [baseRadiusMeters]);

    const loadRestaurants = useCallback(() => {
        if (!canSearch) {
            return Promise.resolve();
        }

        const currentRequestSequence =
            ++requestSequenceRef.current;

        const radiusSteps =
            createRestaurantSearchRadiusSteps(
                baseRadiusMeters,
            );

        const searchAtRadius = (
            index: number,
        ): Promise<void> => {
            const radiusMeters = radiusSteps[index];

            return fetchRecommendationRestaurants({
                menuName,
                latitude,
                longitude,
                radiusMeters,
            }).then((data) => {
                if (requestSequenceRef.current !== currentRequestSequence) {
                    return;
                }

                setEffectiveRadiusMeters(radiusMeters);

                if (data.length > 0) {
                    setRestaurants(data);

                    setSelectedRestaurantId(
                        selectFirstRestaurant
                            ? data[0]?.id ?? null
                            : null,
                    );

                    return;
                }

                const nextIndex = index + 1;

                if (nextIndex < radiusSteps.length) {
                    return searchAtRadius(nextIndex);
                }

                setRestaurants([]);
                setSelectedRestaurantId(null);
                setHasCompletedSearch(true);
            });
        };

        return searchAtRadius(0)
            .catch((error: unknown) => {
                if (requestSequenceRef.current !== currentRequestSequence) {
                    return;
                }

                setRestaurants([]);
                setSelectedRestaurantId(null);

                setErrorMessage(
                    error instanceof Error
                        ? error.message
                        : "주변 맛집을 불러오지 못했습니다.",
                );
            })
            .finally(() => {
                if (requestSequenceRef.current === currentRequestSequence) {
                    setIsLoading(false);
                }
            });
    }, [
        baseRadiusMeters,
        latitude,
        longitude,
        menuName,
        canSearch,
        selectFirstRestaurant,
    ]);

    const refetchRestaurants = useCallback(async () => {
        resetSearchState();
        setIsLoading(canSearch);

        if (!canSearch) {
            return;
        }

        await loadRestaurants();
    }, [
        canSearch,
        loadRestaurants,
        resetSearchState,
    ]);

    useEffect(() => {
        void loadRestaurants();

        return () => {
            requestSequenceRef.current += 1;
        };
    }, [loadRestaurants]);

    const selectedRestaurant =
        restaurants.find(
            (restaurant) =>
                restaurant.id === selectedRestaurantId,
        ) ?? null;

    const searchContext: RecommendationRestaurantSearchContext = {
        menuName,
        latitude,
        longitude,
        baseRadiusMeters,
        effectiveRadiusMeters,
    };

    const isExpandedSearch =
        effectiveRadiusMeters > baseRadiusMeters;

    const hasNoRestaurants =
        hasCompletedSearch &&
        !isLoading &&
        errorMessage === null &&
        restaurants.length === 0;

    const hasReachedMaximumRadius =
        effectiveRadiusMeters ===
        MAX_RESTAURANT_SEARCH_RADIUS_METERS;

    const clearRestaurantSelection = useCallback(() => {
        setSelectedRestaurantId(null);
    }, []);

    return {
        restaurants,
        selectedRestaurant,
        selectedRestaurantId,

        searchContext,

        searchRadiusSteps:
            createRestaurantSearchRadiusSteps(
                baseRadiusMeters,
            ),

        isLoading,
        errorMessage,
        isExpandedSearch,
        hasNoRestaurants,
        hasReachedMaximumRadius,

        selectRestaurant: setSelectedRestaurantId,
        clearRestaurantSelection,
        refetchRestaurants,
    };
}
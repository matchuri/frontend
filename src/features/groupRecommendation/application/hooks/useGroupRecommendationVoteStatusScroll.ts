"use client";

import { useEffect, useState } from "react";

const HEADER_HEIGHT_PX = 64;

export function useGroupRecommendationVoteStatusScroll() {
    const [voteStatusElement, setVoteStatusElement] =
        useState<HTMLDivElement | null>(null);
    const [hiddenVoteStatusElement, setHiddenVoteStatusElement] =
        useState<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!voteStatusElement) {
            return;
        }

        const scrollContainer =
            voteStatusElement.closest(".overflow-y-auto");

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry || !entry.rootBounds) {
                    return;
                }

                const isAboveViewport =
                    !entry.isIntersecting &&
                    entry.boundingClientRect.bottom <= entry.rootBounds.top;

                setHiddenVoteStatusElement(
                    isAboveViewport
                        ? voteStatusElement
                        : null,
                );
            },
            {
                root: scrollContainer,
                rootMargin: `-${HEADER_HEIGHT_PX}px 0px 0px 0px`,
                threshold: 0,
            },
        );

        observer.observe(voteStatusElement);

        return () => {
            observer.disconnect();
        };
    }, [voteStatusElement]);

    const isVoteStatusOutOfView =
        voteStatusElement !== null &&
        hiddenVoteStatusElement === voteStatusElement;

    const scrollToVoteStatus = () => {
        if (!voteStatusElement) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        voteStatusElement.focus({
            preventScroll: true,
        });

        voteStatusElement.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
        });
    };

    return {
        voteStatusRef: setVoteStatusElement,
        isVoteStatusOutOfView,
        scrollToVoteStatus,
    };
}
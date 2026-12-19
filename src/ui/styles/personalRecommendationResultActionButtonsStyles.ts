export const personalRecommendationResultActionButtonsStyles = {
    container:
        "absolute bottom-0 left-0 right-0 z-40 flex items-center gap-3 " +
        "px-5 pb-6 pt-4 " +
        "before:pointer-events-none before:absolute before:inset-x-0 before:-top-20 before:bottom-0 " +
        "before:z-0 before:bg-white/20 before:backdrop-blur-[3px] " +
        "before:[mask-image:linear-gradient(to_bottom,transparent_0%,black_60%)] " +
        "before:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_60%)] " +
        "before:content-['']",
    retryRecommendationButton:
        "relative z-10 flex h-[52px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[16px] bg-white " +
        "text-[14px] font-semibold text-gray-600 " +
        "shadow-[0_4px_16px_rgba(15,23,42,0.10)] ring-1 ring-black/[0.05] " +
        "transition-all duration-200 hover:bg-gray-50 active:scale-[0.98] " +
        "disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none",
    retryRecommendationButtonHighlighted:
        "outline-2 outline-offset-2 outline-[#FB6F00] " +
        "motion-safe:animate-[personalRecommendationRetryHighlight_600ms_ease-in-out_3]",
    completeSelectionButton:
        "relative z-10 h-[52px] min-w-0 flex-1 rounded-[16px] text-[14px] font-semibold transition-all duration-200",
    completeSelectionButtonEnabled:
        "cursor-pointer bg-[#FB6F00] text-white " +
        "shadow-[0_6px_18px_rgba(251,111,0,0.22)] hover:bg-[#E96500] active:scale-[0.98]",
    completeSelectionButtonDisabled:
        "cursor-not-allowed bg-gray-200 text-gray-400 shadow-[0_4px_14px_rgba(15,23,42,0.06)]",
} as const;
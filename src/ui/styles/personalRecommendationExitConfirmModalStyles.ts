export const personalRecommendationExitConfirmModalStyles = {
    modal:
        "fixed inset-0 m-auto h-fit max-h-[calc(100dvh_-_40px)] " +
        "w-[calc(100%_-_40px)] max-w-[440px] overflow-y-auto " +
        "rounded-[24px] bg-white px-5 pb-5 pt-8 text-center " +
        "shadow-[0_16px_40px_rgba(0,0,0,0.18)] " +
        "backdrop:bg-black/35 backdrop:backdrop-blur-[1px]",
    icon:
        "mx-auto flex h-16 w-16 items-center justify-center rounded-full " +
        "bg-orange-50 text-[#FB6F00]",
    title:
        "mx-auto mt-6 max-w-[320px] text-[19px] font-bold leading-7 " +
        "tracking-[-0.03em] text-gray-900",
    description: "mx-auto mt-3 max-w-[320px] text-[13px] leading-6 text-gray-500",
    buttonGroup: "mt-7 flex gap-3",
    leaveButton:
        "flex h-[52px] min-w-0 flex-1 cursor-pointer items-center justify-center rounded-[14px] " +
        "border border-gray-200 bg-white text-[14px] font-semibold text-gray-700 " +
        "transition-colors hover:bg-gray-50",
    stayButton:
        "flex h-[52px] min-w-0 flex-1 cursor-pointer items-center justify-center rounded-[14px] " +
        "bg-[#FB6F00] text-[14px] font-semibold text-white " +
        "transition-colors hover:bg-[#E96500]",
} as const;
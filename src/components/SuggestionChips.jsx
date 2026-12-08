import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { FiArrowRight, FiX } from "react-icons/fi";

const SuggestionChips = ({ suggestions = [], disabled = false, onSelect, resetTrigger, onClose }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (resetTrigger === 0) {
            setActiveIndex(0);
        }
    }, [resetTrigger]);

    const visibleSuggestions = useMemo(() => {
        if (!suggestions.length) {
            return { items: [], startIndex: 0 };
        }
        const windowSize = 4;
        const maxStart = Math.max(suggestions.length - windowSize, 0);
        const startIndex = Math.max(0, Math.min(activeIndex, maxStart));
        const endIndex = startIndex + windowSize;
        return {
            items: suggestions.slice(startIndex, endIndex),
            startIndex,
        };
    }, [activeIndex, suggestions]);

    if (!visibleSuggestions.items.length) {
        return null;
    }

    const handleChipClick = (absoluteIndex) => {
        if (disabled) {
            return;
        }
        const selectedSuggestion = suggestions[absoluteIndex];
        if (!selectedSuggestion) {
            return;
        }
        onSelect(selectedSuggestion.prompt);
        setActiveIndex(Math.min(absoluteIndex + 1, suggestions.length));
    };

    return (
    <div className="px-3 sm:px-4 py-2 bg-white/90 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-1.5">
                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">Suggested questions</p>
                <button
                    type="button"
                    className="p-1 rounded-full text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors duration-200"
                    aria-label="Hide suggestions"
                    onClick={onClose}
                    disabled={disabled}
                >
                    <FiX className="text-sm" />
                </button>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-1.5 pb-1">
                {visibleSuggestions.items.map((item, idx) => {
                    const absoluteIndex = visibleSuggestions.startIndex + idx;
                    const isRecommended = absoluteIndex === activeIndex;
                    const isCompleted = absoluteIndex < activeIndex;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            disabled={disabled}
                className={`group flex items-center justify-between gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-1.5 rounded-full border text-xs sm:text-sm transition-all duration-200 ${
                                isRecommended
                    ? "border-zinc-600 bg-zinc-600 text-white hover:bg-zinc-500 dark:border-zinc-200 dark:bg-zinc-200 dark:text-black dark:hover:bg-zinc-300"
                                    : isCompleted
                    ? "border-zinc-400 bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-500"
                    : "border-zinc-300 text-zinc-700 bg-white hover:bg-zinc-100 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:hover:border-zinc-600"
                } disabled:opacity-50 disabled:bg-zinc-100 disabled:border-zinc-200 disabled:text-zinc-400 dark:disabled:bg-zinc-800 dark:disabled:border-zinc-700 dark:disabled:text-zinc-600 w-full sm:w-auto text-left`}
                            onClick={() => handleChipClick(absoluteIndex)}
                        >
                            <span className="font-medium pr-1">{item.label}</span>
        <FiArrowRight className={`transition-colors duration-200 ${
                isRecommended
            ? "text-white group-hover:text-zinc-100 dark:text-black dark:group-hover:text-zinc-800"
                    : isCompleted
            ? "text-zinc-600 group-hover:text-zinc-700 dark:text-zinc-500"
            : "text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300"
                }`} />
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

SuggestionChips.propTypes = {
    suggestions: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            prompt: PropTypes.string.isRequired,
        })
    ),
    disabled: PropTypes.bool,
    onSelect: PropTypes.func.isRequired,
    resetTrigger: PropTypes.number.isRequired,
    onClose: PropTypes.func.isRequired,
};

export default SuggestionChips;

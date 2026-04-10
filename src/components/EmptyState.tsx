import { Search } from "lucide-react";

type EmptyStateProps = {
  onClear: () => void;
};

const EmptyState = ({ onClear }: EmptyStateProps) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-24">
      {/* Icon */}
      <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
        <Search size={32} className="text-zinc-600" />
      </div>

      {/* Text */}
      <div className="flex flex-col items-center gap-2">
        <h5 className="text-white font-bold">No articles found</h5>
        <p className="text-zinc-500 text-sm">
          Try adjusting your search or filters
        </p>
      </div>

      {/* Clear Button */}
      <button
        onClick={onClear}
        className="mt-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-2xl transition-colors duration-200"
      >
        Clear all filters
      </button>
    </div>
  );
};

export default EmptyState;

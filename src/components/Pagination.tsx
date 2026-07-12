type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1.5 font-mono text-sm">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-md border border-ash-2 px-3 py-1.5 text-bone disabled:opacity-30 disabled:cursor-not-allowed hover:not-disabled:border-pink cursor-pointer"
        aria-label="Previous page"
      >
        ←
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`rounded-md border px-3 py-1.5 cursor-pointer ${
            page === currentPage
              ? "border-pink bg-pink/15 text-pink"
              : "border-ash-2 text-smoke hover:text-bone"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-md border border-ash-2 px-3 py-1.5 text-bone disabled:opacity-30 disabled:cursor-not-allowed hover:not-disabled:border-pink cursor-pointer"
        aria-label="Next page"
      >
        →
      </button>
    </div>
  );
}

export default function SortBar({ sortBy, onSort }) {
    const options = [
        { value: "default", label: "Default" },
        { value: "title-az", label: "Title A→Z" },
        { value: "title-za", label: "Title Z→A" },
        { value: "year-new", label: "Year ↓ Newest" },
        { value: "year-old", label: "Year ↑ Oldest" },
    ];

    return (
        <div className="sort-bar">
            <span className="sort-label">⇅ Sort:</span>
            {options.map((o) => (
                <button
                    key={o.value}
                    className={`sort-chip${sortBy === o.value ? " active" : ""}`}
                    onClick={() => onSort(o.value)}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
}

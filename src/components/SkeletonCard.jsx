export default function SkeletonCard() {
    return (
        <div className="card skeleton-card">
            <div className="skeleton skeleton-img" />
            <div className="card-body">
                <div className="skeleton skeleton-title" />
                <div className="skeleton skeleton-text" />
                <div className="card-actions">
                    <div className="skeleton skeleton-btn" />
                    <div className="skeleton skeleton-btn" />
                </div>
            </div>
        </div>
    );
}

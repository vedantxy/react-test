export default function RatingChart({ rating }) {
    const num = parseFloat(rating) || 0;
    const pct = (num / 10) * 100;
    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (pct / 100) * circumference;
    const color = num >= 7 ? "#22c55e" : num >= 5 ? "#f0b429" : "#ef4444";

    return (
        <div className="rating-chart">
            <svg width="100" height="100" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                <circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke={color} strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    transform="rotate(-90 50 50)"
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                />
                <text x="50" y="46" textAnchor="middle" fill={color} fontSize="22" fontWeight="700" fontFamily="'Bebas Neue',cursive">
                    {num.toFixed(1)}
                </text>
                <text x="50" y="62" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10">
                    / 10
                </text>
            </svg>
        </div>
    );
}

import { useState } from "react";

export default function ShareButton({ title, id }) {
    const [copied, setCopied] = useState(false);
    const url = `${window.location.origin}/movie/${id}`;
    const text = `Check out "${title}" on FilmVault!`;

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch { /* fallback */ }
    };

    const whatsapp = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
    const twitter = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

    return (
        <div className="share-bar">
            <button className="btn btn-outline btn-sm" onClick={copyLink}>
                {copied ? "✅ Copied!" : "🔗 Copy Link"}
            </button>
            <a className="btn btn-outline btn-sm share-link" href={whatsapp} target="_blank" rel="noopener noreferrer">
                💬 WhatsApp
            </a>
            <a className="btn btn-outline btn-sm share-link" href={twitter} target="_blank" rel="noopener noreferrer">
                🐦 Twitter
            </a>
        </div>
    );
}

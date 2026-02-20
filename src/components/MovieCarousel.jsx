import { useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function MovieCarousel({ title, movies }) {
    const scrollRef = useRef(null);
    const navigate = useNavigate();

    if (!movies || movies.length === 0) return null;

    const scroll = (dir) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: dir * 280, behavior: "smooth" });
        }
    };

    return (
        <div className="carousel-section">
            <div className="carousel-header">
                <h2 className="carousel-title">{title}</h2>
                <div className="carousel-arrows">
                    <button className="carousel-arrow" onClick={() => scroll(-1)}>‹</button>
                    <button className="carousel-arrow" onClick={() => scroll(1)}>›</button>
                </div>
            </div>
            <div className="carousel-track" ref={scrollRef}>
                {movies.map((movie) => {
                    const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
                    return (
                        <div
                            key={movie.imdbID}
                            className="carousel-card"
                            onClick={() => navigate(`/movie/${movie.imdbID}`)}
                        >
                            {poster ? (
                                <img className="carousel-img" src={poster} alt={movie.Title} loading="lazy" />
                            ) : (
                                <div className="carousel-no-poster">🎬</div>
                            )}
                            <div className="carousel-info">
                                <div className="carousel-card-title">{movie.Title}</div>
                                <div className="carousel-card-year">{movie.Year}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

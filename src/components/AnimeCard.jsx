import '../css/animecard.css'

function AnimeCard({ anime, onClick, result, showResult }) {
    return (
        <div className="anime-card" onClick={onClick}>
            <div className="anime-name">{anime.title}</div>
            <div className= "result">
                {showResult && (result ? <>✔️</> : <>❌</>)}
                {result !== null && <>{anime.popularity}</>}
            </div>
            <img src={anime.image} />
        </div>
    )
}

export default AnimeCard
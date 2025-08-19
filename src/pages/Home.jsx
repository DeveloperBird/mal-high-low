import { getThreeRandomAnimes } from '../services/api.js'
import { useEffect, useState } from 'react';
import AnimeCard from '../components/AnimeCard.jsx'
import '../css/home.css'

function Home({ setScore }) {
    const [animes, setAnimes] = useState([]);
    const [result, setResult] = useState();
    const [selectId, setSelectId] = useState();

    async function fetchAnimes() {
        const anims = await getThreeRandomAnimes();
        setAnimes(anims);
        setResult(null);
        setSelectId(null);
    }

    function calculateResult(id) {
        if (selectId !== null) return;
        setSelectId(id);
        const anime = animes.find(a => a.id === id);
        const popular = Math.min(...animes.map(a => a.popularity));
        const isCorrect = anime.popularity === popular;

        setResult(isCorrect);

        if (isCorrect) {
            setScore(prev => prev + 1);
        }
        else {
            setScore(0);
        }
        
        setTimeout(fetchAnimes, 1500);
    }


    useEffect(() => {
        fetchAnimes();
    }, []);

    return (
        <div className="home-container">
            {
                animes.map((anime) =>
                    <AnimeCard
                        anime={anime}
                        key={anime.id}
                        onClick={() => calculateResult(anime.id)}
                        showResult={selectId === anime.id}
                        result={result}
                    />)
            }
        </div>

    )
}

export default Home
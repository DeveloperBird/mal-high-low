
const getRandomAnime = async () => {
    const res = await fetch("https://api.jikan.moe/v4/random/anime");
    const json = await res.json();
    const anime = json.data;

    return {
        title: anime.title || "untitled",
        image: anime.images.jpg.large_image_url,
        popularity: anime.popularity,
        id: anime.mal_id
    }
}

export const getThreeRandomAnimes = async () => {
    const promises = Array.from({length: 3}, () => getRandomAnime());
    return Promise.all(promises);
}


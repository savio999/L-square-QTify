import { useEffect, useState } from "react";
import axios from "axios";
import Section from "./Section";

export default function Sections({setLoading, loading}) {
  const [topAlbumList, setTopAlbumList] = useState([]);
  const [newAlbumList, setNewAlbumList] = useState([]);
  const [songsList, setSongsList] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const setters = [setTopAlbumList, setNewAlbumList, setSongsList, setGenres];
        const names = ["Top Albums", "New Albums", "Songs","Genres"];
        const urls = [
          "https://qtify-backend.labs.crio.do/albums/top",
          "https://qtify-backend.labs.crio.do/albums/new",
          "https://qtify-backend.labs.crio.do/songs",
          "https://qtify-backend.labs.crio.do/genres"
        ];

        const results = await Promise.allSettled(urls.map(getData));

        results.forEach((result,index) => {
            if (result.status === "fulfilled") {
                setters[index](result.value);
            } else {
                 console.error(`Fetch failed (${names[index]}):`, result.reason);
            }
        });
      } finally {
        setLoading(false);
      }
    }

    fetchAlbums();
  }, [setLoading]);

  async function getData(url) {
    const response = await axios.get(url);
    return response.data;
  }

  return (
    ! loading && (
      <>
        <Section title="Top Albums" itemList={topAlbumList} />
        <Section title="New Albums" itemList={newAlbumList} />
        <Section title="Songs" itemList={songsList} isSong={true} genres={genres.data}/>
      </>
    )
  );
}

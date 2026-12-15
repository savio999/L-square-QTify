import { useEffect, useState } from "react";
import axios from "axios";
import Section from "./Section";

export default function Sections() {
  const [topAlbumList, setTopAlbumList] = useState([]);
  const [newAlbumList, setNewAlbumList] = useState([]);

  useEffect(() => {
    const fetchAlbums = async () => {
        const results = await Promise.allSettled([
            getAlbums("https://qtify-backend.labs.crio.do/albums/top"),
            getAlbums("https://qtify-backend.labs.crio.do/albums/new")
        ]);

        if (results[0].status === "fulfilled") {
            setTopAlbumList(results[0].value);
        } else {
            console.log("Top albums fetch failed: ", results[0].reason);
        }

        if (results[1].status === "fulfilled") {
            setNewAlbumList(results[1].value);
        } else {
            console.log("Top albums fetch failed: ", results[1].reason);
        }
    }

    fetchAlbums();
  }, []);

  async function getAlbums(url) {
    try {
        const response = await axios.get(url);
        return response.data;
      } catch (error) {
        console.log("Error fetching albums: " + error);
      }
  }

  return (
    <>
        <Section title="Top Albums" albumList={topAlbumList} />
        <Section title="New Albums" albumList={newAlbumList} />
    </>
  );
}

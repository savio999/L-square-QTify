import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Grid, Typography, Button, Collapse } from "@mui/material";
import styles from "./Section.module.css";
import Album from "../Album/Album";

export default function Section({ title }) {
  const [albumList, setAlbumList] = useState([]);
  const [collapseSection, setCollapseSection] = useState(false);

  useEffect(() => {
    const getTopAlbums = async () => {
      try {
        const response = await axios.get(
          "https://qtify-backend.labs.crio.do/albums/top",
        );
        setAlbumList(response.data);
      } catch (error) {
        console.log("Error fetching albums: " + error);
      }
    };

    getTopAlbums();
  }, []);

  return (
    <Box className={styles.section}>
      <Box className={styles.sectionHeader}>
        <Typography component="h2" className={styles.sectionTitle}>
          {title}
        </Typography>
        <Button
          sx={{ textTransform: "none" }}
          onClick={() => {
            setCollapseSection(!collapseSection);
          }}
        >
          {collapseSection ? "Collapse" : "Show all" }
        </Button>
      </Box>
      <Grid container>
        {albumList.slice(0, 7).map((album) => (
          <Grid size={12 / 7} key={album.id}>
            <Album
              title={album.title}
              image={album.image}
              likeText={`${album.follows} Follows`}
            />
          </Grid>
        ))}
      </Grid>
      <Collapse in={collapseSection}>
        <Grid container>
          {albumList.slice(7).map((album) => (
            <Grid size={12 / 7} key={album.id}>
              <Album
                title={album.title}
                image={album.image}
                likeText={`${album.follows} Follows`}
              />
            </Grid>
          ))}
        </Grid>
      </Collapse>
    </Box>
  );
}

import { useState} from "react";
import { Box, Grid, Typography, Button, Collapse} from "@mui/material";
import styles from "./Section.module.css";
import Album from "../Album/Album";
import Carousal from "../Carousal/Carousal";

export default function Section({ title, albumList }) {
  const [collapseSection, setCollapseSection] = useState(false);
  const carousalItems = albumList.map(album => {
    return {
        key: album.id,
        content: (
             <Album
              title={album.title}
              image={album.image}
              likeText={`${album.follows} Follows`}
            />
        )
    }
  });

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
      <Box>
        {(!collapseSection) && <Carousal items={carousalItems} />}
      </Box>
      <Collapse in={collapseSection}>
        <Grid container spacing={3}>
          {albumList.map((album) => (
            <Grid size={{xs:12, sm:6,  md:3, lg: 12/7}} key={album.id}>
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

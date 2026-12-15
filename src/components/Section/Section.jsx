import { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Collapse,
  Tabs,
  Tab,
} from "@mui/material";
import styles from "./Section.module.css";
import Album from "../Album/Album";
import Carousal from "../Carousal/Carousal";
import {TabPanel, TabContext} from '@mui/lab';

export default function Section({ title, itemList, isSong = false, genres=[] }) { 
  const [collapseSection, setCollapseSection] = useState(false);
  const [songTabValue, setSongTabValue] = useState("all");

  const carousalItems = itemList.map((item) => {
    return {
      key: item.id,
      genre: item?.genre?.key,
      content: (
        <Album
          title={item.title}
          image={item.image}
          likeText={isSong ? `${item.likes} Likes` : `${item.follows} Follows`}
        />
      ),
    };
  });

  return (
    <Box className={styles.section}>
      <Box className={styles.sectionHeader}>
        <Typography component="h2" className={styles.sectionTitle}>
          {title}
        </Typography>
        {!isSong && (
          <Button
            sx={{ textTransform: "none" }}
            onClick={() => {
              setCollapseSection(!collapseSection);
            }}
          >
            {collapseSection ? "Collapse" : "Show all"}
          </Button>
        )}
      </Box>
      <Box>
        {
            isSong ? (
                <TabContext value={songTabValue}>
                    <Tabs value={songTabValue} onChange={(e,v) => setSongTabValue(v)}>
                    <Tab label="All" className={styles.songTab} value="all" />
                    {genres.map((genre) => (
                            <Tab label={genre.label} className={styles.songTab} value={genre.key} key={genre.key}/>
                        ))
                    }
                    </Tabs>
                    <TabPanel value="all">
                        <Carousal items={carousalItems} />
                    </TabPanel>
                     {genres.map((genre) => (
                            <TabPanel value={genre.key}  key={genre.key}>
                                <Carousal items={carousalItems.filter( item => item.genre === genre.key)} />
                            </TabPanel>
                        )
                    )}
                </TabContext>
            ) : (
                !collapseSection && <Carousal items={carousalItems} />
            )        
        }
        
      </Box>
      <Collapse in={collapseSection}>
        <Grid container spacing={3}>
          {itemList.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 3, lg: 12 / 7 }} key={item.id}>
              <Album
                title={item.title}
                image={item.image}
                likeText={
                  isSong ? `${item.likes} Likes` : `${item.follows} Follows`
                }
              />
            </Grid>
          ))}
        </Grid>
      </Collapse>
    </Box>
  );
}

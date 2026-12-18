import { useState } from "react";
import styles from "./Album.module.css";
import {
  Card,
  CardMedia,
  CardActionArea,
  CardActions,
  Box,
  Chip,
  Typography,
  Skeleton
} from "@mui/material";

export default function Album({title,image, likeText}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  return (
    <Box className={styles.albumContainer}>
      <Card className={styles.album}>
        <CardActionArea>
          {!imageLoaded && (
            <Skeleton
              variant="rectangular"
              width="100%"
              height={170}
              animation="wave"
            />
          )}

          <CardMedia
            component="img"
            height="170"
            image={image}
            alt={title}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(false)}
            sx={{ display: imageLoaded ? "block" : "none" }}
          />
        </CardActionArea>
        <CardActions>
          <Chip label={likeText} className={styles.likes} />
        </CardActions>
      </Card>
      <Typography className={styles.albumTitle}>{title}</Typography>
    </Box>
  );
}

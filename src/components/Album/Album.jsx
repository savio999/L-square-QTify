import styles from "./Album.module.css";
import {
  Card,
  CardMedia,
  CardActionArea,
  CardActions,
  Box,
  Chip,
  Typography
} from "@mui/material";

export default function Album({title,image, likeText}) {
  return (
    <Box className={styles.albumContainer}>
      <Card className={styles.album}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="170"
            image= {image}
            alt= {title}
          />
        </CardActionArea>
        <CardActions>
          <Chip label={likeText} className={styles.likes}/>
        </CardActions>
      </Card>
      <Typography className={styles.albumTitle}>{title}</Typography>
    </Box>
  );
}

import { useState } from "react";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

function MyCollapse() {
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} Content
      </Button>

      <Collapse in={open}>
        <Box sx={{ p: 2, bgcolor: "lightblue" }}>
          <Typography>
            Hello! This is collapsible content.
          </Typography>
        </Box>
      </Collapse>
    </Box>
  );
}

export default MyCollapse;
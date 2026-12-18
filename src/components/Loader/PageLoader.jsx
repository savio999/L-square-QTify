import {Backdrop, CircularProgress} from "@mui/material";

export function PageLoader({isViewable}) {
    return (
        <Backdrop
            open={isViewable}
            sx={{
                backgroundColor: "var(--mui-palette-common-black)",
                color: "var(--mui-palette-primary-main)"
            }}
        >
            <CircularProgress 
                size= {40}
                sx={{
                    color: "var(--mui-palette-secondary-main)",
                }}
            />

            <CircularProgress 
                color="inherit" 
                size={60}
                sx={{
                    position: "absolute",               
                }}
            />

            
        </Backdrop>
    );
}
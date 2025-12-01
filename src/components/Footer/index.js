import { GitHub, Instagram, LinkedIn } from "@mui/icons-material";
import { Box, Grid, Typography } from "@mui/material";
import useResponsive from "../../hooks/useResponsive";

const Footer = () => {
  const isDesktop = useResponsive();

  return (
    <Box
      sx={{
        // height: "10%",
        // width: isDesktop ? "100%" : "80%",
        // backgroundColor: "black",
        position: "fixed",
        bottom: 0,
        left: 0,
      }}
    >
      <Grid
        container
        spacing={2}
        sx={{ padding: 2, alignItems: "center", gap: 50 }}
      >
        {/* Developer Name */}
        <Grid
          item
          xs={isDesktop ? 3 : 12}
          sx={{
            display: "flex",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: "white" }}>
            Developed by Rohit Kumar Yadav
          </Typography>
        </Grid>

        {/* Spacer */}
        <Grid item xs={isDesktop ? 7 : 2}></Grid>

        {/* Social Icons */}
        <Grid
          item
          xs={isDesktop ? 0.5 : 2}
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 3,
          }}
        >
          <a
            href="https://github.com/rohityadav15"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub style={{ fontSize: 30, color: "white" }} />
          </a>
          <a
            href="https://www.instagram.com/royadav1031/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram style={{ fontSize: 30, color: "white" }} />
          </a>
          <a
            href="https://www.linkedin.com/in/rohityadav102002/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedIn style={{ fontSize: 30, color: "white" }} />
          </a>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;

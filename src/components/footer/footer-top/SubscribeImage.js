import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";

const SubscribeImage = () => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const width = isSmall ? 200 : 307;
  const height = isSmall ? 160 : 233;

  return (
    <Box
      component="img"
      src="/static/landing-page/subscribe-phone.png"
      alt="Subscribe - smartphone with envelope, natural products and leaf logo"
      sx={{
        width: "100%",
        height: "auto",
        maxWidth: width,
        maxHeight: height,
        objectFit: "contain",
        display: "block",
      }}
    />
  );
};

export default SubscribeImage;

import React from "react";
import { Grid, Typography } from "@mui/material";
import { Box } from "@mui/system";
import H1 from "../typographies/H1";
import { CustomStackFullWidth } from "../../styled-components/CustomStyles.style";
import { Skeleton } from "@mui/material";
import { isObjectEmpty } from "../../utils/CustomFunctions";
import CustomContainer from "../container";
export const PolicyShimmer = () => (
  <CustomStackFullWidth>
    <Skeleton variant="text" width="100%" height="20px" />
    <Skeleton variant="text" width="70%" height="20px" />
    <Skeleton variant="text" width="50%" height="20px" />
  </CustomStackFullWidth>
);
const PolicyPage = (props) => {
  const { title, data, isFetching, banner, titleHeading } = props;
  return (
    <CustomContainer>
      <Box minHeight="80vh">
        <Grid container item md={12} xs={12} spacing={0} mt={0}>
          <Grid
            item
            md={12}
            xs={12}
            alignItems="center"
            justifyContent="center"
            sx={{ mt: 6,mb: 6 }}
          >
            {titleHeading === "h2" ? (
              <Typography
                component="h2"
                fontWeight={700}
                textAlign="center"
                sx={{
                  fontSize: { xs: "15px", md: "22px" },
                  lineHeight: { xs: "10px", md: "30px" },
                  ...(banner ? { fontSize: { xs: "24px", md: "36px" }, mb: 6 } : {}),
                }}
              >
                {title}
              </Typography>
            ) : (
              <H1
                text={title}
                sx={
                  banner
                    ? { fontSize: { xs: "24px", md: "36px", mb: 6 } }
                    : undefined
                }
              />
            )}
          </Grid>
          {banner && (
            <Grid item md={12} xs={12} sx={{ display: "flex", justifyContent: "center", mt: 1.5, mb: 0.25 }}>
              <Box
                sx={{
                  maxWidth: { xs: "90%", md: "55%" },
                  borderRadius: "12px",
                  overflow: "hidden",
                  "& img": {
                    width: "100%",
                    height: "auto",
                    display: "block",
                  },
                }}
              >
                <img src={banner} alt={title} />
              </Box>
            </Grid>
          )}
          <Grid item md={12} xs={12} sx={{ paddingBottom: "4px" }}>
            <Box
              sx={{
                textAlign: "center",
                "& p": { margin: "0 0 0.2em 0" },
                "& p:last-child": { marginBottom: 0 },
                "& h2, & h3, & h4": { margin: "0.25em 0 0.15em 0" },
              }}
            >
              {isFetching ? (
                <PolicyShimmer />
              ) : (
                data &&
                !isObjectEmpty(data) && (
                  <div dangerouslySetInnerHTML={{ __html: data }}></div>
                )
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </CustomContainer>
  );
};

export default PolicyPage;

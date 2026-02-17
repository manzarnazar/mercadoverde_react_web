import React from "react";
import { Typography, Skeleton } from "@mui/material";
import { Box } from "@mui/system";
import H1 from "../typographies/H1";
import { CustomStackFullWidth } from "../../styled-components/CustomStyles.style";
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
      <Box
        sx={{
          minHeight: "80vh",
          py: { xs: 4, md: 8 },
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          bgcolor: "background.default",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: { xs: "100%", md: 900 },
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 3,
            overflow: "hidden",
          }}
        >
          {/* Header strip with primary color */}
          <Box
            sx={{
              bgcolor: "primary.main",
              color: "primary.contrastText",
              textAlign: "center",
              px: { xs: 2.5, md: 4 },
              py: { xs: 2, md: 3 },
            }}
          >
            {titleHeading === "h2" ? (
              <Typography
                component="h2"
                fontWeight={700}
                sx={{
                  fontSize: { xs: "15px", md: "22px" },
                  lineHeight: { xs: "20px", md: "30px" },
                  ...(banner
                    ? { fontSize: { xs: "24px", md: "28px" } }
                    : {}),
                }}
              >
                {title}
              </Typography>
            ) : (
              <H1
                text={title}
                sx={{
                  color: "inherit",
                  fontSize: banner
                    ? { xs: "24px", md: "28px" }
                    : { xs: "15px", md: "22px" },
                }}
              />
            )}
          </Box>

          {/* Optional banner inside the card */}
          {banner && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 3,
                px: { xs: 2.5, md: 4 },
              }}
            >
              <Box
                sx={{
                  maxWidth: { xs: "90%", md: "70%" },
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
            </Box>
          )}

          {/* Main policy content */}
          <Box
            sx={{
              p: { xs: 2.5, md: 4 },
              textAlign: "left",
              "& p": { margin: "0 0 0.4em 0" },
              "& p:last-child": { marginBottom: 0 },
              "& h2, & h3, & h4": { margin: "0.5em 0 0.25em 0" },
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
        </Box>
      </Box>
    </CustomContainer>
  );
};

export default PolicyPage;

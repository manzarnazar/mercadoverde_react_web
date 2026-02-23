import {
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import {
  CustomBoxFullWidth,
  CustomStackFullWidth,
} from "styled-components/CustomStyles.style";
import CustomContainer from "../../container";
import HeroLocationForm from "./HeroLocationForm";
import HeroTitleSection from "./HeroTitleSection";
import DollarSignHighlighter from "components/DollarSignHighlighter";

const HeroSection = ({ landingPageDataheroSection, children }) => {
  const theme = useTheme();

  return (
    <CustomContainer>
      <CustomBoxFullWidth
        sx={{
          padding: { xs: "0 13px", md: "0 30px" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <CustomStackFullWidth spacing={2} sx={{ mb: 3, maxWidth: "780px", margin: "0 auto" }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "18px", sm: "30px", md: "40px" },
              fontWeight: "bold",
              color: theme.palette.text.primary,
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            <DollarSignHighlighter theme={theme} text={landingPageDataheroSection?.header_title} />
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "12px", sm: "16px" },
              fontWeight: "400",
              color: theme.palette.text.secondary,
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            {landingPageDataheroSection?.header_sub_title}
          </Typography>
        </CustomStackFullWidth>
        <Box sx={{ marginTop: { xs: "1rem", md: "1.5rem" }, width: "100%", maxWidth: "780px", marginInline: "auto" }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "14px", sm: "16px", md: "20px" },
              fontWeight: "500",
              color: theme.palette.text.primary,
              textAlign: "center",
              lineHeight: 1.2,
              marginBottom: { xs: "10px", md: "1rem" },
            }}
          >
            {landingPageDataheroSection?.header_tag_line}
          </Typography>
          <HeroTitleSection landingPageData={landingPageDataheroSection} />
        </Box>
      </CustomBoxFullWidth>
    </CustomContainer>
  );
};

export default HeroSection;

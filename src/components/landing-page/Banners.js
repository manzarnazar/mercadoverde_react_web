import { Stack, alpha } from "@mui/material";
import { Box } from "@mui/system";
import React from "react";
import Slider from "react-slick";
import {
  CustomStackFullWidth,
  SliderCustom,
} from "styled-components/CustomStyles.style";
import CustomImageContainer from "../CustomImageContainer";
import CustomContainer from "../container";
import NextImage from "components/NextImage";
import { ensureHttps } from "utils/CustomFunctions";

const Banners = ({ promotionalBanner, isSmall, feature }) => {
  const infiniteManage = () => {
    if (isSmall) {
      if (promotionalBanner?.length === 1) {
        return false;
      } else {
        return true;
      }
    } else {
      if (promotionalBanner?.length > 3) {
        return true;
      } else {
        return false;
      }
    }
  };

  const slidesToShowManage = () => {
    if (isSmall) {
      return 1;
    } else {
      if (promotionalBanner?.length > 2) {
        return 2;
      } else if (promotionalBanner?.length === 2) {
        return 2;
      } else {
        return 1;
      }
    }
  };
  const twoItemManage = () => {
    return (
      <CustomStackFullWidth
        justifyContent="center"
        flexDirection="row"
        gap="20px"
      >
        {/* <Grid container spacing={2}> */}
        {promotionalBanner?.map((item, index) => {
          return (
            <Box
              key={index}
              sx={{
                border: (theme) =>
                  `0.828571px solid ${alpha(theme.palette.primary.main, 0.15)}`,
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                lineHeight: 0,
                "& img": {
                  display: "block",
                  maxWidth: "100%",
                  height: "auto",
                  width: "auto",
                  objectFit: "contain",
                },
              }}
            >
              <img
                src={ensureHttps(item)}
                alt="banners"
                loading="lazy"
                decoding="async"
                style={{ borderRadius: "20px" }}
              />
            </Box>
          );
        })}
      </CustomStackFullWidth>
    );
  };
  const sliderManage = () => {
    return (
      <SliderCustom
        sx={{
          "& .slick-slider": {
            "& .slick-slide": {

              "img": {
                width: "100%",
              }
            },
          },
        }}
      >
        <Slider {...settings}>
          {promotionalBanner?.map((item, index) => {
            return (
              <Box
                key={index}
                sx={(theme) => ({
                  border: `0.828571px solid ${alpha(
                    theme.palette.primary.main,
                    0.15
                  )}`,
                  position: "relative",

                  width: "100%",
                  borderRadius: "20px",
                  overflow: "hidden",
                  aspectRatio: "3/1",
                  [theme.breakpoints.down("sm")]: {
                    aspectRatio: "4/3", // taller on mobile
                  },
                  "img": {
                    height: "100%",
                    maxWidth: "100%",
                    width: "100%",


                    // border: "1px solid"
                  }
                })}
              >
                <NextImage
                  src={item}
                  alt="banners"
                  height={300}
                  width={640}
                  objectFit="cover"
                  borderRadius="20px"

                />
              </Box>
            );
          })}
        </Slider>
      </SliderCustom>
    );
  };
  const settings = {
    dots: false,
    infinite: infiniteManage(),
    slidesToShow: slidesToShowManage(),
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const singleImageManage = () => {
    return (
      <Stack
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={(theme) => ({
            border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
            position: "relative",

            borderRadius: "5px",
            width: "100%",
            aspectRatio: "3/1",
            [theme.breakpoints.down("sm")]: {
              aspectRatio: "4/3", // taller on mobile
            },
            "img": {
              width: "100%",
              height: "100%",
              objectFit: "cover",
              // border: "1px solid"
            }
          })}
        >
          <NextImage
            src={promotionalBanner[0]?.img}
            alt="banners"
            height={175}
            width={1250}
            objectFit="cover"
            borderRadius="5px"

          />
        </Box>
      </Stack>
    );
  };
  const handleContent = () => {
    if (isSmall) {
      if (promotionalBanner?.length === 1) {
        return <>{singleImageManage()}</>;
      } else {
        return <>{sliderManage()}</>;
      }
    } else {
      if (promotionalBanner?.length === 1) {
        return <>{singleImageManage()}</>;
      } else if (promotionalBanner?.length === 2) {
        return <>{twoItemManage()}</>;
      } else {
        return <>{sliderManage()}</>;
      }
    }
  };
  return (
    <CustomContainer>
      <Stack sx={{ marginY: isSmall ? "22px" : "40px" }}>
        {handleContent()}
      </Stack>
    </CustomContainer>
  );
};

export default Banners;

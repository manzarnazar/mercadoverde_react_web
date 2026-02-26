import {
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { t } from "i18next";
import {
  CustomBoxFullWidth,
} from "styled-components/CustomStyles.style";
import React from "react";
import { alpha, Box } from "@mui/system";
import { useTheme } from "@emotion/react";
import InputLabel from "@mui/material/InputLabel";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { toast } from "react-hot-toast";

const IMAGE_ACCEPT = "image/jpeg,image/jpg,image/png,image/gif,image/webp";
const CURP_RFC_ACCEPT = "image/jpeg,image/jpg,image/png,application/pdf";
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

const BusinessTin = ({
  RestaurantJoinFormik,
  tinCertificateUploadHandler,
  ineFrontUploadHandler,
  ineBackUploadHandler,
  cofeprisFile,
  setCofeprisFile,
  cofeprisUploadHandler,
}) => {
  const theme = useTheme();

  const handleTinCertificateChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const fileExtension = selected.name.split('.').pop().toLowerCase();
      if (['js', 'php'].includes(fileExtension)) {
        toast.error(t("File type not supported"));
        e.target.value = '';
        return;
      }
      if (selected.size > MAX_FILE_SIZE) {
        toast.error(t("File size must be less than 2 MB"));
        e.target.value = '';
        return;
      }
      tinCertificateUploadHandler(selected);
    } else {
      tinCertificateUploadHandler(null);
    }
    e.target.value = '';
  };

  const handleIneFrontChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const fileExtension = selected.name.split('.').pop().toLowerCase();
      if (['js', 'php'].includes(fileExtension)) {
        toast.error(t("File type not supported"));
        e.target.value = '';
        return;
      }
      if (selected.size > MAX_FILE_SIZE) {
        toast.error(t("File size must be less than 2 MB"));
        e.target.value = '';
        return;
      }
      if (!selected.type.startsWith("image/")) {
        toast.error(t("Please upload an image file"));
        e.target.value = '';
        return;
      }
      ineFrontUploadHandler(selected);
    }
    e.target.value = '';
  };

  const handleIneBackChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const fileExtension = selected.name.split('.').pop().toLowerCase();
      if (['js', 'php'].includes(fileExtension)) {
        toast.error(t("File type not supported"));
        e.target.value = '';
        return;
      }
      if (selected.size > MAX_FILE_SIZE) {
        toast.error(t("File size must be less than 2 MB"));
        e.target.value = '';
        return;
      }
      if (!selected.type.startsWith("image/")) {
        toast.error(t("Please upload an image file"));
        e.target.value = '';
        return;
      }
      ineBackUploadHandler(selected);
    }
    e.target.value = '';
  };

  const handleCofeprisChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      const fileName = selected.name;
      const fileExtension = fileName.split('.').pop().toLowerCase();
      const forbiddenExtensions = ['js', 'php'];
      if (forbiddenExtensions.includes(fileExtension)) {
        toast.error(t("File type not supported"));
        e.target.value = '';
        return;
      }
      if (selected.size > MAX_FILE_SIZE) {
        toast.error(t("File size must be less than 2 MB"));
        e.target.value = '';
        return;
      }
      setCofeprisFile(selected);
      cofeprisUploadHandler(selected);
    }
  };

  const uploadBoxSx = {
    width: "100%",
    minHeight: "100px",
    border: `2px dashed ${alpha(theme.palette.neutral[400], 0.6)}`,
    padding: "1.25rem",
    borderRadius: "8px",
    backgroundColor: alpha(theme.palette.neutral[500], 0.08),
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      borderColor: theme.palette.primary.main,
      backgroundColor: alpha(theme.palette.primary.main, 0.06),
    },
  };

  const renderUploadField = ({ label, restrictionText, inputId, accept, displayValue, onChange, required = true }) => (
    <Stack spacing={1}>
      <InputLabel sx={{ fontWeight: 600, fontSize: { xs: "12px", sm: "14px" }, color: theme.palette.text.primary }}>
        {label} {required && <Typography component="span" color="error">*</Typography>}
      </InputLabel>
      <Typography fontSize="12px" sx={{ color: alpha(theme.palette.neutral[600], 0.9) }}>
        {restrictionText}
      </Typography>
      <Box component="label" htmlFor={inputId} sx={uploadBoxSx}>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
          <CloudUploadIcon sx={{ fontSize: "2rem", color: alpha(theme.palette.neutral[600], 0.7) }} />
          <Typography fontSize="13px" sx={{ color: alpha(theme.palette.neutral[600], 0.8) }}>
            {displayValue || t("Select a file here")}
          </Typography>
        </Stack>
        <input id={inputId} type="file" hidden accept={accept} onChange={onChange} />
      </Box>
    </Stack>
  );

  const curpRfcDisplay = RestaurantJoinFormik.values.tin_certificate_image && typeof RestaurantJoinFormik.values.tin_certificate_image === "object" && RestaurantJoinFormik.values.tin_certificate_image.name
    ? RestaurantJoinFormik.values.tin_certificate_image.name
    : null;
  const ineFrontDisplay = RestaurantJoinFormik.values.ine_image && typeof RestaurantJoinFormik.values.ine_image === "object" && RestaurantJoinFormik.values.ine_image.name
    ? RestaurantJoinFormik.values.ine_image.name
    : null;
  const ineBackDisplay = RestaurantJoinFormik.values.ine_back_image && typeof RestaurantJoinFormik.values.ine_back_image === "object" && RestaurantJoinFormik.values.ine_back_image.name
    ? RestaurantJoinFormik.values.ine_back_image.name
    : null;
  const cofeprisDisplay = cofeprisFile?.name || null;

  return (
    <CustomBoxFullWidth>
      <Typography fontSize={{ xs: "16px", sm: "18px" }} fontWeight="600" textAlign="left" p={{ xs: 1.2, sm: 2 }} sx={{
        borderBottom: `1px solid ${alpha(theme.palette.neutral[400], 0.2)}`,
        color: theme.palette.text.primary,
      }}>
        {t("Identity Info")}
      </Typography>

      <Stack px={2} py={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            {renderUploadField({
              label: t("CURP/RFC"),
              restrictionText: t("JPG, JPEG, PNG, PDF. Max 2 MB"),
              inputId: "curp-rfc-certificate-input",
              accept: CURP_RFC_ACCEPT,
              displayValue: curpRfcDisplay,
              onChange: handleTinCertificateChange,
            })}
          </Grid>
          <Grid item xs={12} sm={4}>
            {renderUploadField({
              label: t("INE (Mexican national ID) - Front"),
              restrictionText: t("JPG, JPEG, PNG. Max 2 MB"),
              inputId: "ine-image-front",
              accept: IMAGE_ACCEPT,
              displayValue: ineFrontDisplay,
              onChange: handleIneFrontChange,
            })}
          </Grid>
          <Grid item xs={12} sm={4}>
            {renderUploadField({
              label: t("INE (Mexican national ID) - Back"),
              restrictionText: t("JPG, JPEG, PNG. Max 2 MB"),
              inputId: "ine-image-back",
              accept: IMAGE_ACCEPT,
              displayValue: ineBackDisplay,
              onChange: handleIneBackChange,
            })}
          </Grid>
          <Grid item xs={12} sm={4}>
            {renderUploadField({
              label: t("COFEPRIS") + " (" + t("Optional") + ")",
              restrictionText: t("JPG, JPEG, PNG, PDF. Max 2 MB"),
              inputId: "cofepris-file-input",
              accept: CURP_RFC_ACCEPT,
              displayValue: cofeprisDisplay,
              onChange: handleCofeprisChange,
              required: false,
            })}
            <Typography component="span" fontSize="12px" sx={{ display: "block", mt: 0.5 }}>
              <a
                href="https://www.instagram.com/a.canna.mex"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: theme.palette.primary.main, textDecoration: "none" }}
              >
                {t("Get COFEPRIS")}
              </a>
            </Typography>
          </Grid>
        </Grid>
      </Stack>
    </CustomBoxFullWidth>
  );
};

export default BusinessTin;

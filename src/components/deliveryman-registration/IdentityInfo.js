import { Grid, Stack, Typography } from "@mui/material";
import { t } from "i18next";
import {
  CustomBoxFullWidth,
  CustomStackFullWidth,
} from "styled-components/CustomStyles.style";
import React from "react";
import { alpha, Box } from "@mui/system";
import { useTheme } from "@emotion/react";
import InputLabel from "@mui/material/InputLabel";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { toast } from "react-hot-toast";

const acceptedFileFormats = ".pdf,.jpeg,.jpg,.png,.gif,.webp";
const acceptedImageFormats = ".jpeg,.jpg,.png,.gif,.webp";
const maxFileSize = 2 * 1024 * 1024; // 2MB

const DocumentUploadField = ({
  label,
  fieldKey,
  file,
  onFileChange,
  formikTouched,
  formikError,
  handleFieldChange,
  acceptFormats = acceptedFileFormats,
  hintText = "JPG, JPEG, PNG, PDF. Max 2 MB",
  required = true,
}) => {
  const theme = useTheme();

  const handleChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    const fileName = selected.name;
    const ext = fileName.split(".").pop()?.toLowerCase();
    if (["js", "php"].includes(ext)) {
      toast.error(t("File type not supported"));
      e.target.value = "";
      return;
    }
    if (selected.size > maxFileSize) {
      toast.error(t("File size must be less than 2 MB"));
      e.target.value = "";
      return;
    }
    onFileChange(selected);
    handleFieldChange(fieldKey, selected);
    e.target.value = "";
  };

  const inputId = `doc-${fieldKey}`;

  return (
    <Stack spacing={1}>
      <InputLabel
        sx={{
          fontWeight: 600,
          fontSize: { xs: "12px", sm: "14px" },
          color: theme.palette.text.primary,
        }}
      >
        {label}
        {required && " *"}
      </InputLabel>
      <Typography
        fontSize="12px"
        sx={{ color: alpha(theme.palette.neutral[600], 0.9) }}
      >
        {t(hintText)}
      </Typography>
      <Box
        component="label"
        htmlFor={inputId}
        sx={{
          width: "100%",
          maxWidth: "320px",
          border: `1px dashed ${alpha(theme.palette.neutral[400], 0.5)}`,
          padding: "1.5rem",
          borderRadius: "8px",
          backgroundColor: theme.palette.background.paper,
          cursor: "pointer",
          display: "block",
          "&:hover": {
            borderColor: theme.palette.primary.main,
            backgroundColor: alpha(theme.palette.primary.main, 0.02),
          },
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <CloudUploadIcon
            sx={{
              fontSize: "2rem",
              color: alpha(theme.palette.neutral[600], 0.6),
            }}
          />
          <Typography fontSize="12px" color="text.secondary">
            {file ? file.name : t("Select a file")} {t("here")}
          </Typography>
        </Stack>
      </Box>
      <input
        id={inputId}
        type="file"
        hidden
        accept={acceptFormats}
        onChange={handleChange}
      />
      {formikTouched && formikError && (
        <Typography fontSize="12px" color="error">
          {formikError}
        </Typography>
      )}
    </Stack>
  );
};

const IdentityInfo = ({
  deliveryManFormik,
  curpRfcImage,
  setCurpRfcImage,
  ineImage,
  setIneImage,
  ineBackImage,
  setIneBackImage,
  cofeprisImage,
  setCofeprisImage,
  handleFieldChange,
}) => {
  return (
    <CustomBoxFullWidth>
      <Grid container columnSpacing={3} rowSpacing={3}>
        <Grid item xs={12} md={4}>
          <DocumentUploadField
            label={t("CURP/RFC")}
            fieldKey="curp_rfc_image"
            file={curpRfcImage}
            onFileChange={setCurpRfcImage}
            formikTouched={deliveryManFormik.touched.curp_rfc_image}
            formikError={deliveryManFormik.errors.curp_rfc_image}
            handleFieldChange={handleFieldChange}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <DocumentUploadField
            label={t("INE (Mexican national ID) – Front")}
            fieldKey="ine_image"
            file={ineImage}
            onFileChange={setIneImage}
            formikTouched={deliveryManFormik.touched.ine_image}
            formikError={deliveryManFormik.errors.ine_image}
            handleFieldChange={handleFieldChange}
            acceptFormats={acceptedImageFormats}
            hintText="JPG, JPEG, PNG. Max 2 MB"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <DocumentUploadField
            label={t("INE (Mexican national ID) – Back")}
            fieldKey="ine_back_image"
            file={ineBackImage}
            onFileChange={setIneBackImage}
            formikTouched={deliveryManFormik.touched.ine_back_image}
            formikError={deliveryManFormik.errors.ine_back_image}
            handleFieldChange={handleFieldChange}
            acceptFormats={acceptedImageFormats}
            hintText="JPG, JPEG, PNG. Max 2 MB"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <DocumentUploadField
            label={t("COFEPRIS") + " (" + t("Optional") + ")"}
            fieldKey="cofepris_image"
            file={cofeprisImage}
            onFileChange={setCofeprisImage}
            formikTouched={deliveryManFormik.touched.cofepris_image}
            formikError={deliveryManFormik.errors.cofepris_image}
            handleFieldChange={handleFieldChange}
            required={false}
          />
        </Grid>
      </Grid>
    </CustomBoxFullWidth>
  );
};

export default IdentityInfo;

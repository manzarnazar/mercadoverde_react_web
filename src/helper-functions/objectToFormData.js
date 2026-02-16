export const objectToFormData = (values) => {
  const formData = new FormData();
  const fileKeys = ["curp_rfc_image", "ine_image", "ine_back_image", "cofepris_image"];

  Object.entries(values).forEach(([key, value]) => {
    if (key === "confirm_password") return;

    if (fileKeys.includes(key)) {
      if (value instanceof File) formData.append(key, value);
      return;
    }

    formData.append(key, value);
  });

  return formData;
};

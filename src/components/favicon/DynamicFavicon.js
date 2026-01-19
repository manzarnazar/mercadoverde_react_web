import React from "react";
import Head from "next/head";
import placeholder from "../../../public/static/no-image-found.png";
import { ensureHttps } from "../../utils/CustomFunctions";

const DynamicFavicon = ({ configData }) => {
  const faviconUrl = ensureHttps(configData?.fav_icon_full_url || placeholder);
  
  return (
    <Head>
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={faviconUrl}
      />
      <link rel="icon" href={faviconUrl} />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={faviconUrl}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={faviconUrl}
      />
    </Head>
  );
};

DynamicFavicon.propTypes = {};

export default DynamicFavicon;

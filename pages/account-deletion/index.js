import React from "react";
import { useTranslation } from "react-i18next";
import CssBaseline from "@mui/material/CssBaseline";
import MainLayout from "../../src/components/layout/MainLayout";
import PolicyPage from "../../src/components/policy-page";
import { getServerSideProps } from "../index";
import SEO from "../../src/components/seo";
import { getImageUrl } from "utils/CustomFunctions";

const ACCOUNT_DELETION_HTML = `
<p>To request deletion of your account, send an email to <a href="mailto:support@mercadoverde.app?subject=Account%20Deletion%20Request">support@mercadoverde.app</a>.</p>
<p><strong>Subject:</strong> Account Deletion Request</p>
<p>Include your registered email address or phone number used in Mercado Verde.</p>

<h3>What data will be deleted</h3>
<ul>
  <li>Your Mercado Verde account</li>
  <li>Profile information (name, email, phone number)</li>
  <li>Order history and related data</li>
  <li>Any uploaded content associated with your account</li>
</ul>

<h3>What data may be retained</h3>
<ul>
  <li>Certain data may be retained for legal, fraud prevention, or regulatory compliance purposes for up to 30 days</li>
</ul>

<h3>Processing time</h3>
<p>Your account and associated data will be deleted within 3–7 working days after verification.</p>

<h3>Contact</h3>
<p>If you have any questions, contact us at: <a href="mailto:support@mercadoverde.app">support@mercadoverde.app</a></p>
`;

const Index = ({ configData, landingPageData }) => {
  const { t } = useTranslation();

  return (
    <>
      <CssBaseline />
      <SEO
        title={configData ? `Account Deletion` : "Loading..."}
        image={`${getImageUrl(
          { value: configData?.logo_storage },
          "business_logo_url",
          configData
        )}/${configData?.fav_icon}`}
        businessName={configData?.business_name}
      />
      <MainLayout configData={configData} landingPageData={landingPageData}>
        <PolicyPage
          data={ACCOUNT_DELETION_HTML}
          title={t("Account Deletion")}
          isFetching={false}
        />
      </MainLayout>
    </>
  );
};

export default Index;
export { getServerSideProps };

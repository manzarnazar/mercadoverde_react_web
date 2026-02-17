import React from "react";
import { useTranslation } from "react-i18next";
import CssBaseline from "@mui/material/CssBaseline";
import MainLayout from "../../src/components/layout/MainLayout";
import PolicyPage from "../../src/components/policy-page";
import SEO from "../../src/components/seo";
import { getImageUrl } from "utils/CustomFunctions";

// Spanish content
const EXCHANGE_WARRANTY_POLICY_CONTENT_ES = `
<p>En MercadoVerde.app queremos asegurar que cada cliente reciba productos en buen estado, funcionales y exactamente como fueron descritos por la tienda. En caso de que un producto no funcione, llegue defectuoso o no cumpla con las características prometidas, el cliente podrá solicitar un cambio o sustitución siguiendo los lineamientos de esta política.</p>

<h2>1. Productos que aplican para cambio por garantía</h2>
<p>Los cambios proceden únicamente cuando:</p>
<p><strong>✔</strong> El producto presenta una falla funcional desde el primer uso. Ejemplo: dispositivo electrónico que no enciende, accesorio roto, producto que no cumple su función.</p>
<p><strong>✔</strong> El producto llega dañado o con defectos visibles. Ejemplo: envase roto, fuga, empaque abierto, accesorio incompleto.</p>
<p><strong>✔</strong> El producto no coincide con la descripción o especificaciones anunciadas. Ejemplo: tamaño incorrecto, modelo distinto, variante equivocada.</p>
<p>Cada caso requiere evidencia (fotos o video) enviada a través de la app.</p>

<h2>2. Plazos para solicitar un cambio</h2>
<p>El cliente tiene 24 horas después de la entrega para reportar un producto defectuoso.</p>
<p>Si la tienda maneja garantías extendidas, se especificará en la sección del producto.</p>
<p>Las solicitudes fuera de ese periodo podrán ser rechazadas.</p>

<h2>3. Proceso para solicitar un cambio</h2>
<p>Entra a Detalles del Pedido.</p>
<p>Toca "Reportar un problema".</p>
<p>Selecciona la opción "Producto defectuoso / No funciona".</p>
<p>Adjunta evidencia del problema (fotos o video).</p>
<p>Envía la solicitud.</p>
<p>La tienda y MercadoVerde.app revisarán el caso para validar la garantía.</p>

<h2>4. Cómo se realiza el cambio</h2>
<p>Una vez aprobado:</p>
<p><strong>✔ Reposición del producto</strong> La tienda enviará un artículo nuevo o funcional, sin costo adicional para el cliente.</p>
<p><strong>✔ Cambio por un modelo equivalente</strong> Si el producto está agotado, la tienda puede ofrecer una alternativa de igual valor.</p>
<p><strong>✔ Reembolso en caso de que no haya reemplazo disponible</strong> Si no existe reemplazo, aplicará reembolso total o parcial, según el caso.</p>

<h2>5. Cuándo NO aplica la garantía</h2>
<p>La garantía puede no ser válida cuando:</p>
<p><strong>❌</strong> El producto fue usado de forma inapropiada.</p>
<p><strong>❌</strong> El cliente alteró o dañó el producto después de recibirlo.</p>
<p><strong>❌</strong> El problema fue causado por un mal manejo ajeno a la tienda o al transportista.</p>
<p><strong>❌</strong> El cliente reporta fuera del tiempo permitido.</p>

<h2>6. Evaluación del producto defectuoso</h2>
<p>Dependiendo del tipo de artículo, la tienda puede solicitar: fotos adicionales, video de funcionamiento, descripción detallada del defecto. En algunos casos, devolución del producto dañado para inspección.</p>
<p>MercadoVerde.app facilita la comunicación y asegura un proceso justo.</p>

<h2>7. Tiempos de resolución</h2>
<p>La revisión del caso suele tardar entre 48 y 72 horas.</p>
<p>Si se requiere evaluación adicional, el tiempo puede extenderse.</p>
<p>Siempre se mantendrá informado al cliente a través de la app.</p>

<h2>8. Compromiso de calidad</h2>
<p>MercadoVerde.app exige a todas las tiendas mantener altos estándares en: integridad del producto, calidad operativa, preparación del pedido, empaque y envío seguro.</p>
<p>Nuestro objetivo es garantizar que todos los productos entregados sean funcionales y confiables.</p>

<p><strong>🌿</strong> Nuestra política de cambios y garantía está diseñada para proteger al cliente y asegurar que cada compra en MercadoVerde.app sea segura, legal y de calidad.</p>
<p>Si un producto no funciona como debería, nos comprometemos a resolverlo con transparencia, rapidez y justicia.</p>
`;

// English translation
const EXCHANGE_WARRANTY_POLICY_CONTENT_EN = `
<p>At MercadoVerde.app we want to ensure that every customer receives products in good condition, fully functional, and exactly as described by the store. If a product does not work, arrives defective, or does not meet the promised characteristics, the customer may request an exchange or replacement following this policy.</p>

<h2>1. Products eligible for exchange under warranty</h2>
<p>Exchanges only apply when:</p>
<p><strong>✔</strong> The product has a functional defect from the first use. Example: an electronic device that does not turn on, a broken accessory, or a product that does not fulfill its function.</p>
<p><strong>✔</strong> The product arrives damaged or with visible defects. Example: broken container, leakage, open packaging, missing accessories.</p>
<p><strong>✔</strong> The product does not match the description or specifications shown in the app. Example: incorrect size, different model, wrong variant.</p>
<p>Each case requires evidence (photos or video) sent through the app.</p>

<h2>2. Time limits to request an exchange</h2>
<p>The customer has 24 hours after delivery to report a defective product.</p>
<p>If the store offers extended warranties, this will be specified on the product page.</p>
<p>Requests submitted after this period may be rejected.</p>

<h2>3. Process to request an exchange</h2>
<p>Go to the Order Details screen.</p>
<p>Tap “Report a problem”.</p>
<p>Select the option “Defective product / Does not work”.</p>
<p>Attach evidence of the issue (photos or video).</p>
<p>Send the request.</p>
<p>The store and MercadoVerde.app will review the case to validate the warranty.</p>

<h2>4. How the exchange is carried out</h2>
<p>Once approved:</p>
<p><strong>✔ Product replacement</strong> The store will send a new or properly functioning item at no additional cost to the customer.</p>
<p><strong>✔ Exchange for an equivalent model</strong> If the product is out of stock, the store may offer an alternative of equal value.</p>
<p><strong>✔ Refund if no replacement is available</strong> If a replacement is not possible, a full or partial refund will be issued, depending on the case.</p>

<h2>5. When the warranty does NOT apply</h2>
<p>The warranty may not be valid when:</p>
<p><strong>❌</strong> The product was used in an inappropriate way.</p>
<p><strong>❌</strong> The customer altered or damaged the product after receiving it.</p>
<p><strong>❌</strong> The issue was caused by mishandling unrelated to the store or the delivery provider.</p>
<p><strong>❌</strong> The customer reports the problem after the allowed time period.</p>

<h2>6. Evaluation of the defective product</h2>
<p>Depending on the type of item, the store may request: additional photos, a video showing how the product works, a detailed description of the defect, or in some cases, the return of the defective product for inspection.</p>
<p>MercadoVerde.app facilitates communication and ensures a fair process.</p>

<h2>7. Resolution times</h2>
<p>Review of the case usually takes between 48 and 72 hours.</p>
<p>If additional evaluation is required, this time may be extended.</p>
<p>The customer will always be kept informed through the app.</p>

<h2>8. Quality commitment</h2>
<p>MercadoVerde.app requires all stores to maintain high standards for product integrity, operational quality, order preparation, packaging, and safe shipping.</p>
<p>Our goal is to guarantee that all delivered products are functional and reliable.</p>

<p><strong>🌿</strong> Our exchange and warranty policy is designed to protect the customer and ensure that every purchase on MercadoVerde.app is safe, legal, and high quality.</p>
<p>If a product does not work as it should, we are committed to resolving the issue with transparency, speed, and fairness.</p>
`;

const Index = ({ configData, landingPageData }) => {
  const { t, i18n } = useTranslation();

  const isSpanish = i18n.language?.toLowerCase().startsWith("es");
  const policyContent = isSpanish
    ? EXCHANGE_WARRANTY_POLICY_CONTENT_ES
    : EXCHANGE_WARRANTY_POLICY_CONTENT_EN;

  // Render fallback UI if configData is missing
  if (!configData) {
    return <div>{t("Configuration data is not available")}</div>;
  }

  return (
    <>
      <CssBaseline />
      <SEO
        title="Exchange & Warranty Policy"
        image={`${getImageUrl(
          { value: configData?.logo_storage },
          "business_logo_url",
          configData
        )}/${configData?.fav_icon || ""}`}
        businessName={configData?.business_name || ""}
      />
      <MainLayout configData={configData} landingPageData={landingPageData}>
        <PolicyPage
          data={policyContent}
          title={t("Exchange & Warranty Policy")}
          isFetching={false}
          titleHeading="h2"
        />
      </MainLayout>
    </>
  );
};

export default Index;

export const getStaticProps = async () => {
  try {
    // Fetch configuration data
    const configRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/config`,
      {
        method: "GET",
        headers: {
          "X-software-id": 33571750,
          "X-server": "server",
          origin: process.env.NEXT_CLIENT_HOST_URL,
        },
      }
    );

    if (!configRes.ok) {
      throw new Error(`Failed to fetch config: ${configRes.statusText}`);
    }

    const config = await configRes.json();

    return {
      props: {
        configData: config,
        landingPageData: {},
      },
      revalidate: 3600,
    };
  } catch (error) {
    console.error("Error fetching configuration data:", error);

    return {
      props: {
        configData: null,
        landingPageData: {},
      },
      revalidate: 3600,
    };
  }
};

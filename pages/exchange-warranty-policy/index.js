import React from "react";
import { useTranslation } from "react-i18next";
import CssBaseline from "@mui/material/CssBaseline";
import MainLayout from "../../src/components/layout/MainLayout";
import PolicyPage from "../../src/components/policy-page";
import SEO from "../../src/components/seo";
import { getImageUrl } from "utils/CustomFunctions";

const EXCHANGE_WARRANTY_POLICY_CONTENT = `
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

const Index = ({ configData, landingPageData }) => {
  const { t } = useTranslation();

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
          data={EXCHANGE_WARRANTY_POLICY_CONTENT}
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

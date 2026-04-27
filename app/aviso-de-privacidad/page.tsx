import type { Metadata } from "next";
import ContentPage, { ContentSection } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Aviso de Privacidad · Bluai",
  description:
    "Aviso de privacidad de Bluai sobre el tratamiento de datos personales recabados a través del sitio web y la aplicación móvil.",
};

export default function AvisoDePrivacidadPage() {
  return (
    <ContentPage variant="legal" title="Aviso de Privacidad">
      <p>
        <strong>
          Bluai es responsable del tratamiento de los datos personales
          recabados a través de su sitio web y aplicación móvil.
        </strong>
      </p>

      <ContentSection variant="legal" title="Datos que recabamos:">
        <ul className="ml-5 list-disc space-y-1">
          <li>Nombre</li>
          <li>Correo electrónico</li>
          <li>Ubicación geográfica (en caso de activar funciones de geolocalización)</li>
          <li>Datos de uso dentro de la plataforma</li>
        </ul>
      </ContentSection>

      <ContentSection variant="legal" title="Finalidad del tratamiento:">
        <ul className="ml-5 list-disc space-y-1">
          <li>Proporcionar servicios de prevención, alertas y notificaciones personalizadas</li>
          <li>Mejorar la experiencia del usuario mediante análisis de uso</li>
          <li>Enviar información relevante sobre riesgos, eventos o servicios</li>
          <li>Gestión de cuentas y membresías</li>
        </ul>
      </ContentSection>

      <ContentSection variant="legal" title="Geolocalización:">
        <p>
          Bluai podrá acceder a la ubicación del usuario únicamente con su
          consentimiento, con el fin de ofrecer alertas y notificaciones
          relevantes según su ubicación.
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Uso de cookies:">
        <p>
          Este sitio utiliza cookies y tecnologías similares para mejorar la
          experiencia del usuario y analizar el comportamiento dentro de la
          plataforma.
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Transferencia de datos:">
        <p>
          Bluai no venderá ni compartirá datos personales con terceros sin
          consentimiento, salvo obligación legal.
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Derechos ARCO:">
        <p>
          El usuario puede acceder, rectificar o eliminar sus datos enviando
          una solicitud a:{" "}
          <a
            href="mailto:Bluai_legal@bluai.com.mx"
            className="font-bold text-blu-link"
          >
            Bluai_legal@bluai.com.mx
          </a>
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Cambios:">
        <p>Bluai se reserva el derecho de modificar este aviso en cualquier momento.</p>
      </ContentSection>

      <ContentSection variant="legal" title="Contacto:">
        <p>
          <a
            href="mailto:Bluai_legal@bluai.com.mx"
            className="font-bold text-blu-link"
          >
            Bluai_legal@bluai.com.mx
          </a>
        </p>
      </ContentSection>
    </ContentPage>
  );
}

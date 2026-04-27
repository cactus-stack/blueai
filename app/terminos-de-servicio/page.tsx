import type { Metadata } from "next";
import ContentPage, { ContentSection } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Términos y Condiciones · Bluai",
  description:
    "Términos y condiciones de uso de la plataforma Bluai, sus alertas, herramientas y membresías.",
};

export default function TerminosDeServicioPage() {
  return (
    <ContentPage variant="legal" title="Términos y Condiciones">
      <ContentSection variant="legal" title="Uso del servicio:">
        <p>
          Bluai proporciona información, alertas y herramientas de prevención
          basadas en datos, análisis e inteligencia artificial.
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Limitación de responsabilidad:">
        <p>
          Bluai no garantiza la exactitud absoluta ni la disponibilidad
          continua de la información, por lo que el usuario reconoce que:
        </p>
        <ul className="ml-5 list-disc space-y-1">
          <li>Las alertas son informativas</li>
          <li>No sustituyen servicios oficiales de emergencia</li>
          <li>El uso de la información es bajo su propio riesgo</li>
        </ul>
      </ContentSection>

      <ContentSection variant="legal" title="Geolocalización:">
        <p>
          El usuario acepta compartir su ubicación para recibir notificaciones
          relevantes. Puede desactivarla en cualquier momento.
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Cuentas y membresías:">
        <ul className="ml-5 list-disc space-y-1">
          <li>Al registrarse, el usuario se compromete a proporcionar información veraz.</li>
          <li>Bluai podrá ofrecer servicios gratuitos y de pago.</li>
        </ul>
      </ContentSection>

      <ContentSection variant="legal" title="Propiedad intelectual:">
        <p>
          Todo el contenido, diseño, software, aviso comercial y marca Bluai
          están protegidos por derechos de autor.
        </p>
      </ContentSection>

      <ContentSection variant="legal" title="Uso indebido:">
        <p>Queda prohibido:</p>
        <ul className="ml-5 list-disc space-y-1">
          <li>Manipular el sistema</li>
          <li>Usar la plataforma para fines ilegales</li>
          <li>Interferir con el funcionamiento del servicio</li>
        </ul>
      </ContentSection>

      <ContentSection variant="legal" title="Modificaciones:">
        <p>Bluai podrá modificar estos términos en cualquier momento.</p>
      </ContentSection>

      <ContentSection variant="legal" title="Ley aplicable:">
        <p>Este acuerdo se rige por las leyes de México.</p>
      </ContentSection>
    </ContentPage>
  );
}

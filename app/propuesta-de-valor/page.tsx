import type { Metadata } from "next";
import ContentPage, { ContentSection } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Propuesta de Valor · Bluai",
  description:
    "Bluai es un ecosistema tecnológico para la resiliencia climática enfocado en prevención, mitigación y respuesta ante huracanes.",
};

export default function PropuestaDeValorPage() {
  return (
    <ContentPage
      eyebrow="Bluai"
      title="Propuesta de Valor"
      intro="Bluai es un ecosistema tecnológico y una aplicación móvil diseñada para la resiliencia climática, enfocada específicamente en la prevención, mitigación y respuesta ante el impacto de huracanes."
    >
      <ContentSection title="Objetivo">
        <p>
          Transformar el miedo y la incertidumbre en acciones concretas. Busca
          reducir drásticamente las pérdidas humanas y materiales
          proporcionando un “escudo digital” que brinda alertas tempranas y
          guías de acción antes, durante y después del paso del huracán.
        </p>
      </ContentSection>

      <ContentSection title="Propósito">
        <p>
          Proteger vidas y empoderar a las comunidades. Bluai aspira a fomentar
          una cultura de prevención y educación en protección civil,
          combinando la tecnología con la participación social para que las
          familias vivan más seguras y conectadas.
        </p>
      </ContentSection>

      <ContentSection title="Beneficios">
        <ul className="ml-5 list-disc space-y-3">
          <li>
            <strong>Funcionalidad Offline.</strong> Acceso a guías de
            supervivencia y asistencia de IA incluso cuando no hay luz ni
            internet.
          </li>
          <li>
            <strong>Reducción del estrés.</strong> Acompañamiento emocional con
            un agente IA empático que reduce el pánico mediante información
            verificada de fuentes gubernamentales.
          </li>
          <li>
            <strong>Protección familiar.</strong> Membresía para geolocalizar a
            seres queridos en tiempo real.
          </li>
          <li>
            <strong>Información centralizada.</strong> Refugios, comedores,
            zonas de deslave y puntos de inseguridad en una sola interfaz.
          </li>
          <li>
            <strong>Cultura de prevención en redes.</strong> Trabajo intensivo
            en redes sociales beneficiando a las familias costeras de México,
            sean o no usuarias de Bluai.
          </li>
          <li>
            <strong>Notificaciones geolocalizadas.</strong> Alertas escalonadas
            basadas en SIAT-CT calculando la distancia al ojo del huracán.
          </li>
          <li>
            <strong>Escalabilidad.</strong> Una vez afianzado el territorio
            mexicano, Bluai avanzará hacia América Latina y el sur de Estados
            Unidos.
          </li>
        </ul>
      </ContentSection>
    </ContentPage>
  );
}

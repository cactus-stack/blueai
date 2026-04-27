import type { Metadata } from "next";
import ContentPage, { ContentSection } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Situación Climática · Bluai",
  description:
    "Panorama global y nacional de la actividad de huracanes, riesgos asociados e impacto humano y económico.",
};

export default function SituacionClimaticaPage() {
  return (
    <ContentPage
      eyebrow="Contexto"
      title="Situación Climática"
      intro="Más eventos, más intensidad y la misma falla de comunicación. Estos son los datos que enmarcan el trabajo de Bluai."
    >
      <ContentSection title="Panorama global">
        <p>
          De acuerdo con la <strong>National Oceanic and Atmospheric Administration</strong>{" "}
          y el <strong>National Hurricane Center</strong>, las temporadas de
          huracanes se mantienen dentro o por encima de lo esperado, con
          eventos más intensos y frecuentes.
        </p>
        <ul className="ml-5 list-disc space-y-1">
          <li>🌊 Huracanes menos predecibles y más intensos</li>
          <li>💰 Impacto económico: cientos de miles de millones de USD</li>
          <li>👥 Impacto humano: cientos de millones de personas afectadas</li>
        </ul>
      </ContentSection>

      <ContentSection title="Riesgos reales">
        <p>
          El <strong>National Weather Service</strong> identifica tres riesgos
          determinantes alrededor de un huracán:
        </p>
        <ul className="ml-5 list-disc space-y-1">
          <li>
            <strong>Inundaciones</strong> · principal causa de muerte
          </li>
          <li>
            <strong>Vientos</strong> · daño estructural
          </li>
          <li>
            <strong>Marejadas</strong> · altamente letales
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="México: impacto anual garantizado">
        <p>
          Las temporadas son cada vez más activas, con eventos violentos y
          rápidos. La cantidad de personas damnificadas oscila entre:
        </p>
        <ul className="ml-5 list-disc space-y-1">
          <li>Mínimo: aproximadamente 100,000 personas/año</li>
          <li>Típico: cientos de miles</li>
          <li>Años fuertes: 1 a 5 millones de personas afectadas</li>
        </ul>
      </ContentSection>

      <ContentSection title="Derrama económica">
        <ul className="ml-5 list-disc space-y-1">
          <li>Promedio anual: <strong>$1B – $5B USD</strong></li>
          <li>Años extremos: hasta <strong>$16B USD</strong> en un solo evento</li>
          <li>Tendencia: menos predecibles y más costosos</li>
        </ul>
      </ContentSection>

      <ContentSection title="Muertes en México">
        <ul className="ml-5 list-disc space-y-1">
          <li>Promedio anual: 200 – 300 muertes relacionadas con huracanes y lluvias</li>
          <li>Eventos fuertes: 50 – 150 muertes por un solo huracán extremo</li>
          <li>Eventos extremos históricos: ~3,000 muertos en la última década</li>
        </ul>
      </ContentSection>

      <ContentSection title="PIB y turismo">
        <p>
          El turismo aporta cerca del <strong>8% del PIB nacional</strong>. Las
          playas representan el 70 – 80% de los ingresos del turismo
          internacional, generando entre <strong>$20B y $24B USD/año</strong>.
        </p>
        <p>
          Billones de dólares se comprometen anualmente debido a la baja de
          turistas posterior a la afectación grave de la infraestructura
          nacional por el paso de un huracán devastador.
        </p>
      </ContentSection>
    </ContentPage>
  );
}

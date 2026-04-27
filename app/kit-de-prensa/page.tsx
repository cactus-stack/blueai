import type { Metadata } from "next";
import ContentPage, { ContentSection } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Kit de Prensa · Bluai",
  description:
    "Hoja de datos, descripción oficial, pilares tecnológicos, equipo fundador, identidad de marca y contacto para medios.",
};

export default function KitDePrensaPage() {
  return (
    <ContentPage
      eyebrow="Para medios"
      title="Kit de Prensa"
      intro="Información clave del proyecto Bluai para entrevistas, demostraciones técnicas y cobertura editorial."
    >
      <ContentSection title="Hoja de datos (Fact sheet)">
        <ul className="ml-5 list-disc space-y-1">
          <li>
            <strong>Nombre del proyecto:</strong> Bluai (anteriormente BlueEye).
          </li>
          <li>
            <strong>Misión:</strong> Transformar el miedo en acción mediante
            tecnología que salva vidas.
          </li>
          <li>
            <strong>Problema crítico:</strong> México enfrenta un promedio de 6
            huracanes devastadores por temporada. En la última década, estos
            fenómenos han cobrado más de 700 vidas y generado daños por más de
            200 mil millones de pesos.
          </li>
          <li>
            <strong>Innovación principal:</strong> IA Empática con arquitectura
            “Offline-First” (funciona sin internet ni luz).
          </li>
          <li>
            <strong>Lanzamiento:</strong> Programado para mayo de 2026, previo
            a la temporada de huracanes.
          </li>
          <li>
            <strong>Respaldo institucional:</strong> Ganador de los Llama
            Impact Grants de Meta y aliado estratégico de Universidad Lex.
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Descripción oficial del proyecto">
        <p>
          Bluai es un ecosistema tecnológico diseñado para la resiliencia
          climática, enfocado específicamente en la prevención, mitigación y
          respuesta ante el impacto de huracanes. A través de una aplicación
          móvil de vanguardia, Bluai proporciona un “Escudo Digital” que
          empodera a las familias mediante alertas tempranas personalizadas,
          mapas interactivos de riesgo y un asistente virtual de inteligencia
          artificial.
        </p>
        <p>
          A diferencia de las soluciones tradicionales, Bluai garantiza el
          acceso a protocolos de supervivencia fundamentales incluso cuando
          las redes de telecomunicaciones y el servicio eléctrico colapsan,
          permitiendo que el usuario deje de ser una víctima para convertirse
          en un guía informado para su comunidad.
        </p>
      </ContentSection>

      <ContentSection title="Pilares tecnológicos">
        <ul className="ml-5 list-disc space-y-3">
          <li>
            <strong>IA Empática Offline.</strong> Basada en el modelo LLaMa de
            Meta, descargada directamente en el dispositivo. Entrenada con
            protocolos oficiales de Protección Civil para ofrecer guías de
            primeros auxilios y contención emocional sin conexión a internet.
          </li>
          <li>
            <strong>Conectividad Bluetooth Mesh.</strong> En aislamiento
            total, Bluai activa una red local que permite la comunicación
            directa entre dispositivos cercanos en un radio de 75 a 100 metros.
          </li>
          <li>
            <strong>Mapas dinámicos de riesgo.</strong> Visualización en
            tiempo real de refugios, hospitales, zonas de deslave,
            inundaciones y focos rojos de inseguridad en un radio de 5 km.
          </li>
          <li>
            <strong>Membresía Blu Safe.</strong> Geolocalización familiar para
            confirmar la seguridad de los seres queridos en relación con la
            trayectoria del ojo del huracán.
          </li>
          <li>
            <strong>Botón de pánico inteligente.</strong> Envío inmediato de
            ubicación GPS y fotografías de ambas cámaras a contactos de
            confianza con un solo clic.
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Equipo fundador">
        <ul className="ml-5 list-disc space-y-1">
          <li>
            <strong>Hector Ivan Resendiz Miranda</strong> · Dirección de
            Proyecto y Gestión Administrativa.
          </li>
          <li>
            <strong>Victor Joohvan Veraza Garcia</strong> · Relaciones
            Públicas, Marketing Digital y Análisis de Datos.
          </li>
          <li>
            <strong>Luis Diego Colin Mendiola</strong> · Diseño UX/UI y
            Científico de Datos para IA.
          </li>
          <li>
            <strong>Edgar Humberto Del Campo Valdes</strong> · Desarrollo
            Backend y APIs.
          </li>
          <li>
            <strong>Amy Valentina Veraza Garcia</strong> · Desarrollo Backend
            y APIs.
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Identidad de marca">
        <ul className="ml-5 list-disc space-y-1">
          <li>
            <strong>Concepto creativo:</strong> “Bluai, sabes qué hacer”.
          </li>
          <li>
            <strong>Personalidad:</strong> inteligente, calmada bajo presión,
            protectora y profundamente humana.
          </li>
          <li>
            <strong>Paleta:</strong> azules y verdes que evocan tecnología y
            calma, con acentos en ámbar/naranja para indicar acción (nunca
            pánico).
          </li>
          <li>
            <strong>Tipografía:</strong> Square 721 Bold Extended para
            encabezados y Poppins para lectura.
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Contacto para medios">
        <p>
          Para solicitudes de entrevistas, demostraciones técnicas o material
          gráfico adicional:
        </p>
        <p>
          Departamento de Relaciones Públicas ·{" "}
          <a
            href="mailto:contacto@bluai.com"
            className="font-semibold text-blu-link underline"
          >
            contacto@bluai.com
          </a>{" "}
          ·{" "}
          <a
            href="https://www.bluai.com"
            className="font-semibold text-blu-link underline"
          >
            www.bluai.com
          </a>
        </p>
      </ContentSection>
    </ContentPage>
  );
}

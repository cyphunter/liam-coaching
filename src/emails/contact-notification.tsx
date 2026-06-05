import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface ContactNotificationProps {
  name: string;
  email: string;
  phone?: string;
  activity: string;
  closingRate: string;
  link?: string;
  message: string;
}

const row = { margin: "6px 0", fontSize: 14, color: "#1f2440" } as const;
const labelStyle = { color: "#4f46e5", fontWeight: 600 } as const;

export default function ContactNotificationEmail({
  name,
  email,
  phone,
  activity,
  closingRate,
  link,
  message,
}: ContactNotificationProps) {
  return (
    <Html lang="fr">
      <Head />
      <Preview>
        Nouvelle candidature — {activity} ({name})
      </Preview>
      <Body
        style={{
          backgroundColor: "#0a0c18",
          fontFamily: "Inter, system-ui, sans-serif",
          padding: "24px 0",
        }}
      >
        <Container style={{ margin: "0 auto", padding: "8px 24px", maxWidth: 560 }}>
          <Text
            style={{
              fontSize: 12,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#a5b4fc",
              margin: "0 0 4px",
            }}
          >
            Liam · Nouvelle candidature
          </Text>
          <Heading style={{ fontSize: 24, color: "#f6f8ff", margin: "0 0 20px" }}>
            {activity} — {name}
          </Heading>
          <Section
            style={{
              backgroundColor: "#ffffff",
              padding: 24,
              borderRadius: 12,
              border: "1px solid #e2e4f5",
            }}
          >
            <Text style={row}>
              <span style={labelStyle}>Nom :</span> {name}
            </Text>
            <Text style={row}>
              <span style={labelStyle}>Email :</span> {email}
            </Text>
            {phone ? (
              <Text style={row}>
                <span style={labelStyle}>Téléphone :</span> {phone}
              </Text>
            ) : null}
            {link ? (
              <Text style={row}>
                <span style={labelStyle}>Lien / réseau :</span> {link}
              </Text>
            ) : null}
            <Hr style={{ borderColor: "#e2e4f5", margin: "12px 0" }} />
            <Text style={row}>
              <span style={labelStyle}>Activité :</span> {activity}
            </Text>
            <Text style={row}>
              <span style={labelStyle}>Closing actuel :</span> {closingRate}
            </Text>
            <Hr style={{ borderColor: "#e2e4f5", margin: "12px 0" }} />
            <Text style={{ ...row, whiteSpace: "pre-wrap" }}>{message}</Text>
          </Section>
          <Text style={{ fontSize: 12, color: "#8a92b8", margin: "16px 0 0", textAlign: "center" }}>
            Réponds directement à cet email pour recontacter {name}.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

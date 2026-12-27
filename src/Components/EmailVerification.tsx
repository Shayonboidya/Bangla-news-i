
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Heading,
  Text,
  Button,
  Hr,
  Preview,
} from "@react-email/components";

interface VerificationEmailProps {
  url: string;
  name?: string;
  appName?: string;
}

export default function VerificationEmail({
  url,
  name = "User",
  appName = "Bangla News i",
}: VerificationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Verify your email address</Preview>

      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* Brand */}
          <Section style={styles.brand}>
            <Heading style={styles.brandName}>
              {appName}
            </Heading>
          </Section>

          <Hr style={styles.divider} />

          {/* Main Content */}
          <Section style={styles.content}>
            <Heading style={styles.heading}>
              Verify Your Email Address
            </Heading>

            <Text style={styles.text}>
              Hello {name},
            </Text>

            <Text style={styles.text}>
              Thank you for creating an account with
              {` ${appName}`}! Please verify your
              email address to activate your account
              and get started.
            </Text>

            {/* Verification Button */}
            <Section style={styles.buttonContainer}>
              <Button href={url} style={styles.button}>
                Verify Email Address
              </Button>
            </Section>

            {/* Alternative Link */}
            <Text style={styles.smallText}>
              If the button doesn&apos;t work, copy and
              paste this link into your browser:
            </Text>

            <Text style={styles.link}>
              {url}
            </Text>

            {/* Expiration */}
            <Text style={styles.notice}>
              This verification link will expire
              soon. Please verify your email as soon
              as possible.
            </Text>

            <Hr style={styles.divider} />

            {/* Security */}
            <Text style={styles.footerText}>
              If you didn&apos;t create an account, you
              can safely ignore this email.
            </Text>
          </Section>

          {/* Footer */}
          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              © {new Date().getFullYear()} {appName}.
              All rights reserved.
            </Text>

            <Text style={styles.footerText}>
              Need help? Contact Support.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#f4f4f5",
    fontFamily: "Arial, sans-serif",
    padding: "30px 12px",
  },
  container: {
    backgroundColor: "#ffffff",
    maxWidth: "520px",
    margin: "0 auto",
    borderRadius: "12px",
    padding: "30px",
  },
  brand: {
    textAlign: "center" as const,
  },
  brandName: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#18181b",
  },
  content: {
    padding: "15px 0",
  },
  heading: {
    fontSize: "24px",
    color: "#18181b",
    textAlign: "center" as const,
    marginBottom: "30px",
  },
  text: {
    fontSize: "15px",
    color: "#52525b",
    lineHeight: "25px",
  },
  buttonContainer: {
    textAlign: "center" as const,
    padding: "20px 0",
  },
  button: {
    backgroundColor: "#18181b",
    color: "#ffffff",
    padding: "15px 25px",
    borderRadius: "7px",
    fontSize: "14px",
    fontWeight: "bold",
    textDecoration: "none",
  },
  smallText: {
    fontSize: "13px",
    color: "#71717a",
    lineHeight: "22px",
  },
  link: {
    fontSize: "12px",
    color: "#2563eb",
    lineHeight: "20px",
    wordBreak: "break-all" as const,
  },
  notice: {
    backgroundColor: "#fefce8",
    color: "#854d0e",
    padding: "12px",
    borderRadius: "6px",
    fontSize: "12px",
    lineHeight: "20px",
    marginTop: "20px",
  },
  divider: {
    borderColor: "#e4e4e7",
    margin: "20px 0",
  },
  footer: {
    textAlign: "center" as const,
    paddingTop: "10px",
  },
  footerText: {
    fontSize: "12px",
    color: "#a1a1aa",
    lineHeight: "20px",
    textAlign: "center" as const,
  },
};

"use client";

import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

const fontsBase = "/portfolio/fonts/satoshi";

Font.register({
  family: "Satoshi",
  fonts: [
    { src: `${fontsBase}/Satoshi-Regular.ttf`, fontWeight: 400 },
    { src: `${fontsBase}/Satoshi-Medium.ttf`, fontWeight: 500 },
    { src: `${fontsBase}/Satoshi-Bold.ttf`, fontWeight: 700 },
  ],
});

Font.registerHyphenationCallback((word) => [word]);

type Theme = "light" | "dark";

interface Palette {
  bg: string;
  name: string;
  text: string;
  gray: string;
  accent: string;
  border: string;
}

const palettes: Record<Theme, Palette> = {
  dark: {
    bg: "#0E0E17",
    name: "#FFFFFF",
    text: "#E9E9F0",
    gray: "#BDBDBD",
    accent: "#9D8DF2",
    border: "#2E2E40",
  },
  light: {
    bg: "#FFFFFF",
    name: "#16161F",
    text: "#1F1F2B",
    gray: "#565666",
    accent: "#5A47C4",
    border: "#E2E2E8",
  },
};

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    page: {
      backgroundColor: c.bg,
      color: c.gray,
      fontFamily: "Satoshi",
      fontSize: 10,
      lineHeight: 1.6,
      paddingVertical: 40,
      paddingHorizontal: 46,
    },
    name: { fontSize: 26, fontWeight: 700, color: c.name, lineHeight: 1.25 },
    subtitle: {
      fontSize: 11,
      color: c.accent,
      marginTop: 4,
      marginBottom: 20,
      fontWeight: 500,
    },
    paragraph: {
      marginBottom: 12,
      color: c.gray,
      lineHeight: 1.6,
    },
    contactLine: {
      marginTop: 20,
      marginBottom: 6,
      color: c.gray,
      fontSize: 9.5,
    },
    signature: {
      marginTop: 16,
      color: c.gray,
      fontSize: 10,
    },
    signatureName: {
      fontWeight: 700,
      color: c.name,
      marginTop: 4,
    },
  });

interface CoverLetterData {
  title: string;
  paragraphs: string[];
  portfolio: string;
  linkedin: string;
  closing: string;
  name: string;
}

export const CoverLetterDocument = ({
  data,
  theme = "dark",
}: {
  data: CoverLetterData;
  theme?: Theme;
}) => {
  const colors = palettes[theme === "light" ? "light" : "dark"];
  const styles = makeStyles(colors);

  return (
    <Document author="Gabriel Gevert" title={data.title}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>Gabriel Gevert</Text>
        <Text style={styles.subtitle}>Full Stack Developer</Text>

        {data.paragraphs.map((paragraph, index) => (
          <Text key={index} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}

        <View style={styles.contactLine}>
          <Text>Portfolio: {data.portfolio}</Text>
        </View>
        <View style={styles.contactLine}>
          <Text>LinkedIn: {data.linkedin}</Text>
        </View>

        <View style={styles.signature}>
          <Text>{data.closing}</Text>
          <Text style={styles.signatureName}>{data.name}</Text>
        </View>
      </Page>
    </Document>
  );
};

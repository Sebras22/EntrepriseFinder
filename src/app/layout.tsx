import "@mantine/core/styles.css";
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EntrepriseFinder",
  description: "Recherchez et situez les entreprises françaises",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <MantineProvider defaultColorScheme="light" theme={{ primaryColor: "teal" }}>
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}

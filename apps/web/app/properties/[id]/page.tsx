import { notFound } from "next/navigation";
import { auth } from "../../../auth";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { properties } from "../../../lib/propertiesData";
import PropertyDetailsClient from "./PropertyDetailsClient";
import styles from "./property.module.css";

interface PropertyPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { id } = await params;
  const session = await auth();

  // Find target property by slug/ID
  const property = properties.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  return (
    <div className={styles.propertyPage}>
      {/* Global Navbar */}
      <Navbar session={session} />

      {/* Main body content container */}
      <main style={{ flex: 1 }}>
        <div className="container">
          <PropertyDetailsClient
            property={property}
            isLoggedIn={!!session}
          />
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import styles from "./DashboardLayout.module.css";

export default function DashboardSignOutBtn() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className={styles.signOutBtn}
    >
      <LogOut size={18} />
      <span>Sign Out</span>
    </button>
  );
}

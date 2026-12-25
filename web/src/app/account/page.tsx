import { AccountPanel } from "@/components/account-panel";
import { SmbAuthProvider } from "@/components/smb-auth-provider";

export const metadata = {
  title: "Akun",
  description: "Masuk atau daftar akun Beasiswa88.",
};

export default function AccountPage() {
  return (
    <section className="section">
      <div className="shell">
        <SmbAuthProvider>
          <AccountPanel />
        </SmbAuthProvider>
      </div>
    </section>
  );
}

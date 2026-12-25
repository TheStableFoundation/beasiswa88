import { AccountPanel } from "@/components/account-panel";
import { SmbAuthProvider } from "@/components/smb-auth-provider";

export const metadata = {
  title: "Account",
  description: "Masuk atau daftar akun Beasiswa88.",
};

export default function AccountPage() {
  return (
    <section className="section-block privacy-page">
      <div className="shell section-shell">
        <div className="section-heading privacy-intro">
          <div className="eyebrow">Account</div>
          <h1>Masuk atau daftar</h1>
          <p>Web ini sekarang pakai smbCloud Auth lewat @smbcloud/sdk-auth.</p>
        </div>

        <SmbAuthProvider>
          <AccountPanel />
        </SmbAuthProvider>
      </div>
    </section>
  );
}

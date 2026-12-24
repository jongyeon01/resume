import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 {profile.name} · by BANKAN</p>
    </footer>
  );
}

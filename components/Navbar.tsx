import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: 20, background: "#222", color: "white" }}>
      <Link href="/" style={{ marginRight: 20, color: "white" }}>
        Home
      </Link>
      <Link href="/users" style={{ color: "white" }}>
        Users
      </Link>
    </nav>
  );
}
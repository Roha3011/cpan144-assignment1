 import Link from "next/link";

export default function NavBar() {
  return (
    <nav>
      <Link href="/">Home</Link> |{" "}
      <Link href="/counter">Counter</Link> |{" "}
      <Link href="/toggle">Toggle</Link>
    </nav>
  );
}
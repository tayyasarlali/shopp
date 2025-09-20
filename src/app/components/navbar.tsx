import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 text-white bg-gray-800">
      <div className="container flex justify-between items-center mx-auto">
        <h1 className="font-bold text-xl">Shoes Shop</h1>
        <div className="space-x-6">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

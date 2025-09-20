import Image from "next/image";

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Welcome to Our Shoes Shop</h1>
      <Image
        src="/images/snikkers.jpg"
        alt="Sneakers"
        width={800}
        height={400}
        className="mb-6 rounded-lg shadow"
      />
      <p className="text-lg">
        Explore our latest shoes collection. Visit About to know more and Contact to get in touch.
      </p>
    </div>
  );
}

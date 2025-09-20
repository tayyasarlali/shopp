import Image from "next/image";

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">About Us</h1>
      <Image
        src="/images/shoes.jpg"
        alt="Shoes"
        width={800}
        height={400}
        className="mb-6 rounded-lg shadow"
      />
      <p className="text-lg">
        We are a premium shoes shop providing sneakers, boots, sandals, and formal shoes.
        Our focus is on style, comfort, and quality products.
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Contact Us</h1>
      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input type="text" className="p-2 w-full border rounded" placeholder="Your Name" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input type="email" className="p-2 w-full border rounded" placeholder="Your Email" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Message</label>
          <textarea className="p-2 w-full border rounded" rows={4} placeholder="Your Message"></textarea>
        </div>
        <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">
          Send
        </button>
      </form>
    </div>
  );
}

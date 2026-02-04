export default function Contact() {

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(formData.entries());

    /* Save to localStorage */
    const oldData = JSON.parse(localStorage.getItem("contacts")) || [];

    localStorage.setItem("contacts", JSON.stringify([...oldData, data]));

    console.log("Saved:", data);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-center mb-8">
        Contact Us
      </h1>

      <div className="bg-white shadow-xl rounded-2xl p-6 md:p-10 w-[420px] mx-auto">
        <form onSubmit={handleFormSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              autoComplete="off"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-[#6603fc] outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              autoComplete="off"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-[#6603fc] outline-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              autoComplete="off"
              required
              placeholder="Write your message..."
              className="w-full px-4 py-2 border rounded-lg resize-none focus:ring-1 focus:ring-[#6603fc] outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-[#6603fc] text-white rounded-lg hover:bg-[#7a2dff] transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

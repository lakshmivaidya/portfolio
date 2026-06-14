function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-900">

      <div className="text-center">

        <h2 className="text-4xl font-bold text-cyan-400">
          Contact
        </h2>

        <p className="mt-6 text-gray-300">
          📧 acharlakshmiv66@gmail.com
        </p>

        <p className="mt-4 text-gray-300">
          📱 7676948337
        </p>

        <p className="mt-4 text-gray-300">
          📍 Bangalore, Karnataka
        </p>

        <p className="mt-4">
          <a
            href="https://www.linkedin.com/in/lakshmi-vaidya"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:underline"
          >
            LinkedIn Profile
          </a>
        </p>

        <p className="mt-4">
          <a
            href="https://github.com/lakshmivaidya"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:underline"
          >
            GitHub Profile
          </a>
        </p>

      </div>

    </section>
  );
}

export default Contact;
function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">

      <div className="max-w-4xl">

        <h1 className="text-5xl md:text-7xl font-bold">
          Hi, I'm <span className="text-cyan-400">Lakshmi Vaidya</span>
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Software Engineer | LTE | GSM-R | MERN Stack Developer
        </p>

        <p className="mt-8 text-gray-400 leading-8">
          Software Engineer with 4.8 years of experience in Telecom,
          Networking and Wireless Communication domains. Experienced in
          GSM-R and LTE feature development adhering to 3GPP specification
          36.331, protocol stack debugging, testing, automation and MERN
          stack web application development.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#contact"
            className="px-6 py-3 bg-cyan-500 rounded-lg hover:bg-cyan-600"
          >
            Contact Me
          </a>

          <a
            href="#experience"
            className="px-6 py-3 border border-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black"
          >
            View Work
          </a>
        </div>

      </div>

    </section>
  );
}

export default Hero;
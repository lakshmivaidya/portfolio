function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center">
          Achievements
        </h2>

        <div className="mt-10 grid md:grid-cols-2 gap-6">

          <div className="bg-gray-900 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Appreciation Award
            </h3>

            <p className="mt-4 text-gray-300">
              Received Appreciation Award from Customer for outstanding
              contribution and delivery excellence.
            </p>

            <p className="mt-2 text-gray-400">
              Year: 2024
            </p>

          </div>

          <div className="bg-gray-900 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Spot Award
            </h3>

            <p className="mt-4 text-gray-300">
              Recognized by Sasken Technologies Ltd for exceptional
              performance and project contribution.
            </p>

            <p className="mt-2 text-gray-400">
              Year: 2025
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Achievements;
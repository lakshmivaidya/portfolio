function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-gray-900">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center">
          Projects
        </h2>

        <div className="space-y-10 mt-10">

          {/* Kontron */}
          <div className="bg-gray-950 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Kontron Transportation
            </h3>

            <p className="mt-2 text-gray-400">
              Domain: Networking / Telecom | Aug 2021 – Mar 2025
            </p>

            <p className="mt-4 text-gray-300">
              Kontron Transportation provides end-to-end communication
              solutions for railways throughout Europe using GSM-R
              technology.
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-300 space-y-2">
              <li>Worked on feature enhancements for TDB and SEB simulation modules.</li>
              <li>Developed test strategies, LOT documents and test plans.</li>
              <li>Managed test execution, defect tracking and traceability matrices.</li>
              <li>Validated bug fixes while ensuring quality standards and timely delivery.</li>
              <li>Created XML files for test automation.</li>
              <li>Developed Python scripts to automate SSH connection and PCONS enabling.</li>
              <li>Worked on Abis sequence documentation, load builds and ISO generation.</li>
            </ul>

            <p className="mt-4 text-gray-400">
              Technologies: GSM-R | C | Python
            </p>

            <p className="text-gray-400">
              Tools: ClearCase, Wireshark, Valuemation
            </p>

          </div>

          {/* Honeywell */}
          <div className="bg-gray-950 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Honeywell CommonES
            </h3>

            <p className="mt-2 text-gray-400">
              Domain: Android | Mar 2025 – Sep 2025
            </p>

            <p className="mt-4 text-gray-300">
              Worked on testing Android applications across multiple
              chipsets including HON660 and HON4290.
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-300 space-y-2">
              <li>Performed functional testing and validation activities.</li>
              <li>Verified application behavior and reported issues.</li>
              <li>Tracked defects and test execution using Jira.</li>
            </ul>

            <p className="mt-4 text-gray-400">
              Technology: Android 13
            </p>

            <p className="text-gray-400">
              Tools: Jira
            </p>

          </div>

          {/* Motorola */}
          <div className="bg-gray-950 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Motorola
            </h3>

            <p className="mt-2 text-gray-400">
              Domain: Networking / Telecom | Sep 2025 – Present
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-300 space-y-2">
              <li>Analyzed and resolved issues across multiple LTE layers.</li>
              <li>Worked extensively on LTE connected procedures.</li>
              <li>Successfully delivered multiple LTE features.</li>
              <li>Debugged and fixed critical LTE protocol stack issues.</li>
              <li>Developed comprehensive unit test cases.</li>
              <li>Verified functionality across different LTE layers.</li>
            </ul>

            <p className="mt-4 text-gray-400">
              Technology: LTE
            </p>

            <p className="text-gray-400">
              Language: C
            </p>

            <p className="text-gray-400">
              Tools: ELT Log Analysis Tool
            </p>

          </div>

          {/* Vehicle Rental */}
          <div className="bg-gray-950 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Vehicle Rental System
            </h3>

            <p className="mt-2 text-gray-400">
              Domain: Web Development
            </p>

            <p className="mt-4 text-gray-300">
              Full-stack MERN application used to list, rent and book vehicles.
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-300 space-y-2">
              <li>Developed vehicle listing and booking management features.</li>
              <li>Integrated payment processing functionality.</li>
              <li>Implemented rental history tracking.</li>
              <li>Added user review and rating capabilities.</li>
              <li>Built responsive UI using React and Tailwind CSS.</li>
            </ul>

            <p className="mt-4 text-gray-400">
              Technologies: MERN Stack, Tailwind CSS, Payment Gateway Integration
            </p>

            <p className="text-gray-400">
              Languages: React.js, Node.js, JavaScript, HTML
            </p>

            <p className="text-gray-400">
              Tools: VS Code, Git, MongoDB, Postman
            </p>

            <a
              href="https://vehicle-rental-frontend-brown.vercel.app/login"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 text-cyan-400 hover:underline"
            >
              View Live Project
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;
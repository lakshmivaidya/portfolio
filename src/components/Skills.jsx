function Skills() {
  return (
    <section id="skills" className="py-20 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              Telecom & Networking
            </h3>

            <p className="text-gray-300">
              GSM-R, LTE, LTE Architecture, Call Flows,
              Protocol Stack, Wireless Communication,
              Telecom Systems, 3GPP 36.331
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              Programming
            </h3>

            <p className="text-gray-300">
              C, Python (Basics), JavaScript,
              Data Structures
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              MERN Stack
            </h3>

            <p className="text-gray-300">
              React.js, Node.js, Express.js,
              MongoDB, REST APIs, Tailwind CSS
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              Testing & Automation
            </h3>

            <p className="text-gray-300">
              Test Strategy, LOT Preparation,
              Test Planning, Defect Tracking,
              Traceability Matrix, XML Automation
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              Tools
            </h3>

            <p className="text-gray-300">
              ClearCase, Valuemation,
              Wireshark, ELT, Jira,
              VS Code, Git, Postman
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              Databases
            </h3>

            <p className="text-gray-300">
              MongoDB
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;
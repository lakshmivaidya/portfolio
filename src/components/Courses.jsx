function Courses() {
  return (
    <section id="courses" className="py-20 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="bg-gray-900 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              Embedded Systems
            </h3>

            <p className="mt-3 text-gray-300">
              Completed Embedded Systems course from
              Vector India Institute, Bangalore.
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-300">
              <li>C Programming</li>
              <li>Embedded C</li>
              <li>Microcontrollers</li>
              <li>Linux Basics</li>
              <li>Debugging Concepts</li>
            </ul>

          </div>

          <div className="bg-gray-900 p-8 rounded-xl">

            <h3 className="text-2xl font-bold text-cyan-400">
              IIT-M Pravartak Certified Full Stack Development
            </h3>

            <p className="mt-3 text-gray-300">
              Successfully completed Full Stack Development
              certification with hands-on MERN stack training.
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-300">
              <li>JavaScript</li>
              <li>React.js</li>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>MongoDB</li>
              <li>REST APIs</li>
            </ul>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Courses;
import React from 'react'

function Projects() {
  return (
    <div>Projects

         <section id="projects" className="py-20 max-w-6xl mx-auto px-6">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Projects</h2>
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Project 1 */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <img
                    src="https://via.placeholder.com/400x200"
                    alt="Hospital Management Website"
                    className="rounded-lg"
                  />
                  <h3 className="mt-4 text-xl font-semibold">Hospital Management Website</h3>
                  <p className="mt-2 text-gray-600">
                    Developed a responsive healthcare platform using React, Tailwind CSS, and Firebase for real-time booking and data handling.
                  </p>
                  <p className="mt-2 text-sm text-gray-500">Tech Stack: React, Material UI, Tailwind CSS, Firebase</p>
                </div>

                {/* Project 2 */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <img
                    src="https://via.placeholder.com/400x200"
                    alt="Photography Portfolio Website"
                    className="rounded-lg"
                  />
                  <h3 className="mt-4 text-xl font-semibold">Photography Portfolio Website</h3>
                  <p className="mt-2 text-gray-600">
                    Created a modern and minimal photography showcase site for SK Film Production using React and Tailwind for optimal performance.
                  </p>
                  <p className="mt-2 text-sm text-gray-500">Tech Stack: React, Tailwind CSS, Material UI</p>
                </div>

                {/* Project 3 */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <img
                    src=""
                    alt="FoodNFun"
                    className="rounded-lg"
                  />
                  <h3 className="mt-4 text-xl font-semibold">FoodNFun – Microservices Based Calories System</h3>
                  <p className="mt-2 text-gray-600">
                    Backend system built with Java and Spring Boot to manage calorie data with centralized logging and Dockerized microservices.
                  </p>
                  <p className="mt-2 text-sm text-gray-500">Tech Stack: Java, Spring Boot, MongoDB, Docker</p>
                </div>

                 {/* Project 4 */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <img
                    src=""
                    alt="FoodNFun"
                    className="rounded-lg"
                  />
                  <h3 className="mt-4 text-xl font-semibold">FoodNFun – Microservices Based Calories System</h3>
                  <p className="mt-2 text-gray-600">
                    Backend system built with Java and Spring Boot to manage calorie data with centralized logging and Dockerized microservices.
                  </p>
                  <p className="mt-2 text-sm text-gray-500">Tech Stack: Java, Spring Boot, MongoDB, Docker</p>
                </div>

              </div>
            </section>
    </div>
  )
}

export default Projects
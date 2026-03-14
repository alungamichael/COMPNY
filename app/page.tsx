import { FaBuilding, FaTools, FaHardHat, FaDraftingCompass, FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaCheckCircle, FaAward, FaUsers, FaClock, FaArrowRight } from 'react-icons/fa'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm border-b border-gray-800 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <FaBuilding className="text-blue-400 text-2xl" />
              <span className="text-xl font-bold text-blue-400">CivilZone</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors">Home</a>
              <a href="#expertise" className="text-gray-300 hover:text-blue-400 transition-colors">Expertise</a>
              <a href="#services" className="text-gray-300 hover:text-blue-400 transition-colors">Services</a>
              <a href="#projects" className="text-gray-300 hover:text-blue-400 transition-colors">Projects</a>
              <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-green-900 to-blue-900 opacity-20"></div>
        <div className="container mx-auto px-4 py-20 relative">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <FaBuilding className="text-6xl text-blue-400 mr-4 animate-pulse" />
              <FaTools className="text-6xl text-green-400 animate-pulse" />
            </div>
            <h1 className="text-6xl font-bold text-blue-400 mb-4 uppercase tracking-wider">
              CivilZone Engineering
            </h1>
            <p className="text-3xl text-green-400 font-semibold uppercase mb-6">
              Built to Save
            </p>
            <p className="text-lg max-w-3xl mx-auto leading-relaxed mb-8">
              Multidisciplinary engineering consultancy integrating architects, engineers, and contractors
              into a unified team delivering structurally sound, cost-efficient, and future-ready solutions across Uganda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center">
                Get Started <FaArrowRight className="ml-2" />
              </a>
              <a href="#expertise" className="border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-8 py-3 rounded-lg font-semibold transition-colors">
                Our Expertise
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Elements Section */}
      <section id="expertise" className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-blue-400 mb-12 uppercase">
            Our Construction Expertise
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <FaHardHat className="text-5xl text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Safety First</h3>
              <p className="text-gray-300">Comprehensive safety protocols and risk management</p>
            </div>
            <div className="text-center group">
              <FaDraftingCompass className="text-5xl text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Precision Design</h3>
              <p className="text-gray-300">Accurate engineering drawings and detailed planning</p>
            </div>
            <div className="text-center group">
              <FaBuilding className="text-5xl text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Structural Integrity</h3>
              <p className="text-gray-300">Building strong, durable, and sustainable structures</p>
            </div>
            <div className="text-center group">
              <FaTools className="text-5xl text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Quality Construction</h3>
              <p className="text-gray-300">Expert craftsmanship and material excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-green-400 mb-12 uppercase">
            Why Choose CivilZone
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-blue-900/50 to-green-900/50 rounded-lg border border-blue-500/20">
              <FaAward className="text-5xl text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-blue-300 mb-4">Excellence</h3>
              <p className="text-gray-300">
                Award-winning engineering solutions with a proven track record of delivering exceptional results
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-900/50 to-blue-900/50 rounded-lg border border-green-500/20">
              <FaUsers className="text-5xl text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-300 mb-4">Expert Team</h3>
              <p className="text-gray-300">
                Multidisciplinary team of certified engineers, architects, and construction professionals
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-900/50 to-green-900/50 rounded-lg border border-blue-500/20">
              <FaClock className="text-5xl text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-blue-300 mb-4">Timely Delivery</h3>
              <p className="text-gray-300">
                Efficient project management ensuring on-time completion without compromising quality
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Experience */}
      <section id="services" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-900 to-green-900 p-8 rounded-lg">
              <h3 className="text-3xl font-bold text-blue-300 mb-6">Our Services</h3>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Civil Engineering & Structural Design</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Architectural Planning & Design</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Construction Management & Supervision</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Project Feasibility Studies</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Environmental Impact Assessment</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Quantity Surveying & Cost Estimation</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-900 to-blue-900 p-8 rounded-lg">
              <h3 className="text-3xl font-bold text-green-300 mb-6">Our Experience</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">5+</span>
                  </div>
                  <div>
                    <h4 className="text-blue-300 font-semibold">Years of Excellence</h4>
                    <p className="text-gray-300">Established in 2019</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">20+</span>
                  </div>
                  <div>
                    <h4 className="text-green-300 font-semibold">Projects Completed</h4>
                    <p className="text-gray-300">Across Uganda</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                    <FaMapMarkerAlt className="text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="text-blue-300 font-semibold">Location</h4>
                    <p className="text-gray-300">Wakiso, Uganda</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-blue-400 mb-12 uppercase">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-blue-500/20 hover:border-blue-400/50 transition-colors">
              <div className="w-full h-48 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg mb-4 flex items-center justify-center">
                <FaBuilding className="text-4xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-300 mb-2">Commercial Complex</h3>
              <p className="text-gray-300 mb-4">Multi-story commercial building with modern architectural design</p>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Kampala, Uganda</span>
                <span>2023</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-green-500/20 hover:border-green-400/50 transition-colors">
              <div className="w-full h-48 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg mb-4 flex items-center justify-center">
                <FaTools className="text-4xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-300 mb-2">Residential Estate</h3>
              <p className="text-gray-300 mb-4">Sustainable housing development with eco-friendly construction</p>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Entebbe, Uganda</span>
                <span>2022</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-blue-500/20 hover:border-blue-400/50 transition-colors">
              <div className="w-full h-48 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg mb-4 flex items-center justify-center">
                <FaDraftingCompass className="text-4xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-300 mb-2">Infrastructure Project</h3>
              <p className="text-gray-300 mb-4">Road and bridge construction with advanced engineering solutions</p>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Jinja, Uganda</span>
                <span>2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-green-400 mb-12 uppercase">
            Get In Touch
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-gradient-to-br from-blue-900/30 to-green-900/30 rounded-lg border border-blue-500/20 hover:border-blue-400/50 transition-colors">
              <FaPhone className="text-4xl text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Phone</h3>
              <p className="text-gray-300 mb-2">+256 781 484 532</p>
              <a href="tel:+256781484532" className="text-blue-400 hover:text-blue-300 text-sm">Call Now</a>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-lg border border-green-500/20 hover:border-green-400/50 transition-colors">
              <FaWhatsapp className="text-4xl text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-300 mb-2">WhatsApp</h3>
              <p className="text-gray-300 mb-2">+256 703 403 609</p>
              <a href="https://wa.me/256703403609" className="text-green-400 hover:text-green-300 text-sm">Send Message</a>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-900/30 to-green-900/30 rounded-lg border border-blue-500/20 hover:border-blue-400/50 transition-colors">
              <FaEnvelope className="text-4xl text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Email</h3>
              <p className="text-gray-300 mb-2">civilzoneconsultant@gmail.com</p>
              <a href="mailto:civilzoneconsultant@gmail.com" className="text-blue-400 hover:text-blue-300 text-sm">Send Email</a>
            </div>
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-400 mb-2">P.O. Box 114834, Wakiso, Uganda</p>
            <p className="text-green-400 font-semibold">Ready to start your project? Contact us today!</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-green-400 font-semibold text-lg mb-2">
            "When experts come together, exceptional things happen."
          </p>
          <p className="text-gray-500 mb-4">
            © 2024 civilzone engineering consult ltd. All rights reserved.
          </p>
          <p className="text-blue-400 font-bold text-xl mb-4 uppercase">
            Built to Save
          </p>
          <div className="flex justify-center space-x-6">
            <a href="#home" className="text-gray-400 hover:text-blue-400 transition-colors">Home</a>
            <a href="#expertise" className="text-gray-400 hover:text-blue-400 transition-colors">Expertise</a>
            <a href="#services" className="text-gray-400 hover:text-blue-400 transition-colors">Services</a>
            <a href="#projects" className="text-gray-400 hover:text-blue-400 transition-colors">Projects</a>
            <a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
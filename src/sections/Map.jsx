// Venue section with embedded Google Map and address details
function Map() {
  return (
    <section id="map" className="bg-white px-6 md:px-12 lg:px-20 py-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
        {/* Left: embedded map */}
        <div className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-sm border border-gray-200">
          <iframe
            title="Techno International New Town on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.614076437937!2d88.46432131495964!3d22.57978668518292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275a5d8d3ef29%3A0xcb6c6a37cf40e7!2sTechno%20International%20New%20Town%20(TINT)!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Right: address and guide */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Techno International New Town
          </h2>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            1/1, Service Rd, DG Block(Newtown), Action Area I, Newtown,
            Chakpachuria, West Bengal 700156
          </p>

          <p className="text-sm font-semibold text-gray-800 mb-2">Guide:</p>
          <ul className="text-sm text-gray-600 space-y-1 mb-6">
            <li>a. 15 mins from Netaji Subhash Chandra Bose International Airport.</li>
            <li>b. 2 mins from Biswa Bangla Gate.</li>
            <li>c. 4 mins from Ecospace Business Park.</li>
          </ul>

          <a
            href="https://maps.app.goo.gl/your-link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-3 px-6 rounded-lg transition-colors"
          >
            View on Google Maps &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}

export default Map

export default function Home() {
  return (
    <div className="w-full">

      
      <section className="relative h-[500px] w-full">
        <img
          src="/images/bus-hero.jpg"
          alt="Bus Hero"
          className="h-full w-full object-cover"
        />

     
        <div className="absolute inset-0 bg-brandTeal bg-opacity-40"></div>

        <div className="absolute inset-0 flex flex-col justify-center pl-8 lg:pl-20">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-xl leading-tight">
            Reliable & Professional <br /> Transport Provider
          </h1>

          <a
            href="/bookings"
            className="mt-4 inline-block bg-white px-6 py-3 rounded-lg font-semibold text-brandTeal hover:bg-gray-200 transition shadow-md"
          >
            CLICK HERE TO BOOK
          </a>
        </div>
      </section>

      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            OFFERING EXTENSIVE EXPERTISE
          </h2>
          <h3 className="text-brandTeal font-semibold text-xl mt-1">
            FOR ALL YOUR LAND TRANSPORT NEEDS
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto mt-4 leading-7">
            We are a modern bus ticketing service dedicated to helping you find reliable buses to your preferred destination—quickly, easily, and on time
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 space-y-16">

          <div className="flex items-start gap-6">
            <span className="w-12 h-12 flex justify-center items-center bg-brandTeal text-white text-2xl rounded-full flex-shrink-0">
              1
            </span>

            <div>
              <h3 className="text-2xl font-semibold text-gray-800">
                ONLINE BUS TICKET <span className="text-brandTeal">BOOKING</span>
              </h3>
              <p className="text-gray-600 mt-3 leading-7">
                We provide a seamless platform that allows users to search,compare, and book Bus
                tickets to any destination within few steps
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <span className="w-12 h-12 flex justify-center items-center bg-brandTeal text-white text-2xl rounded-full flex-shrink-0">
              2
            </span>

            <div>
              <h3 className="text-2xl font-semibold text-gray-800">
                BUS <span className="text-brandTeal">AVAILABILITY</span>
              </h3>
              <p className="text-gray-600 mt-3 leading-7">
                You can instantly check available buses,depature time.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="flex items-start gap-6">
            <span className="w-12 h-12 flex justify-center items-center bg-brandTeal text-white text-2xl rounded-full flex-shrink-0">
              3
            </span>

            <div>
            <h3 className="text-2xl font-semibold text-gray-800">
                MULTIPLE SECURE <span className="text-brandTeal">PAYMENT OPTIONS</span>
              </h3>
              <p className="text-gray-600 mt-3 leading-7">
                We support fast and secure payment through MTN Mobile Money, Orange Money
                Visa, Mastercard and Pay on Arrival.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* COMFORT SECTION */}
      <section className="relative h-[500px] w-full my-10">
        <img
          src="/images/staff-lounge.jpg"
          alt="Comfort Lounge"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-brandTeal bg-opacity-40"></div>

        <div className="absolute inset-0 flex flex-col justify-center pl-8 lg:pl-20 text-white max-w-xl">
          <h2 className="text-4xl font-extrabold">
            SPEND AN UNFORGETTABLE MOMENT
          </h2>
          <h3 className="text-xl mt-2 font-semibold">IN COMFORT!</h3>
        </div>
      </section>

      {/* DESTINATION EXPLORATION */}
      <section className="py-16 px-6 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold">EXPLORE YOUR FAVORITE DESTINATION</h2>
          <h3 className="text-brandTeal text-lg font-semibold mt-2">
            WITH STYLE AND COMFORT!
          </h3>
          <p className="mt-4 max-w-3xl leading-7 text-gray-300">
            Our staff is at your service, offering friendly and professional assistance for 
            your trip between Douala and Yaoundé. With years of experience, we ensure a high 
            standard of comfort and customer satisfaction. We also offer bus rentals suitable 
            for schools, events, and corporate transport.
          </p>
        </div>
      </section>

    </div>
  );
}

            
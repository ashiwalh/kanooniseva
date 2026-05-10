export default function Hero() {
  return (
    <section className="relative bg-[#0A1628] text-white text-center py-28 px-6 overflow-hidden">

      {/* GRADIENT BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0f2547] to-[#0A1628] opacity-80"></div>

      <div className="relative z-10">

        <p className="text-yellow-400 tracking-[4px] text-xs mb-4">
          NYAY AAPKE DWAR
        </p>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto">
          Legal Documents{" "}
          <span className="text-yellow-400">Ghar Baithe</span>
          <br />
          Koi Court Visit Nahi
        </h1>

        <p className="mt-6 text-gray-300 max-w-xl mx-auto text-lg leading-relaxed">
          Affidavit, Rent Agreement, Power of Attorney — sab kuch online,
          verified aur doorstep delivery ke saath.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <button className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 hover:shadow-yellow-500/30 transition">
            Browse Documents
          </button>

          <button className="border border-gray-400 px-8 py-3 rounded-xl hover:bg-white/10 transition">
            Aadhaar Verify
          </button>

        </div>

        <div className="mt-16 flex justify-center">

          <div className="flex flex-wrap justify-center gap-10 px-8 py-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">

            <div>
              <h2 className="text-2xl font-bold text-yellow-400">14,200+</h2>
              <p className="text-sm text-gray-400">Documents Delivered</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-yellow-400">24 Hr</h2>
              <p className="text-sm text-gray-400">Avg Delivery</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-yellow-400">99%</h2>
              <p className="text-sm text-gray-400">Valid Documents</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-yellow-400">50+</h2>
              <p className="text-sm text-gray-400">Cities Covered</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
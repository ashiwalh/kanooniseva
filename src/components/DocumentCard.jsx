import Navbar from "@/components/Navbar";
import DocumentCard from "@/components/DocumentCard";

export default function DocumentsPage() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-16 px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-yellow-500 text-xs tracking-widest">
            OUR SERVICES
          </p>

          <h1 className="text-4xl font-bold text-gray-900 mt-2">
            Legal Documents
          </h1>

          <p className="text-gray-500 mt-3">
            Court-verified, notarized aur doorstep delivered
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <DocumentCard 
            title="Affidavit" 
            price="499" 
            time="24 Hrs" 
          />

          <DocumentCard 
            title="Rent Agreement" 
            price="799" 
            time="48 Hrs" 
          />

          <DocumentCard 
            title="Power of Attorney" 
            price="999" 
            time="2-3 Days" 
          />

        </div>

      </section>
    </>
  );
}
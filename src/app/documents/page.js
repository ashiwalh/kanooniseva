import Navbar from "@/components/Navbar";
import DocumentCard from "@/components/DocumentCard";

export default function DocumentsPage() {
  return (
    <>
      <Navbar />

      <div className="p-8 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6 text-black">
          Available Documents
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          <DocumentCard title="Affidavit" price="499" />
          <DocumentCard title="Rent Agreement" price="799" />
          <DocumentCard title="Power of Attorney" price="999" />
        </div>
      </div>
    </>
  );
}
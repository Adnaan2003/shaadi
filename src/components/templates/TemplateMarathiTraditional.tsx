import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateMarathiTraditional = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-marathi-traditional"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-orange-50 to-yellow-50 p-12 font-serif"
    >
      <div className="border-4 border-orange-600 p-8 bg-white/90 shadow-2xl">
        {/* Header with Marathi Style */}
        <div className="text-center mb-8 border-b-4 border-orange-500 pb-6">
          <div className="text-5xl mb-2">🪔</div>
          <h1 className="text-4xl font-bold text-orange-700 mb-2">लग्न बायोडाटा</h1>
          <h2 className="text-3xl font-bold text-gray-800">Marriage Biodata</h2>
        </div>

        {/* Photo */}
        {data.photo && (
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src={data.photo}
                alt={data.fullName}
                className="w-32 h-32 object-cover rounded-lg border-4 border-orange-500"
              />
              <div className="absolute -top-2 -right-2 text-3xl">🕉️</div>
            </div>
          </div>
        )}

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-orange-700 mb-3 bg-orange-100 px-3 py-2 rounded">
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm pl-2">
            <div><span className="font-semibold text-orange-800">Name:</span> {data.fullName}</div>
            <div><span className="font-semibold text-orange-800">Gender:</span> {data.gender}</div>
            <div><span className="font-semibold text-orange-800">Date of Birth:</span> {data.dateOfBirth}</div>
            <div><span className="font-semibold text-orange-800">Age:</span> {data.age} years</div>
            <div><span className="font-semibold text-orange-800">Height:</span> {data.height}</div>
            <div><span className="font-semibold text-orange-800">Complexion:</span> {data.complexion}</div>
            <div><span className="font-semibold text-orange-800">Blood Group:</span> {data.bloodGroup}</div>
          </div>
        </div>

        {/* Education & Career */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-orange-700 mb-3 bg-orange-100 px-3 py-2 rounded">
            Education & Career
          </h3>
          <div className="space-y-2 text-sm pl-2">
            <p><span className="font-semibold text-orange-800">Education:</span> {data.education}</p>
            {data.collegeName && <p><span className="font-semibold text-orange-800">College:</span> {data.collegeName}</p>}
            <p><span className="font-semibold text-orange-800">Occupation:</span> {data.occupation}</p>
            {data.companyName && <p><span className="font-semibold text-orange-800">Company:</span> {data.companyName}</p>}
            {data.role && <p><span className="font-semibold text-orange-800">Role:</span> {data.role}</p>}
            {data.monthlyIncome && <p><span className="font-semibold text-orange-800">Monthly Income:</span> {data.monthlyIncome}</p>}
          </div>
        </div>

        {/* Family Details */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-orange-700 mb-3 bg-orange-100 px-3 py-2 rounded">
            Family Details
          </h3>
          <div className="space-y-2 text-sm pl-2">
            <p><span className="font-semibold text-orange-800">Father's Name:</span> {data.fatherName}</p>
            <p><span className="font-semibold text-orange-800">Mother's Name:</span> {data.motherName}</p>
            {data.siblings && <p><span className="font-semibold text-orange-800">Siblings:</span> {data.siblings}</p>}
            {data.familyType && <p><span className="font-semibold text-orange-800">Family Type:</span> {data.familyType}</p>}
            {data.nativePlace && <p><span className="font-semibold text-orange-800">Native Place:</span> {data.nativePlace}</p>}
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-bold text-orange-700 mb-3 bg-orange-100 px-3 py-2 rounded">
            Contact Information
          </h3>
          <div className="space-y-2 text-sm pl-2">
            <p><span className="font-semibold text-orange-800">Mobile:</span> {data.mobile}</p>
            {data.email && <p><span className="font-semibold text-orange-800">Email:</span> {data.email}</p>}
            {data.address && <p><span className="font-semibold text-orange-800">Address:</span> {data.address}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
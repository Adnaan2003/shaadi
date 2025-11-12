import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateKashmiriElegant = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-kashmiri-elegant"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 p-12 font-serif"
    >
      <div className="border-2 border-sky-400 rounded-lg p-8 bg-white/95 shadow-xl">
        {/* Kashmiri Style Header */}
        <div className="text-center mb-8 pb-6">
          <div className="text-5xl mb-3">🏔️</div>
          <h1 className="text-4xl font-bold text-sky-700 mb-2">Marriage Biodata</h1>
          <div className="h-1 w-32 bg-gradient-to-r from-sky-300 via-blue-400 to-sky-300 mx-auto rounded-full"></div>
        </div>

        {/* Photo */}
        {data.photo && (
          <div className="flex justify-center mb-6">
            <div className="rounded-full border-4 border-sky-400 p-1 bg-gradient-to-br from-sky-100 to-blue-100">
              <img
                src={data.photo}
                alt={data.fullName}
                className="w-32 h-32 object-cover rounded-full"
              />
            </div>
          </div>
        )}

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-sky-800 mb-4 text-center">
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Name:</span> {data.fullName}</div>
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Gender:</span> {data.gender}</div>
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Date of Birth:</span> {data.dateOfBirth}</div>
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Age:</span> {data.age} years</div>
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Height:</span> {data.height}</div>
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Complexion:</span> {data.complexion}</div>
            <div className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Blood Group:</span> {data.bloodGroup}</div>
          </div>
        </div>

        {/* Education & Career */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-sky-800 mb-4 text-center">
            Education & Career
          </h3>
          <div className="space-y-3 text-sm">
            <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Education:</span> {data.education}</p>
            {data.collegeName && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">College:</span> {data.collegeName}</p>}
            <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Occupation:</span> {data.occupation}</p>
            {data.companyName && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Company:</span> {data.companyName}</p>}
            {data.role && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Role:</span> {data.role}</p>}
            {data.monthlyIncome && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Monthly Income:</span> {data.monthlyIncome}</p>}
          </div>
        </div>

        {/* Family Details */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-sky-800 mb-4 text-center">
            Family Details
          </h3>
          <div className="space-y-3 text-sm">
            <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Father's Name:</span> {data.fatherName}</p>
            <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Mother's Name:</span> {data.motherName}</p>
            {data.siblings && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Siblings:</span> {data.siblings}</p>}
            {data.familyType && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Family Type:</span> {data.familyType}</p>}
            {data.nativePlace && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Native Place:</span> {data.nativePlace}</p>}
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-semibold text-sky-800 mb-4 text-center">
            Contact Information
          </h3>
          <div className="space-y-3 text-sm">
            <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Mobile:</span> {data.mobile}</p>
            {data.email && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Email:</span> {data.email}</p>}
            {data.address && <p className="border-l-2 border-sky-400 pl-3"><span className="font-semibold text-sky-700">Address:</span> {data.address}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
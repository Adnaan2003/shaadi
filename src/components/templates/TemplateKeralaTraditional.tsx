import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateKeralaTraditional = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-kerala-traditional"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-amber-50 to-yellow-50 p-12 font-serif"
    >
      <div className="border-8 border-double border-yellow-700 p-8 bg-white shadow-2xl">
        {/* Kerala Style Header */}
        <div className="text-center mb-8 pb-6 border-b-4 border-yellow-600">
          <div className="text-5xl mb-3">🌴</div>
          <h1 className="text-4xl font-bold text-yellow-800 mb-2" style={{fontFamily: 'Georgia, serif'}}>
            Marriage Biodata
          </h1>
          <div className="flex justify-center gap-4 text-2xl">
            <span>🪔</span>
            <span>🕉️</span>
            <span>🪔</span>
          </div>
        </div>

        {/* Photo with Kerala Frame */}
        {data.photo && (
          <div className="flex justify-center mb-6">
            <div className="border-4 border-yellow-600 p-2 bg-gradient-to-br from-yellow-100 to-amber-100">
              <img
                src={data.photo}
                alt={data.fullName}
                className="w-32 h-32 object-cover"
              />
            </div>
          </div>
        )}

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-yellow-800 mb-3 border-l-4 border-yellow-600 pl-3 bg-yellow-50 py-2">
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">Name:</span> {data.fullName}</div>
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">Gender:</span> {data.gender}</div>
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">DOB:</span> {data.dateOfBirth}</div>
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">Age:</span> {data.age} years</div>
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">Height:</span> {data.height}</div>
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">Complexion:</span> {data.complexion}</div>
            <div className="bg-amber-50 p-2 rounded"><span className="font-semibold">Blood Group:</span> {data.bloodGroup}</div>
          </div>
        </div>

        {/* Education & Career */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-yellow-800 mb-3 border-l-4 border-yellow-600 pl-3 bg-yellow-50 py-2">
            Education & Career
          </h3>
          <div className="space-y-2 text-sm">
            <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Education:</span> {data.education}</p>
            {data.collegeName && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">College:</span> {data.collegeName}</p>}
            <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Occupation:</span> {data.occupation}</p>
            {data.companyName && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Company:</span> {data.companyName}</p>}
            {data.role && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Role:</span> {data.role}</p>}
            {data.monthlyIncome && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Income:</span> {data.monthlyIncome}</p>}
          </div>
        </div>

        {/* Family Details */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-yellow-800 mb-3 border-l-4 border-yellow-600 pl-3 bg-yellow-50 py-2">
            Family Details
          </h3>
          <div className="space-y-2 text-sm">
            <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Father:</span> {data.fatherName}</p>
            <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Mother:</span> {data.motherName}</p>
            {data.siblings && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Siblings:</span> {data.siblings}</p>}
            {data.familyType && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Family Type:</span> {data.familyType}</p>}
            {data.nativePlace && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Native:</span> {data.nativePlace}</p>}
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-bold text-yellow-800 mb-3 border-l-4 border-yellow-600 pl-3 bg-yellow-50 py-2">
            Contact Information
          </h3>
          <div className="space-y-2 text-sm">
            <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Mobile:</span> {data.mobile}</p>
            {data.email && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Email:</span> {data.email}</p>}
            {data.address && <p className="bg-amber-50 p-2 rounded"><span className="font-semibold">Address:</span> {data.address}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
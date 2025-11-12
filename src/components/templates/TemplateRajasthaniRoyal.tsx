import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateRajasthaniRoyal = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-rajasthani-royal"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 p-12"
    >
      <div className="border-8 border-double border-amber-700 p-8 bg-gradient-to-br from-amber-50 to-orange-50 shadow-2xl">
        {/* Royal Rajasthani Header */}
        <div className="text-center mb-8 pb-6 border-b-4 border-amber-600">
          <div className="text-5xl mb-3">🏰</div>
          <h1 className="text-5xl font-bold text-amber-900 mb-2" style={{fontFamily: 'Georgia, serif'}}>
            विवाह बायोडाटा
          </h1>
          <h2 className="text-3xl font-semibold text-orange-800">Royal Marriage Biodata</h2>
          <div className="flex justify-center gap-3 mt-3 text-3xl">
            <span>👑</span>
            <span>🕉️</span>
            <span>👑</span>
          </div>
        </div>

        {/* Photo with Royal Frame */}
        {data.photo && (
          <div className="flex justify-center mb-6">
            <div className="border-4 border-amber-700 p-3 bg-gradient-to-br from-yellow-100 to-amber-200 rounded-lg shadow-lg">
              <img
                src={data.photo}
                alt={data.fullName}
                className="w-32 h-32 object-cover rounded"
              />
            </div>
          </div>
        )}

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center bg-gradient-to-r from-amber-200 to-orange-200 py-2 rounded">
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Name:</span> {data.fullName}
            </div>
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Gender:</span> {data.gender}
            </div>
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Date of Birth:</span> {data.dateOfBirth}
            </div>
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Age:</span> {data.age} years
            </div>
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Height:</span> {data.height}
            </div>
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Complexion:</span> {data.complexion}
            </div>
            <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Blood Group:</span> {data.bloodGroup}
            </div>
          </div>
        </div>

        {/* Education & Career */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center bg-gradient-to-r from-amber-200 to-orange-200 py-2 rounded">
            Education & Career
          </h3>
          <div className="space-y-3 text-sm">
            <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Education:</span> {data.education}
            </p>
            {data.collegeName && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">College:</span> {data.collegeName}
              </p>
            )}
            <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Occupation:</span> {data.occupation}
            </p>
            {data.companyName && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Company:</span> {data.companyName}
              </p>
            )}
            {data.role && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Role:</span> {data.role}
              </p>
            )}
            {data.monthlyIncome && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Monthly Income:</span> {data.monthlyIncome}
              </p>
            )}
          </div>
        </div>

        {/* Family Details */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center bg-gradient-to-r from-amber-200 to-orange-200 py-2 rounded">
            Family Details
          </h3>
          <div className="space-y-3 text-sm">
            <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Father's Name:</span> {data.fatherName}
            </p>
            <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Mother's Name:</span> {data.motherName}
            </p>
            {data.siblings && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Siblings:</span> {data.siblings}
              </p>
            )}
            {data.familyType && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Family Type:</span> {data.familyType}
              </p>
            )}
            {data.nativePlace && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Native Place:</span> {data.nativePlace}
              </p>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-2xl font-bold text-amber-900 mb-4 text-center bg-gradient-to-r from-amber-200 to-orange-200 py-2 rounded">
            Contact Information
          </h3>
          <div className="space-y-3 text-sm">
            <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
              <span className="font-bold text-amber-900">Mobile:</span> {data.mobile}
            </p>
            {data.email && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Email:</span> {data.email}
              </p>
            )}
            {data.address && (
              <p className="bg-amber-50 p-3 rounded border-l-4 border-amber-600">
                <span className="font-bold text-amber-900">Address:</span> {data.address}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
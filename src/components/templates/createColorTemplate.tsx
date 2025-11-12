import { BiodataData } from "@/types/biodata";

interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
}

export const createColorTemplate = (id: string, title: string, emoji: string, colors: ColorScheme) => {
  return ({ data }: { data: BiodataData }) => (
    <div
      id={id}
      className={`w-[210mm] min-h-[297mm] ${colors.bg} p-12 font-sans`}
    >
      <div className={`border-2 ${colors.primary} rounded-lg p-8 bg-white shadow-xl`}>
        {/* Header */}
        <div className="text-center mb-8 pb-6 border-b-2" style={{ borderColor: colors.accent }}>
          <div className="text-5xl mb-3">{emoji}</div>
          <h1 className={`text-4xl font-bold ${colors.secondary} mb-2`}>Marriage Biodata</h1>
        </div>

        {/* Photo */}
        {data.photo && (
          <div className="flex justify-center mb-6">
            <img
              src={data.photo}
              alt={data.fullName}
              className={`w-32 h-32 object-cover rounded-lg border-4 ${colors.primary}`}
            />
          </div>
        )}

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className={`text-xl font-bold ${colors.secondary} mb-3 pb-2 border-b ${colors.accent}`}>
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><span className="font-semibold">Name:</span> {data.fullName}</div>
            <div><span className="font-semibold">Gender:</span> {data.gender}</div>
            <div><span className="font-semibold">Date of Birth:</span> {data.dateOfBirth}</div>
            <div><span className="font-semibold">Age:</span> {data.age} years</div>
            <div><span className="font-semibold">Height:</span> {data.height}</div>
            <div><span className="font-semibold">Complexion:</span> {data.complexion}</div>
            <div><span className="font-semibold">Blood Group:</span> {data.bloodGroup}</div>
          </div>
        </div>

        {/* Education & Career */}
        <div className="mb-6">
          <h3 className={`text-xl font-bold ${colors.secondary} mb-3 pb-2 border-b ${colors.accent}`}>
            Education & Career
          </h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Education:</span> {data.education}</p>
            {data.collegeName && <p><span className="font-semibold">College:</span> {data.collegeName}</p>}
            <p><span className="font-semibold">Occupation:</span> {data.occupation}</p>
            {data.companyName && <p><span className="font-semibold">Company:</span> {data.companyName}</p>}
            {data.role && <p><span className="font-semibold">Role:</span> {data.role}</p>}
            {data.monthlyIncome && <p><span className="font-semibold">Monthly Income:</span> {data.monthlyIncome}</p>}
          </div>
        </div>

        {/* Family Details */}
        <div className="mb-6">
          <h3 className={`text-xl font-bold ${colors.secondary} mb-3 pb-2 border-b ${colors.accent}`}>
            Family Details
          </h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Father's Name:</span> {data.fatherName}</p>
            <p><span className="font-semibold">Mother's Name:</span> {data.motherName}</p>
            {data.siblings && <p><span className="font-semibold">Siblings:</span> {data.siblings}</p>}
            {data.familyType && <p><span className="font-semibold">Family Type:</span> {data.familyType}</p>}
            {data.nativePlace && <p><span className="font-semibold">Native Place:</span> {data.nativePlace}</p>}
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className={`text-xl font-bold ${colors.secondary} mb-3 pb-2 border-b ${colors.accent}`}>
            Contact Information
          </h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Mobile:</span> {data.mobile}</p>
            {data.email && <p><span className="font-semibold">Email:</span> {data.email}</p>}
            {data.address && <p><span className="font-semibold">Address:</span> {data.address}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
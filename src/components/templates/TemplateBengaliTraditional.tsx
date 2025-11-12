import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateBengaliTraditional = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-bengali-traditional"
      className="w-[210mm] min-h-[297mm] bg-white p-12 font-serif"
    >
      {/* Red and White Bengali Border */}
      <div className="border-4 border-red-600 p-8 h-full relative">
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-red-50 to-transparent"></div>
        
        {/* Header */}
        <div className="text-center mb-8 border-b-2 border-red-300 pb-6">
          <h1 className="text-4xl font-bold text-red-700 mb-2">বিবাহ বায়োডাটা</h1>
          <h2 className="text-3xl font-bold text-gray-800">Marriage Biodata</h2>
        </div>

        {/* Photo Section */}
        {data.photo && (
          <div className="flex justify-center mb-6">
            <img
              src={data.photo}
              alt={data.fullName}
              className="w-32 h-32 object-cover rounded-full border-4 border-red-500"
            />
          </div>
        )}

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-red-700 mb-3 border-b border-red-300 pb-1">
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
          <h3 className="text-xl font-bold text-red-700 mb-3 border-b border-red-300 pb-1">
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
          <h3 className="text-xl font-bold text-red-700 mb-3 border-b border-red-300 pb-1">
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
          <h3 className="text-xl font-bold text-red-700 mb-3 border-b border-red-300 pb-1">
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
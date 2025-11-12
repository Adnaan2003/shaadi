import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateDarkPremium = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-dark-premium"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-gray-900 to-black p-8 mx-auto"
    >
      <div className="border-2 border-amber-500 rounded-lg p-8">
        {/* Luxurious Header */}
        <div className="text-center mb-10 pb-6 border-b border-amber-500">
          <div className="text-amber-400 text-4xl mb-4">◈</div>
          <h1 className="text-5xl font-display text-amber-400 mb-2">{data.fullName}</h1>
          <p className="text-amber-300 text-lg font-light tracking-widest">MARRIAGE BIODATA</p>
          <div className="text-amber-400 text-4xl mt-4">◈</div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Photo with premium frame */}
          <div className="col-span-1">
            {data.photo && (
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg blur"></div>
                <div className="relative border-4 border-amber-500 rounded-lg overflow-hidden">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-72 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Premium Details */}
          <div className="col-span-2 space-y-5 text-white">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-5 rounded-lg border border-amber-500/30">
              <h2 className="text-2xl font-display text-amber-400 mb-4 tracking-wide">PERSONAL PROFILE</h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p><span className="text-amber-400">Age:</span> <span className="text-gray-300">{data.age} years</span></p>
                <p><span className="text-amber-400">Gender:</span> <span className="text-gray-300">{data.gender}</span></p>
                <p><span className="text-amber-400">Height:</span> <span className="text-gray-300">{data.height}</span></p>
                <p><span className="text-amber-400">Complexion:</span> <span className="text-gray-300">{data.complexion}</span></p>
                <p><span className="text-amber-400">Blood Group:</span> <span className="text-gray-300">{data.bloodGroup}</span></p>
                <p className="col-span-2"><span className="text-amber-400">Date of Birth:</span> <span className="text-gray-300">{data.dateOfBirth}</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-5 rounded-lg border border-amber-500/30">
              <h2 className="text-2xl font-display text-amber-400 mb-4 tracking-wide">PROFESSIONAL</h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-amber-400">Education:</span> <span className="text-gray-300">{data.education}</span></p>
                <p><span className="text-amber-400">College:</span> <span className="text-gray-300">{data.collegeName}</span></p>
                <p><span className="text-amber-400">Occupation:</span> <span className="text-gray-300">{data.occupation}</span></p>
                <p><span className="text-amber-400">Company:</span> <span className="text-gray-300">{data.companyName}</span></p>
                <p><span className="text-amber-400">Role:</span> <span className="text-gray-300">{data.role}</span></p>
                <p><span className="text-amber-400">Monthly Income:</span> <span className="text-gray-300">{data.monthlyIncome}</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-5 rounded-lg border border-amber-500/30">
              <h2 className="text-2xl font-display text-amber-400 mb-4 tracking-wide">FAMILY HERITAGE</h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-amber-400">Father:</span> <span className="text-gray-300">{data.fatherName}</span></p>
                <p><span className="text-amber-400">Mother:</span> <span className="text-gray-300">{data.motherName}</span></p>
                <p><span className="text-amber-400">Siblings:</span> <span className="text-gray-300">{data.siblings}</span></p>
                <p><span className="text-amber-400">Family Type:</span> <span className="text-gray-300">{data.familyType}</span></p>
                <p><span className="text-amber-400">Native Place:</span> <span className="text-gray-300">{data.nativePlace}</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-5 rounded-lg border border-amber-500/30">
              <h3 className="text-lg font-display text-amber-400 mb-2">CONTACT</h3>
              <div className="space-y-1 text-xs text-gray-300">
                <p>{data.mobile}</p>
                <p>{data.email}</p>
                <p>{data.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

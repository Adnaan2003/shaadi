import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateElegantFloral = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-elegant-floral"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-pink-50 via-white to-purple-50 p-8 mx-auto"
    >
      <div className="border-2 border-pink-300 rounded-3xl p-8 bg-white/80 backdrop-blur">
        {/* Decorative Floral Header */}
        <div className="text-center mb-8 relative">
          <div className="text-6xl mb-4">🌸</div>
          <h1 className="text-5xl font-display bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {data.fullName}
          </h1>
          <p className="text-pink-600 text-lg font-light italic">Marriage Biodata</p>
        </div>

        <div className="grid grid-cols-5 gap-6">
          {/* Photo with floral decoration */}
          <div className="col-span-2 relative">
            {data.photo && (
              <div className="relative">
                <div className="absolute -top-4 -left-4 text-4xl">🌺</div>
                <div className="absolute -bottom-4 -right-4 text-4xl">🌷</div>
                <div className="rounded-3xl overflow-hidden border-4 border-pink-200 shadow-xl">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="col-span-3 space-y-5">
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-5 rounded-2xl">
              <h2 className="text-2xl font-display text-pink-800 mb-4 flex items-center gap-2">
                🌹 Personal Information
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p><span className="text-pink-700 font-medium">Age:</span> {data.age} years</p>
                <p><span className="text-pink-700 font-medium">Gender:</span> {data.gender}</p>
                <p><span className="text-pink-700 font-medium">Height:</span> {data.height}</p>
                <p><span className="text-pink-700 font-medium">Complexion:</span> {data.complexion}</p>
                <p><span className="text-pink-700 font-medium">Blood Group:</span> {data.bloodGroup}</p>
                <p><span className="text-pink-700 font-medium">DOB:</span> {data.dateOfBirth}</p>
                <p className="col-span-2"><span className="text-pink-700 font-medium">Education:</span> {data.education}</p>
                <p className="col-span-2"><span className="text-pink-700 font-medium">College:</span> {data.collegeName}</p>
                <p className="col-span-2"><span className="text-pink-700 font-medium">Occupation:</span> {data.occupation}</p>
                <p className="col-span-2"><span className="text-pink-700 font-medium">Company:</span> {data.companyName}</p>
                <p className="col-span-2"><span className="text-pink-700 font-medium">Role:</span> {data.role}</p>
                <p className="col-span-2"><span className="text-pink-700 font-medium">Monthly Income:</span> {data.monthlyIncome}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-5 rounded-2xl">
              <h2 className="text-2xl font-display text-purple-800 mb-4 flex items-center gap-2">
                👨‍👩‍👧‍👦 Family Details
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-purple-700 font-medium">Father:</span> {data.fatherName}</p>
                <p><span className="text-purple-700 font-medium">Mother:</span> {data.motherName}</p>
                <p><span className="text-purple-700 font-medium">Siblings:</span> {data.siblings}</p>
                <p><span className="text-purple-700 font-medium">Family Type:</span> {data.familyType}</p>
                <p><span className="text-purple-700 font-medium">Native Place:</span> {data.nativePlace}</p>
              </div>
            </div>

            <div className="bg-pink-50 p-4 rounded-2xl border border-pink-200">
              <h3 className="text-lg font-display text-pink-800 mb-2">📞 Contact</h3>
              <div className="space-y-1 text-xs">
                <p className="text-purple-900">{data.mobile}</p>
                <p className="text-purple-900">{data.email}</p>
                <p className="text-purple-900">{data.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Footer */}
        <div className="text-center mt-6 text-pink-400">
          <p className="text-2xl">🌸 🌺 🌷 🌹 🌸</p>
        </div>
      </div>
    </div>
  );
};

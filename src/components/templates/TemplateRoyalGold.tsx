import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateRoyalGold = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-royal-gold"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-amber-50 to-yellow-50 p-8 mx-auto"
    >
      <div className="border-4 border-amber-600 rounded-lg p-8 bg-white shadow-2xl">
        {/* Decorative Header */}
        <div className="text-center mb-8 relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
            <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-white text-2xl">
              👑
            </div>
          </div>
          <div className="pt-10">
            <h1 className="text-5xl font-display text-amber-900 mb-2">Marriage Biodata</h1>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto"></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Photo with ornate frame */}
          <div className="col-span-1">
            {data.photo && (
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-lg"></div>
                <div className="relative border-4 border-white rounded-lg overflow-hidden shadow-xl">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="col-span-2 space-y-4">
            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 p-5 rounded-lg border-l-4 border-amber-600">
              <h2 className="text-2xl font-display text-amber-900 mb-3 flex items-center gap-2">
                <span>✦</span> Personal Details
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p><span className="text-amber-800 font-semibold">Name:</span> {data.fullName}</p>
                <p><span className="text-amber-800 font-semibold">Age:</span> {data.age} years</p>
                <p><span className="text-amber-800 font-semibold">Height:</span> {data.height}</p>
                <p><span className="text-amber-800 font-semibold">Complexion:</span> {data.complexion}</p>
                <p><span className="text-amber-800 font-semibold">Blood Group:</span> {data.bloodGroup}</p>
                <p><span className="text-amber-800 font-semibold">DOB:</span> {data.dateOfBirth}</p>
                <p className="col-span-2"><span className="text-amber-800 font-semibold">Education:</span> {data.education}</p>
                <p className="col-span-2"><span className="text-amber-800 font-semibold">College:</span> {data.collegeName}</p>
                <p className="col-span-2"><span className="text-amber-800 font-semibold">Occupation:</span> {data.occupation}</p>
                <p className="col-span-2"><span className="text-amber-800 font-semibold">Company:</span> {data.companyName}</p>
                <p className="col-span-2"><span className="text-amber-800 font-semibold">Role:</span> {data.role}</p>
                <p className="col-span-2"><span className="text-amber-800 font-semibold">Income:</span> {data.monthlyIncome}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 p-5 rounded-lg border-l-4 border-amber-600">
              <h2 className="text-2xl font-display text-amber-900 mb-3 flex items-center gap-2">
                <span>✦</span> Family Background
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-amber-800 font-semibold">Father:</span> {data.fatherName}</p>
                <p><span className="text-amber-800 font-semibold">Mother:</span> {data.motherName}</p>
                <p><span className="text-amber-800 font-semibold">Siblings:</span> {data.siblings}</p>
                <p><span className="text-amber-800 font-semibold">Family Type:</span> {data.familyType}</p>
                <p><span className="text-amber-800 font-semibold">Native:</span> {data.nativePlace}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 p-5 rounded-lg border-l-4 border-amber-600">
              <h2 className="text-2xl font-display text-amber-900 mb-3">Contact</h2>
              <div className="space-y-2 text-sm">
                <p className="text-amber-900">{data.mobile}</p>
                <p className="text-amber-900">{data.email}</p>
                <p className="text-amber-900 text-xs">{data.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

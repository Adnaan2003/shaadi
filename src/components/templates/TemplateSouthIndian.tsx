import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateSouthIndian = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-south-indian"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-green-50 to-yellow-50 p-8 mx-auto"
    >
      <div className="border-4 border-green-700 rounded-lg p-8 bg-white">
        {/* Traditional South Indian Header */}
        <div className="text-center mb-6 pb-4 border-b-2 border-green-700">
          <div className="text-5xl mb-3">🕉️</div>
          <h1 className="text-4xl font-display text-green-800 mb-1">திருமண விவரம்</h1>
          <p className="text-2xl text-green-700 mb-1">Marriage Biodata</p>
          <div className="flex justify-center items-center gap-3 mt-3">
            <span className="text-2xl">🪷</span>
            <span className="text-2xl">🌿</span>
            <span className="text-2xl">🪷</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Photo with traditional decoration */}
          <div className="col-span-1">
            {data.photo && (
              <div className="relative">
                <div className="absolute -top-2 -right-2 text-4xl">🪷</div>
                <div className="absolute -bottom-2 -left-2 text-4xl">🌿</div>
                <div className="border-4 border-green-600 rounded-lg overflow-hidden shadow-lg bg-white">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Details with South Indian styling */}
          <div className="col-span-2 space-y-4">
            <div className="bg-gradient-to-r from-green-100 to-yellow-100 p-5 rounded-lg border-l-4 border-green-700">
              <h2 className="text-2xl font-display text-green-900 mb-3">தனிப்பட்ட தகவல் / Personal Information</h2>
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
                <p><span className="font-semibold text-green-700">பெயர் / Name:</span> {data.fullName}</p>
                <p><span className="font-semibold text-green-700">வயது / Age:</span> {data.age} years</p>
                <p><span className="font-semibold text-green-700">உயரம் / Height:</span> {data.height}</p>
                <p><span className="font-semibold text-green-700">நிறம் / Complexion:</span> {data.complexion}</p>
                <p><span className="font-semibold text-green-700">Blood Group:</span> {data.bloodGroup}</p>
                <p><span className="font-semibold text-green-700">பிறந்த / DOB:</span> {data.dateOfBirth}</p>
                <p className="col-span-2"><span className="font-semibold text-green-700">கல்வி / Education:</span> {data.education}</p>
                <p className="col-span-2"><span className="font-semibold text-green-700">கல்லூரி / College:</span> {data.collegeName}</p>
                <p className="col-span-2"><span className="font-semibold text-green-700">தொழில் / Occupation:</span> {data.occupation}</p>
                <p className="col-span-2"><span className="font-semibold text-green-700">நிறுவனம் / Company:</span> {data.companyName}</p>
                <p className="col-span-2"><span className="font-semibold text-green-700">பதவி / Role:</span> {data.role}</p>
                <p className="col-span-2"><span className="font-semibold text-green-700">வருமானம் / Income:</span> {data.monthlyIncome}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-100 to-green-100 p-5 rounded-lg border-l-4 border-green-700">
              <h2 className="text-2xl font-display text-green-900 mb-3">குடும்ப விவரம் / Family Details</h2>
              <div className="space-y-2 text-sm text-gray-800">
                <p><span className="font-semibold text-green-700">தந்தை / Father:</span> {data.fatherName}</p>
                <p><span className="font-semibold text-green-700">தாய் / Mother:</span> {data.motherName}</p>
                <p><span className="font-semibold text-green-700">சகோதரர்கள் / Siblings:</span> {data.siblings}</p>
                <p><span className="font-semibold text-green-700">குடும்ப வகை / Family Type:</span> {data.familyType}</p>
                <p><span className="font-semibold text-green-700">சொந்த ஊர் / Native:</span> {data.nativePlace}</p>
              </div>
            </div>

            <div className="bg-green-100 p-5 rounded-lg border border-green-300">
              <h3 className="text-lg font-display text-green-900 mb-2">தொடர்பு / Contact</h3>
              <div className="space-y-2 text-sm text-gray-800">
                <p>{data.mobile}</p>
                <p>{data.email}</p>
                <p className="text-xs">{data.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Traditional Footer */}
        <div className="mt-6 text-center border-t-2 border-green-700 pt-4">
          <p className="text-green-800 font-display text-lg">திருமண வாழ்த்துக்கள் / Marriage Blessings</p>
          <div className="text-2xl mt-2">🪷 🕉️ 🪷</div>
        </div>
      </div>
    </div>
  );
};

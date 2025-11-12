import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateGujaratiTraditional = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-gujarati-traditional"
      className="w-[210mm] min-h-[297mm] bg-orange-50 p-8 mx-auto"
    >
      <div className="border-8 border-double border-orange-600 p-6 bg-white">
        {/* Traditional Gujarati Header */}
        <div className="text-center mb-6 border-b-4 border-orange-600 pb-4">
          <div className="text-5xl mb-2">🕉️</div>
          <h1 className="text-5xl font-display text-orange-800 mb-2">લગ્ન બાયોડેટા</h1>
          <p className="text-2xl text-orange-600">Marriage Biodata</p>
          <div className="flex justify-center items-center gap-4 mt-4">
            <div className="w-20 h-1 bg-orange-600"></div>
            <div className="text-2xl">🪔</div>
            <div className="w-20 h-1 bg-orange-600"></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Photo with traditional frame */}
          <div className="col-span-1">
            {data.photo && (
              <div className="relative">
                <div className="absolute -top-3 -left-3 w-full h-full border-4 border-orange-400 rounded-lg"></div>
                <div className="relative border-4 border-orange-600 rounded-lg overflow-hidden bg-white">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Details with Gujarati styling */}
          <div className="col-span-2 space-y-4">
            <div className="bg-gradient-to-r from-orange-100 to-yellow-100 p-5 rounded-lg border-l-4 border-orange-600">
              <h2 className="text-2xl font-display text-orange-900 mb-3 flex items-center gap-2">
                🙏 વ્યક્તિગત માહિતી / Personal Information
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
                <p><span className="font-semibold text-orange-700">નામ / Name:</span> {data.fullName}</p>
                <p><span className="font-semibold text-orange-700">ઉંમર / Age:</span> {data.age} years</p>
                <p><span className="font-semibold text-orange-700">ઊંચાઈ / Height:</span> {data.height}</p>
                <p><span className="font-semibold text-orange-700">રંગ / Complexion:</span> {data.complexion}</p>
                <p><span className="font-semibold text-orange-700">બ્લડ ગ્રુપ:</span> {data.bloodGroup}</p>
                <p><span className="font-semibold text-orange-700">જન્મ / DOB:</span> {data.dateOfBirth}</p>
                <p className="col-span-2"><span className="font-semibold text-orange-700">શિક્ષણ / Education:</span> {data.education}</p>
                <p className="col-span-2"><span className="font-semibold text-orange-700">કોલેજ / College:</span> {data.collegeName}</p>
                <p className="col-span-2"><span className="font-semibold text-orange-700">વ્યવસાય / Occupation:</span> {data.occupation}</p>
                <p className="col-span-2"><span className="font-semibold text-orange-700">કંપની / Company:</span> {data.companyName}</p>
                <p className="col-span-2"><span className="font-semibold text-orange-700">ભૂમિકા / Role:</span> {data.role}</p>
                <p className="col-span-2"><span className="font-semibold text-orange-700">આવક / Income:</span> {data.monthlyIncome}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-5 rounded-lg border-l-4 border-orange-600">
              <h2 className="text-2xl font-display text-orange-900 mb-3 flex items-center gap-2">
                👨‍👩‍👧‍👦 કુટુંબ વિગત / Family Details
              </h2>
              <div className="space-y-2 text-sm text-gray-800">
                <p><span className="font-semibold text-orange-700">પિતા / Father:</span> {data.fatherName}</p>
                <p><span className="font-semibold text-orange-700">માતા / Mother:</span> {data.motherName}</p>
                <p><span className="font-semibold text-orange-700">ભાઈ-બહેન / Siblings:</span> {data.siblings}</p>
                <p><span className="font-semibold text-orange-700">કુટુંબ પ્રકાર:</span> {data.familyType}</p>
                <p><span className="font-semibold text-orange-700">મૂળ વતન / Native:</span> {data.nativePlace}</p>
              </div>
            </div>

            <div className="bg-orange-100 p-5 rounded-lg border border-orange-300">
              <h3 className="text-lg font-display text-orange-900 mb-2">સંપર્ક / Contact</h3>
              <div className="space-y-2 text-sm text-gray-800">
                <p>{data.mobile}</p>
                <p>{data.email}</p>
                <p className="text-xs">{data.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Traditional Footer */}
        <div className="mt-6 text-center border-t-4 border-orange-600 pt-4">
          <p className="text-orange-700 font-display text-lg">શુભ લગ્ન / Best Wishes for Marriage</p>
          <div className="text-2xl mt-2">🪔 🕉️ 🪔</div>
        </div>
      </div>
    </div>
  );
};

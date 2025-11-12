import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplatePunjabiVibrant = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-punjabi-vibrant"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100 p-8 mx-auto"
    >
      <div className="border-8 border-double border-orange-600 p-6 bg-white rounded-lg">
        {/* Vibrant Punjabi Header */}
        <div className="text-center mb-6 pb-4 border-b-4 border-orange-600">
          <div className="text-5xl mb-3">🪯</div>
          <h1 className="text-5xl font-display text-orange-800 mb-2">ਵਿਆਹ ਦਾ ਬਾਇਓਡਾਟਾ</h1>
          <p className="text-3xl text-red-700 font-bold">Marriage Biodata</p>
          <div className="flex justify-center items-center gap-4 mt-4">
            <span className="text-3xl">🥁</span>
            <span className="text-3xl">💃</span>
            <span className="text-3xl">🥁</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Photo with vibrant frame */}
          <div className="col-span-1 relative">
            {data.photo && (
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-lg blur"></div>
                <div className="relative border-4 border-white rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Vibrant Details */}
          <div className="col-span-2 space-y-4">
            <div className="bg-gradient-to-r from-yellow-200 via-orange-200 to-red-200 p-5 rounded-lg border-4 border-orange-500 shadow-lg">
              <h2 className="text-2xl font-display text-orange-900 mb-3 flex items-center gap-2">
                🎭 ਨਿੱਜੀ ਜਾਣਕਾਰੀ / Personal Information
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm font-semibold text-gray-800">
                <p className="bg-white p-2 rounded"><span className="text-orange-700">ਨਾਮ / Name:</span> {data.fullName}</p>
                <p className="bg-white p-2 rounded"><span className="text-orange-700">ਉਮਰ / Age:</span> {data.age} years</p>
                <p className="bg-white p-2 rounded"><span className="text-orange-700">ਉਚਾਈ / Height:</span> {data.height}</p>
                <p className="bg-white p-2 rounded"><span className="text-orange-700">ਰੰਗ / Complexion:</span> {data.complexion}</p>
                <p className="bg-white p-2 rounded"><span className="text-orange-700">Blood Group:</span> {data.bloodGroup}</p>
                <p className="bg-white p-2 rounded"><span className="text-orange-700">ਜਨਮ / DOB:</span> {data.dateOfBirth}</p>
                <p className="bg-white p-2 rounded col-span-2"><span className="text-orange-700">ਪੜ੍ਹਾਈ / Education:</span> {data.education}</p>
                <p className="bg-white p-2 rounded col-span-2"><span className="text-orange-700">ਕਾਲਜ / College:</span> {data.collegeName}</p>
                <p className="bg-white p-2 rounded col-span-2"><span className="text-orange-700">ਕਿੱਤਾ / Occupation:</span> {data.occupation}</p>
                <p className="bg-white p-2 rounded col-span-2"><span className="text-orange-700">ਕੰਪਨੀ / Company:</span> {data.companyName}</p>
                <p className="bg-white p-2 rounded col-span-2"><span className="text-orange-700">ਭੂਮਿਕਾ / Role:</span> {data.role}</p>
                <p className="bg-white p-2 rounded col-span-2"><span className="text-orange-700">ਆਮਦਨ / Income:</span> {data.monthlyIncome}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-200 via-orange-200 to-yellow-200 p-5 rounded-lg border-4 border-red-500 shadow-lg">
              <h2 className="text-2xl font-display text-red-900 mb-3 flex items-center gap-2">
                👨‍👩‍👧‍👦 ਪਰਿਵਾਰਕ ਵੇਰਵਾ / Family Details
              </h2>
              <div className="space-y-2 text-sm font-semibold text-gray-800">
                <p className="bg-white p-2 rounded"><span className="text-red-700">ਪਿਤਾ / Father:</span> {data.fatherName}</p>
                <p className="bg-white p-2 rounded"><span className="text-red-700">ਮਾਤਾ / Mother:</span> {data.motherName}</p>
                <p className="bg-white p-2 rounded"><span className="text-red-700">ਭੈਣ-ਭਰਾ / Siblings:</span> {data.siblings}</p>
                <p className="bg-white p-2 rounded"><span className="text-red-700">ਪਰਿਵਾਰ / Family Type:</span> {data.familyType}</p>
                <p className="bg-white p-2 rounded"><span className="text-red-700">ਪਿੰਡ / Native:</span> {data.nativePlace}</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-200 to-orange-200 p-5 rounded-lg border-2 border-orange-500">
              <h3 className="text-lg font-display text-orange-900 mb-2">ਸੰਪਰਕ / Contact</h3>
              <div className="space-y-2 text-sm font-semibold text-gray-800">
                <p className="bg-white p-2 rounded">{data.mobile}</p>
                <p className="bg-white p-2 rounded">{data.email}</p>
                <p className="bg-white p-2 rounded text-xs">{data.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vibrant Footer */}
        <div className="mt-6 text-center border-t-4 border-orange-600 pt-4">
          <p className="text-orange-800 font-display text-xl font-bold">ਵਧਾਈਆਂ / Congratulations!</p>
          <div className="text-3xl mt-2">🥁 💃 🪯 🕺 🥁</div>
        </div>
      </div>
    </div>
  );
};

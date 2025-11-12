import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateBlueProfessional = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-blue-professional"
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-blue-50 to-cyan-50 p-8 mx-auto"
    >
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 text-white">
          <h1 className="text-5xl font-display mb-2">{data.fullName}</h1>
          <p className="text-xl font-light">Marriage Biodata</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-3 gap-6">
            {/* Photo */}
            <div className="col-span-1">
              {data.photo && (
                <div className="rounded-lg overflow-hidden border-4 border-blue-200 shadow-lg">
                  <img
                    src={data.photo}
                    alt={data.fullName}
                    className="w-full h-72 object-cover"
                  />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="col-span-2 space-y-5">
              <section className="border-l-4 border-blue-600 pl-4">
                <h2 className="text-2xl font-display text-blue-900 mb-3">Personal Details</h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-blue-600 text-xs font-medium">Date of Birth</p>
                    <p className="text-blue-900 font-semibold">{data.dateOfBirth}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-blue-600 text-xs font-medium">Age</p>
                    <p className="text-blue-900 font-semibold">{data.age} years</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-blue-600 text-xs font-medium">Height</p>
                    <p className="text-blue-900 font-semibold">{data.height}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-blue-600 text-xs font-medium">Blood Group</p>
                    <p className="text-blue-900 font-semibold">{data.bloodGroup}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded col-span-2">
                    <p className="text-blue-600 text-xs font-medium">Complexion</p>
                    <p className="text-blue-900 font-semibold">{data.complexion}</p>
                  </div>
                </div>
              </section>

              <section className="border-l-4 border-cyan-600 pl-4">
                <h2 className="text-2xl font-display text-cyan-900 mb-3">Professional</h2>
                <div className="space-y-3">
                  <div className="bg-cyan-50 p-3 rounded">
                    <p className="text-cyan-600 text-xs font-medium">Education</p>
                    <p className="text-cyan-900 font-semibold">{data.education}</p>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded">
                    <p className="text-cyan-600 text-xs font-medium">College</p>
                    <p className="text-cyan-900 font-semibold">{data.collegeName}</p>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded">
                    <p className="text-cyan-600 text-xs font-medium">Occupation</p>
                    <p className="text-cyan-900 font-semibold">{data.occupation}</p>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded">
                    <p className="text-cyan-600 text-xs font-medium">Company</p>
                    <p className="text-cyan-900 font-semibold">{data.companyName}</p>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded">
                    <p className="text-cyan-600 text-xs font-medium">Role</p>
                    <p className="text-cyan-900 font-semibold">{data.role}</p>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded">
                    <p className="text-cyan-600 text-xs font-medium">Monthly Income</p>
                    <p className="text-cyan-900 font-semibold">{data.monthlyIncome}</p>
                  </div>
                </div>
              </section>

              <section className="border-l-4 border-blue-600 pl-4">
                <h2 className="text-2xl font-display text-blue-900 mb-3">Family</h2>
                <div className="space-y-2 text-sm">
                  <p><span className="text-blue-600 font-medium">Father:</span> {data.fatherName}</p>
                  <p><span className="text-blue-600 font-medium">Mother:</span> {data.motherName}</p>
                  <p><span className="text-blue-600 font-medium">Siblings:</span> {data.siblings}</p>
                  <p><span className="text-blue-600 font-medium">Family Type:</span> {data.familyType}</p>
                  <p><span className="text-blue-600 font-medium">Native Place:</span> {data.nativePlace}</p>
                </div>
              </section>

              <section className="border-l-4 border-cyan-600 pl-4">
                <h2 className="text-2xl font-display text-cyan-900 mb-3">Contact Information</h2>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <span className="text-cyan-600 font-medium">📱</span>
                    <span className="text-cyan-900">{data.mobile}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-cyan-600 font-medium">📧</span>
                    <span className="text-cyan-900">{data.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-cyan-600 font-medium">📍</span>
                    <span className="text-cyan-900">{data.address}</span>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

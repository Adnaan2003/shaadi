import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateMinimalModern = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-minimal-modern"
      className="w-[210mm] min-h-[297mm] bg-white p-12 mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-display text-gray-900 mb-2">{data.fullName}</h1>
        <div className="w-24 h-1 bg-gray-900 mx-auto"></div>
      </div>

      <div className="grid grid-cols-5 gap-8">
        {/* Photo */}
        <div className="col-span-2">
          {data.photo && (
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={data.photo}
                alt={data.fullName}
                className="w-full h-80 object-cover"
              />
            </div>
          )}
        </div>

        {/* Details */}
        <div className="col-span-3 space-y-6">
          <section>
            <h2 className="text-2xl font-display text-gray-900 mb-4 pb-2 border-b border-gray-300">
              Personal
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wide">Age</p>
                <p className="text-gray-900 font-medium">{data.age} years</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wide">Height</p>
                <p className="text-gray-900 font-medium">{data.height}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wide">DOB</p>
                <p className="text-gray-900 font-medium">{data.dateOfBirth}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wide">Blood Group</p>
                <p className="text-gray-900 font-medium">{data.bloodGroup}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-xs uppercase tracking-wide">Education</p>
                <p className="text-gray-900 font-medium">{data.education}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-xs uppercase tracking-wide">College</p>
                <p className="text-gray-900 font-medium">{data.collegeName}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-xs uppercase tracking-wide">Occupation</p>
                <p className="text-gray-900 font-medium">{data.occupation}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-xs uppercase tracking-wide">Company</p>
                <p className="text-gray-900 font-medium">{data.companyName}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-xs uppercase tracking-wide">Role</p>
                <p className="text-gray-900 font-medium">{data.role}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 text-xs uppercase tracking-wide">Income</p>
                <p className="text-gray-900 font-medium">{data.monthlyIncome}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-display text-gray-900 mb-4 pb-2 border-b border-gray-300">
              Family
            </h2>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">Father:</span> <span className="text-gray-900 font-medium">{data.fatherName}</span></p>
              <p><span className="text-gray-500">Mother:</span> <span className="text-gray-900 font-medium">{data.motherName}</span></p>
              <p><span className="text-gray-500">Siblings:</span> <span className="text-gray-900 font-medium">{data.siblings}</span></p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-display text-gray-900 mb-4 pb-2 border-b border-gray-300">
              Contact
            </h2>
            <div className="space-y-2 text-sm">
              <p className="text-gray-900">{data.mobile}</p>
              <p className="text-gray-900">{data.email}</p>
              <p className="text-gray-600 text-xs">{data.address}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

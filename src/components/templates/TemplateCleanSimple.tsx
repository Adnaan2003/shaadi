import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateCleanSimple = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-clean-simple"
      className="w-[210mm] min-h-[297mm] bg-gray-50 p-12 mx-auto"
    >
      <div className="bg-white p-10 rounded shadow-sm border border-gray-200">
        {/* Simple Header */}
        <div className="text-center mb-10 pb-6 border-b-2 border-gray-300">
          <h1 className="text-5xl font-display text-gray-900 mb-3">{data.fullName}</h1>
          <p className="text-gray-600 text-lg">Marriage Biodata</p>
        </div>

        <div className="flex gap-8">
          {/* Photo */}
          <div className="w-1/3">
            {data.photo && (
              <div className="rounded overflow-hidden border-2 border-gray-300">
                <img
                  src={data.photo}
                  alt={data.fullName}
                  className="w-full h-80 object-cover"
                />
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3 uppercase tracking-wide">
                Personal Information
              </h2>
              <div className="space-y-2 text-sm text-gray-700">
                <p className="grid grid-cols-2">
                  <span className="font-medium">Date of Birth:</span>
                  <span>{data.dateOfBirth}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Age:</span>
                  <span>{data.age} years</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Gender:</span>
                  <span>{data.gender}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Height:</span>
                  <span>{data.height}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Complexion:</span>
                  <span>{data.complexion}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Blood Group:</span>
                  <span>{data.bloodGroup}</span>
                </p>
              </div>
            </section>

            <section className="pt-4 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3 uppercase tracking-wide">
                Education & Career
              </h2>
              <div className="space-y-2 text-sm text-gray-700">
                <p className="grid grid-cols-2">
                  <span className="font-medium">Education:</span>
                  <span>{data.education}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">College:</span>
                  <span>{data.collegeName}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Occupation:</span>
                  <span>{data.occupation}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Company:</span>
                  <span>{data.companyName}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Role:</span>
                  <span>{data.role}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Income:</span>
                  <span>{data.monthlyIncome}</span>
                </p>
              </div>
            </section>

            <section className="pt-4 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3 uppercase tracking-wide">
                Family Details
              </h2>
              <div className="space-y-2 text-sm text-gray-700">
                <p className="grid grid-cols-2">
                  <span className="font-medium">Father's Name:</span>
                  <span>{data.fatherName}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Mother's Name:</span>
                  <span>{data.motherName}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Siblings:</span>
                  <span>{data.siblings}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Family Type:</span>
                  <span>{data.familyType}</span>
                </p>
                <p className="grid grid-cols-2">
                  <span className="font-medium">Native Place:</span>
                  <span>{data.nativePlace}</span>
                </p>
              </div>
            </section>

            <section className="pt-4 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3 uppercase tracking-wide">
                Contact
              </h2>
              <div className="space-y-2 text-sm text-gray-700">
                <p>{data.mobile}</p>
                <p>{data.email}</p>
                <p className="text-xs">{data.address}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

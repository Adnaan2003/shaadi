import { BiodataData } from "@/types/biodata";

interface TemplateProps {
  data: BiodataData;
}

export const TemplateTraditionalIndian = ({ data }: TemplateProps) => {
  return (
    <div
      id="template-traditional-indian"
      className="w-[210mm] min-h-[297mm] bg-white p-8 mx-auto"
    >
      <div className="border-8 border-double border-red-700 p-6 h-full">
        {/* Header */}
        <div className="text-center mb-6 border-b-4 border-red-700 pb-4">
          <div className="text-4xl font-display text-red-800 mb-2">॥ श्री गणेशाय नमः ॥</div>
          <h1 className="text-5xl font-display text-red-900 mt-4">विवाह बायोडेटा</h1>
          <div className="text-2xl text-red-700 mt-2">Marriage Biodata</div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Photo */}
          <div className="col-span-1">
            {data.photo && (
              <div className="border-4 border-red-700 rounded-lg overflow-hidden">
                <img
                  src={data.photo}
                  alt={data.fullName}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}
          </div>

          {/* Details */}
          <div className="col-span-2 space-y-4 text-gray-800">
            <div className="bg-red-50 p-4 rounded">
              <h2 className="text-2xl font-display text-red-900 mb-3 border-b-2 border-red-700 pb-2">
                Personal Information
              </h2>
              <div className="space-y-2">
                <p><span className="font-semibold">Name:</span> {data.fullName}</p>
                <p><span className="font-semibold">Date of Birth:</span> {data.dateOfBirth}</p>
                <p><span className="font-semibold">Age:</span> {data.age} years</p>
                <p><span className="font-semibold">Height:</span> {data.height}</p>
                <p><span className="font-semibold">Complexion:</span> {data.complexion}</p>
                <p><span className="font-semibold">Education:</span> {data.education}</p>
                <p><span className="font-semibold">College:</span> {data.collegeName}</p>
                <p><span className="font-semibold">Occupation:</span> {data.occupation}</p>
                <p><span className="font-semibold">Company:</span> {data.companyName}</p>
                <p><span className="font-semibold">Role:</span> {data.role}</p>
                <p><span className="font-semibold">Income:</span> {data.monthlyIncome}</p>
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded">
              <h2 className="text-2xl font-display text-red-900 mb-3 border-b-2 border-red-700 pb-2">
                Family Details
              </h2>
              <div className="space-y-2">
                <p><span className="font-semibold">Father:</span> {data.fatherName}</p>
                <p><span className="font-semibold">Mother:</span> {data.motherName}</p>
                <p><span className="font-semibold">Siblings:</span> {data.siblings}</p>
                <p><span className="font-semibold">Family Type:</span> {data.familyType}</p>
                <p><span className="font-semibold">Native Place:</span> {data.nativePlace}</p>
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded">
              <h2 className="text-2xl font-display text-red-900 mb-3 border-b-2 border-red-700 pb-2">
                Contact
              </h2>
              <div className="space-y-2">
                <p><span className="font-semibold">Mobile:</span> {data.mobile}</p>
                <p><span className="font-semibold">Email:</span> {data.email}</p>
                <p><span className="font-semibold">Address:</span> {data.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

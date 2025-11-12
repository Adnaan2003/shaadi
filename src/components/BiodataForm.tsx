import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Upload, Save } from "lucide-react";
import { BiodataData } from "@/types/biodata";
import { saveBiodataData } from "@/lib/biodataStorage";
import { useToast } from "@/hooks/use-toast";

interface BiodataFormProps {
  data: BiodataData;
  onChange: (data: BiodataData) => void;
  onSubmit: () => void;
}

export const BiodataForm = ({ data, onChange, onSubmit }: BiodataFormProps) => {
  const { toast } = useToast();

  const handleInputChange = (field: keyof BiodataData, value: string | number) => {
    const newData = { ...data, [field]: value };
    
    // Auto-calculate age from DOB
    if (field === "dateOfBirth" && value) {
      const dob = new Date(value as string);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
      }
      newData.age = age;
    }
    
    // Auto-capitalize names
    if (field === "fullName" || field === "fatherName" || field === "motherName") {
      newData[field] = (value as string).replace(/\b\w/g, (char) => char.toUpperCase());
    }
    
    onChange(newData);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange("photo", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    saveBiodataData(data);
    toast({
      title: "Saved!",
      description: "Your biodata has been saved successfully.",
    });
  };

  const sections = [
    {
      title: "Personal Information",
      fields: [
        { key: "fullName", label: "Full Name", type: "text", required: true },
        { key: "gender", label: "Gender", type: "select", options: ["Male", "Female"], required: true },
        { key: "dateOfBirth", label: "Date of Birth", type: "date", required: true },
        { key: "age", label: "Age", type: "number", disabled: true },
        { key: "height", label: "Height", type: "text", placeholder: "e.g., 5'8\"" },
        { key: "complexion", label: "Complexion", type: "text" },
        { key: "bloodGroup", label: "Blood Group", type: "text", placeholder: "e.g., A+" },
        { key: "education", label: "Education", type: "text" },
        { key: "collegeName", label: "College Name", type: "text" },
        { key: "occupation", label: "Occupation", type: "text" },
        { key: "companyName", label: "Company Name", type: "text" },
        { key: "role", label: "Role", type: "text" },
        { key: "monthlyIncome", label: "Monthly Income", type: "text", placeholder: "e.g., ₹50,000" },
      ],
    },
    {
      title: "Family Details",
      fields: [
        { key: "fatherName", label: "Father's Name", type: "text" },
        { key: "motherName", label: "Mother's Name", type: "text" },
        { key: "siblings", label: "Siblings", type: "text", placeholder: "e.g., 1 Brother, 1 Sister" },
        { key: "familyType", label: "Family Type", type: "text", placeholder: "e.g., Nuclear/Joint" },
        { key: "nativePlace", label: "Native Place", type: "text" },
      ],
    },
    {
      title: "Contact Details",
      fields: [
        { key: "mobile", label: "Mobile Number", type: "tel", required: true },
        { key: "email", label: "Email", type: "email" },
        { key: "address", label: "Address", type: "textarea" },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-5xl mx-auto"
    >
      {/* Photo Upload */}
      <Card className="p-8 bg-card/80 backdrop-blur-sm shadow-card hover:shadow-soft transition-all duration-300">
        <h2 className="text-3xl font-display font-semibold mb-6 bg-gradient-romantic bg-clip-text text-transparent">
          Profile Photo
        </h2>
        <div className="flex items-center gap-8">
          {data.photo && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-40 h-40 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-glow"
            >
              <img src={data.photo} alt="Profile" className="w-full h-full object-cover" />
            </motion.div>
          )}
          <Label htmlFor="photo" className="cursor-pointer">
            <div className="flex items-center gap-3 px-6 py-4 bg-gradient-romantic text-primary-foreground rounded-xl hover:shadow-glow transition-all duration-300 font-medium">
              <Upload className="w-5 h-5" />
              <span>Upload Photo</span>
            </div>
            <Input
              id="photo"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </Label>
        </div>
      </Card>

      {/* Form Sections */}
      {sections.map((section, idx) => (
        <Card key={idx} className="p-8 bg-card/80 backdrop-blur-sm shadow-card hover:shadow-soft transition-all duration-300">
          <h2 className="text-3xl font-display font-semibold mb-6 bg-gradient-romantic bg-clip-text text-transparent">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.fields.map((field) => (
              <div
                key={field.key}
                className={field.type === "textarea" ? "md:col-span-2" : ""}
              >
                <Label htmlFor={field.key}>
                  {field.label}
                  {field.required && <span className="text-destructive ml-1">*</span>}
                </Label>
                {field.type === "select" ? (
                  <Select
                    value={data[field.key as keyof BiodataData] as string}
                    onValueChange={(value) =>
                      handleInputChange(field.key as keyof BiodataData, value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${field.label}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : field.type === "textarea" ? (
                  <Textarea
                    id={field.key}
                    value={data[field.key as keyof BiodataData] as string}
                    onChange={(e) =>
                      handleInputChange(field.key as keyof BiodataData, e.target.value)
                    }
                    placeholder={field.placeholder}
                    rows={3}
                  />
                ) : (
                  <Input
                    id={field.key}
                    type={field.type}
                    value={data[field.key as keyof BiodataData] as string}
                    onChange={(e) =>
                      handleInputChange(field.key as keyof BiodataData, e.target.value)
                    }
                    placeholder={field.placeholder}
                    disabled={field.disabled}
                  />
                )}
              </div>
            ))}
          </div>
        </Card>
      ))}

      {/* Action Buttons */}
      <div className="flex gap-6 justify-end sticky bottom-6 bg-card/80 backdrop-blur-xl p-6 rounded-2xl border border-border/50 shadow-soft">
        <Button onClick={handleSave} variant="outline" size="lg" className="gap-2 bg-background/80">
          <Save className="w-5 h-5" />
          Save Draft
        </Button>
        <Button onClick={onSubmit} size="lg" className="gap-2 bg-gradient-romantic hover:shadow-glow transition-all duration-300">
          Continue to Templates
        </Button>
      </div>
    </motion.div>
  );
};

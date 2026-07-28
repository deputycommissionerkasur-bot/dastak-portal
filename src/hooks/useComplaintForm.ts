import { useState } from "react";
import type { ComplaintFormData } from "../types/complaint";

const initialData: ComplaintFormData = {
  fullName: "",
  mobile: "",
  cnic: "",
  email: "",

  tehsil: "",
  area: "",
  address: "",
  landmark: "",

  department: "",
  category: "",
  priority: "Medium",
  subject: "",
  description: "",

  images: [],
  video: null,
  document: null,

  latitude: null,
  longitude: null,

  agree: false,
};

export default function useComplaintForm() {
  const [formData, setFormData] = useState<ComplaintFormData>(initialData);

  const [loading, setLoading] = useState(false);

  const updateField = <K extends keyof ComplaintFormData>(
    field: K,
    value: ComplaintFormData[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData(initialData);
  };

  return {
    formData,
    loading,
    setLoading,
    updateField,
    resetForm,
  };
}
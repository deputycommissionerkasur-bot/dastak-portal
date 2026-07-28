export interface ComplaintFormData {
  fullName: string;
  mobile: string;
  cnic: string;
  email: string;

  tehsil: string;
  area: string;
  address: string;
  landmark: string;

  department: string;
  category: string;
  priority: string;
  subject: string;
  description: string;

  images: File[];
  video: File | null;
  document: File | null;

  latitude: number | null;
  longitude: number | null;

  agree: boolean;
}
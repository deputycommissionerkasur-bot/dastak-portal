import {
  createContext,
  useContext,
  useState,
} from "react";

import type {
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

export interface ComplaintData {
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

  title: string;
  description: string;

  images: File[];
  video: File | null;
  pdf: File | null;
}

interface ComplaintContextType {
  complaint: ComplaintData;
  setComplaint: Dispatch<SetStateAction<ComplaintData>>;
}

const ComplaintContext = createContext<
  ComplaintContextType | undefined
>(undefined);

export function ComplaintProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [complaint, setComplaint] =
    useState<ComplaintData>({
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

      title: "",
      description: "",

      images: [],
      video: null,
      pdf: null,
    });

  return (
    <ComplaintContext.Provider
      value={{
        complaint,
        setComplaint,
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaint() {
  const context = useContext(ComplaintContext);

  if (!context) {
    throw new Error(
      "useComplaint must be used inside ComplaintProvider"
    );
  }

  return context;
}
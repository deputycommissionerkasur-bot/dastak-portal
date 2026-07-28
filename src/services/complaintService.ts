import { supabase } from "../lib/supabase";

export async function submitComplaint(data: any) {
  const { error } = await supabase
    .from("complaints")
    .insert([
      {
        complaint_number: `DSK-${Date.now()}`,
        title: data.subject,
        description: data.description,

        full_name: data.fullName,
        mobile: data.mobile,
        cnic: data.cnic,
        email: data.email,

        tehsil: data.tehsil,
        area: data.area,
        address: data.address,

        department: data.department,
        category: data.category,

        priority: data.priority || "Medium",

        status: "Pending",
      },
    ]);

  if (error) {
    throw error;
  }

  return true;
}
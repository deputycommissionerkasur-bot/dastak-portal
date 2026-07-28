import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Eye, RefreshCw, UserPlus } from "lucide-react";


export default function Complaints() {

  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    console.log("COMPLAINT PAGE OPENED");

    fetchComplaints();

  }, []);



  const fetchComplaints = async () => {

    console.log("FETCHING COMPLAINTS...");


    const { data, error } = await supabase
      .from("complaints")
      .select("*");


    if (error) {

      console.log("SUPABASE ERROR:", error);

    } else {

      console.log("COMPLAINT DATA:", data);

      setComplaints(data || []);

    }


    setLoading(false);

  };



  if (loading) {

    return (

      <div className="p-8 text-lg">

        Loading complaints...

      </div>

    );

  }



  return (

    <div className="p-8">


      <h1 className="mb-2 text-3xl font-bold text-green-700">

        Complaints Management

      </h1>


      <p className="mb-8 text-gray-600">

        Manage citizen complaints from Supabase.

      </p>



      <div className="overflow-hidden rounded-xl bg-white shadow">


        <table className="w-full">


          <thead className="bg-green-700 text-white">

            <tr>

              <th className="p-4 text-left">
                Complaint No
              </th>

              <th className="p-4 text-left">
                Citizen
              </th>

              <th className="p-4 text-left">
                Department
              </th>

              <th className="p-4 text-left">
                Tehsil
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>

          </thead>



          <tbody>


            {complaints.length === 0 ? (

              <tr>

                <td
                  colSpan={6}
                  className="p-6 text-center text-gray-500"
                >

                  No complaints found.

                </td>

              </tr>


            ) : (


              complaints.map((complaint) => (

                <tr
                  key={complaint.id}
                  className="border-b"
                >


                  <td className="p-4">
                    {complaint.complaint_number}
                  </td>


                  <td className="p-4">

                    <p className="font-semibold">
                      {complaint.full_name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {complaint.mobile}
                    </p>

                  </td>


                  <td className="p-4">
                    {complaint.department}
                  </td>


                  <td className="p-4">
                    {complaint.tehsil}
                  </td>


                  <td className="p-4">
                    {complaint.status}
                  </td>


                  <td className="p-4">

                    <div className="flex justify-center gap-2">


                      <button className="rounded bg-blue-600 p-2 text-white">
                        <Eye size={18}/>
                      </button>


                      <button className="rounded bg-green-600 p-2 text-white">
                        <UserPlus size={18}/>
                      </button>


                      <button
                        onClick={fetchComplaints}
                        className="rounded bg-gray-600 p-2 text-white"
                      >
                        <RefreshCw size={18}/>
                      </button>


                    </div>

                  </td>


                </tr>

              ))

            )}


          </tbody>


        </table>


      </div>


    </div>

  );

}
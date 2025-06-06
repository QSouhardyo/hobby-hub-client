import { use, useEffect, useState } from "react";
import GroupRow from "../components/GroupRow";
import { AuthContext } from "../providers/AuthProvider";
import Swal from "sweetalert2";

const MyGroups = () => {
    const [myGroups, setMyGroups] = useState([]);
    const { user } = use(AuthContext);

    useEffect(() => {
        fetch(`https://hobby-hub-server-one-eta.vercel.app/my-group/${user?.email}`)
            .then((res) => res.json())
            .then((data) => setMyGroups(data));
    }, [user?.email]);

    const handleDelete = (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {

            if (result.isConfirmed) {


                fetch(`https://hobby-hub-server-one-eta.vercel.app/group/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Group Deleted Successfully",
                                icon: "success"
                            });


                            const filteredArray = myGroups.filter((group) => group._id !== id);
                            setMyGroups(filteredArray);
                        }
                    })


            }
        });

    };




    return (
        <section className="container px-4 mx-auto py-10">
            <div className="flex items-center gap-x-3">
                <h2 className="text-2xl dark:text-white mx-auto font-bold text-gray-800 ">My Groups</h2>
            </div>

            <div className="mt-6 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-3.5 px-4 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                <div className="flex items-center gap-x-3">
                                    <span>Group Name</span>
                                </div>
                            </th>
                            <th className="px-4 py-3.5 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                Hobby Category
                            </th>
                            <th className="px-4 py-3.5 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                Description
                            </th>
                            <th className="px-4 py-3.5 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                Meeting Location
                            </th>
                            <th className="px-4 py-3.5 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                Max Members
                            </th>
                            <th className="px-4 py-3.5 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                Start Date
                            </th>
                            <th className="px-4 py-3.5 text-base text-left font-semibold text-gray-700 whitespace-nowrap">
                                Edit
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {myGroups?.map((group) => (
                            <GroupRow key={group._id} handleDelete={handleDelete} group={group} />
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default MyGroups;

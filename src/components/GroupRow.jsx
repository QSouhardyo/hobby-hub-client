import React from 'react';
import { Link } from "react-router";


const GroupRow = ({ group, handleDelete }) => {
    const {
        group_name,
        category,
        additional_notes,
        group_location,
        group_members,
        expired_date,
        _id,
    } = group;



    return (
        <tr>
            <td className="px-4 py-4 text-sm text-gray-600  whitespace-nowrap">
                {group_name}
            </td>

            <td className="px-4 py-4 text-sm text-gray-600  whitespace-nowrap">
                {category}
            </td>

            <td className="px-4 py-4 text-sm text-gray-600  whitespace-nowrap">
                <div>
                    <p className="text-gray-600">{additional_notes?.slice(0, 10)}</p>
                </div>
            </td>

            <td className="px-4 py-4 text-sm text-gray-600  whitespace-nowrap">
                {group_location}
            </td>

            <td className="px-4 py-4 text-sm text-gray-600  whitespace-nowrap">
                {group_members}
            </td>

            <td className="px-4 py-4 text-sm whitespace-nowrap">
                <div className="flex items-center gap-x-2">
                    <p
                        className="px-3 py-1 rounded-full text-blue-500 bg-blue-100/60
            text-xs"
                    >
                        {new Date(expired_date).toLocaleDateString()}
                    </p>
                </div>
            </td>


            <td className="px-4 py-4 text-sm whitespace-nowrap">
                <div className="flex items-center gap-x-6">


                    <Link to={`/update-group/${_id}`} className="flex items-center">
                        <button className="text-white font-bold transition-colors duration-200 btn btn-primary   focus:outline-none hover:cursor-pointer">
                            Update
                        </button>
                    </Link>
                    <button
                        onClick={() => handleDelete(_id)}
                        className="text-white font-bold btn bg-red-600 transition-colors duration-200    focus:outline-none hover:cursor-pointer"
                    >
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    );
};
export default GroupRow;

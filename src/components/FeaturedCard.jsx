import { Link } from "react-router";

const FeaturedCard = ({ group }) => {
    const {
        _id,
        group_members,
        expired_date,
        additional_notes,
        user_name,
        user_image,
        category,
        group_image,
    } = group;

    return (
        <div className="group flex flex-col h-full bg-white border border-gray-200 shadow-lg rounded-xl ">
            <div className=" flex flex-col justify-center items-center  rounded-t-xl">
                <img
                    className="h-52 w-full object-cover rounded-t-xl"
                    src={group_image}
                    alt="group image"
                />
            </div>
            <div className="p-4 md:p-6">
                <div className="mb-4 flex gap-4">
                    <p className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-semibold bg-gray-100 text-gray-800">
                        Max Members: {group_members}
                    </p>
                    <p className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-semibold bg-gray-100 text-gray-800">
                        By: {new Date(expired_date).toLocaleDateString()}
                    </p>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Caprese Salad</h3>
                <p className="mt-3 font-semibold text-gray-600">
                    Hobby Category: {category}
                </p>
                <div>
                    <h4 className="mt-3 text-lg font-semibold text-gray-700">
                        Additional Notes:
                    </h4>
                    <p className="mt-3 text-gray-500">{additional_notes}</p>
                </div>

                <div className="mt-4 flex items-center">
                    <div className="flex-shrink-0">
                        <img
                            className="size-[46px] rounded-full"
                            src={user_image}
                            alt="Image Description"
                        />
                    </div>
                    <div className="ms-2.5 sm:ms-4">
                        <h4 className="font-semibold text-gray-800">{user_name}</h4>
                    </div>
                </div>
            </div>
            <div className="mt-auto flex border-t border-gray-200 divide-x divide-gray-200 ">
                <Link
                    to={`/group/${_id}`}
                    className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-b-xl bg-white text-gray-800 shadow-sm hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none "
                >
                    <button className="btn btn-primary text-white font-bold">See More</button>
                </Link>
            </div>
        </div>
    );
};

export default FeaturedCard;

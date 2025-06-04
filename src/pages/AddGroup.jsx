import React, { use } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../providers/AuthProvider";

const AddGroup = () => {
    const { user } = use(AuthContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        const groupData = Object.fromEntries(form);

        fetch("http://localhost:3000/add-group", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(groupData),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.insertedId) {
                    toast.success("Added group successfully");
                }
            });
    };

    return (
        <div>
            {/* Form */}
            <div className="max-w-4xl px-4 py-10 sm:px-6 lg:px-8 mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-7">
                    <div className="mb-8">
                        <h2 className="text-2xl text-center font-bold text-gray-800">
                            Add Group
                        </h2>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="grid sm:grid-cols-12 gap-2 sm:gap-6">
                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-group-name"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    Group Name:
                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <div className="sm:flex">
                                    <input
                                        id="af-group-name"
                                        type="text"
                                        name="group_name"
                                        className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px first:rounded-t-lg last:rounded-b-lg sm:first:rounded-s-lg sm:mt-0 sm:first:ms-0 sm:first:rounded-se-none sm:last:rounded-es-none sm:last:rounded-e-lg text-sm relative focus:z-10 focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="Enter Your group Name Here"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="sm:col-span-3">
                                <div className="inline-block">
                                    <label
                                        htmlFor="af-group-location"
                                        className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                    >
                                        Hobby Category:
                                    </label>
                                </div>
                            </div>

                            <div className="sm:col-span-9">
                                <select
                                    defaultValue={"Dhaka"}
                                    name="location"
                                    className="py-2 px-3 pe-9 block w-full border-gray-200 shadow-sm text-sm rounded-lg focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <option value="Drawing">Drawing & Painting</option>
                                    <option value="Photography">Photography</option>
                                    <option value="Video_Gaming">Video Gaming</option>
                                    <option value="Fishing">Fishing</option>
                                    <option value="Running">Running</option>
                                    <option value="Cooking">Cooking</option>
                                    <option value="Reading">Reading</option>
                                    <option value="Writing">Writing</option>
                                </select>
                            </div>

                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-group-notes"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    Description:

                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <textarea
                                    id="af-group-notes"
                                    name="additional_notes"
                                    className="py-2 px-3 block w-full border-gray-200 rounded-lg text-sm focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                    rows="4"
                                    placeholder="Type your message..."
                                    required
                                ></textarea>
                            </div>

                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-group-name"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    Meeting Location:
                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <div className="sm:flex">
                                    <input
                                        id="af-group-name"
                                        type="text"
                                        name="group_name"
                                        className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px first:rounded-t-lg last:rounded-b-lg sm:first:rounded-s-lg sm:mt-0 sm:first:ms-0 sm:first:rounded-se-none sm:last:rounded-es-none sm:last:rounded-e-lg text-sm relative focus:z-10 focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="Enter Your group Name Here"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-group-quantity"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    Max Members:

                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <input
                                    id="af-group-quantity"
                                    type="number"
                                    name="group_quantity"
                                    className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm rounded-lg text-sm focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="Enter group Quantity"
                                    required
                                />
                            </div>

                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-group-expired-date"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    Start Date:
                                </label>
                            </div>

                            <div className="sm:col-span-9 ">
                                <div className="sm:flex ">
                                    <input
                                        type="date"
                                        name="expired_date"
                                        className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm rounded-lg text-sm focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-group-image"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    Image URL:
                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <input
                                    id="af-group-image"
                                    type="url"
                                    name="group_image"
                                    className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm text-sm rounded-lg focus:border-[#ED4C67] focus:ring-[#ED4C67] disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="Enter URL of the image"
                                    required
                                />
                            </div>











                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-user-name"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    User Name
                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <input
                                    readOnly
                                    id="af-user-name"
                                    defaultValue={user?.displayName}
                                    type="text"
                                    name="user_name"
                                    className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm rounded-lg text-sm focus:border-[#ED4C67] focus:ring-[#ED4C67] read-only:opacity-50 read-only:cursor-not-allowed"
                                    placeholder="Enter Your Name"
                                />
                            </div>

                            <div className="sm:col-span-3">
                                <label
                                    htmlFor="af-user-email"
                                    className="inline-block text-base font-semibold text-gray-600 mt-2.5"
                                >
                                    User Email
                                </label>
                            </div>

                            <div className="sm:col-span-9">
                                <input
                                    readOnly
                                    id="af-user-email"
                                    type="email"
                                    name="user_email"
                                    defaultValue={user?.email}
                                    className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm rounded-lg text-sm focus:border-[#ED4C67] focus:ring-[#ED4C67] read-only:opacity-50 read-only:cursor-not-allowed"
                                    placeholder="Enter Your Email Address"
                                />
                            </div>
                        </div>

                        <div className="mt-5 flex justify-end gap-x-2">
                            <button
                                type="reset"
                                className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-[#ED4C67] text-white hover:bg-[#B53471] disabled:cursor-not-allowed"
                            >
                                Create
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddGroup;
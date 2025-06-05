import React from 'react';

const PopularCategories = () => {
    const categories = [
        "Drawing & Painting",
        "Photography",
        "Cooking",
        "Reading",
        "Running",
        "Video Gaming",
        "Writing",
        "Fishing",
    ];

    return (
        <div className="bg-gray-100 py-16 px-4 mb-20">
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Popular Categories</h2>
                <p className="text-gray-600 mb-10">
                    Explore groups by your favorite hobbies and discover new interests along the way.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    {categories.map((category, index) => (
                        <span
                            key={index}
                            className="bg-white px-5 py-2 rounded-full shadow text-sm font-medium"
                        >
                            {category}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PopularCategories;

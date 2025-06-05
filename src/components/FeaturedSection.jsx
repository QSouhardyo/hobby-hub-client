// import React from "react";
// import { Link } from "react-router";
// import FeaturedCard from "./FeaturedCard";

// const FeaturedSection = ({ allGroups }) => {

//     return (
//         <div id="groups" className="md:my-16 my-10">
//             <div className="text-center space-y-3">
//                 <h2 className="font-bold text-3xl">Featured groups</h2>
//                 <p className="opacity-80">
//                     Explore our curated culinary delights, from appetizers to desserts,
//                     for an unforgettable dining journey.
//                 </p>
//             </div>
//             {/* Card */}
//             <div className="mt-10 grid lg:grid-cols-3 gap-8">
//                 {allGroups?.slice(0, 6)?.map((group) => (
//                     <FeaturedCard key={group.id} group={group} />
//                 ))}
//             </div>
//             {/* Show All btn */}
//             <div className="flex justify-center mt-16">
//                 <button className="bg-blue-700 px-7 py-3 text-lg hover:cursor-pointer rounded-lg text-white outline-none btn-lg hover:scale-105 transition-transform">
//                     <Link to={`/all-groups`}>Show All</Link>
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default FeaturedSection;

import React from "react";
import { Link } from "react-router";
import FeaturedCard from "./FeaturedCard";

const FeaturedSection = ({ allGroups }) => {
    return (
        <div id="groups" className="md:my-16 my-10">
            <div className="text-center space-y-3">
                <h2 className="font-bold text-3xl">Featured Groups</h2>
                <p className="opacity-80">
                    Dive into exciting hobby communities — explore clubs for painting, running, reading, and more near you!
                </p>
            </div>
            {/* Card */}
            <div className="mt-10 grid lg:grid-cols-3 gap-8">
                {allGroups?.slice(0, 6)?.map((group) => (
                    <FeaturedCard key={group.id} group={group} />
                ))}
            </div>
            {/* Show All btn */}
            <div className="flex justify-center mt-16">
                <button className="bg-blue-700 px-7 py-3 text-lg hover:cursor-pointer rounded-lg text-white outline-none btn-lg hover:scale-105 transition-transform">
                    <Link to={`/all-groups`}>Show All</Link>
                </button>
            </div>
        </div>
    );
};

export default FeaturedSection;

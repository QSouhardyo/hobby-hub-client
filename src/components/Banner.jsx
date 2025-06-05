// const Banner = () => {
//     return (
//         <div
//             className="hero h-[70vh] relative mt-6 rounded-2xl"
//             style={{
//                 backgroundImage:
//                     "url(https://img.freepik.com/free-photo/fresh-gourmet-meal-beef-taco-salad-plate-generated-by-ai_188544-13382.jpg?t=st=1715317386~exp=1715320986~hmac=74193dce2ca831837b2b22ba04725d032be8a9136f94036eb0d4705d2065f0a2&w=1380)",
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//             }}
//         >
//             <div className="hero-overlay bg-opacity-60 rounded-2xl"></div>
//             <div className="hero-content text-neutral-content text-center">
//                 <div className="max-w-2xl space-y-8">
//                     <h1 className="text-6xl font-bold tracking-tight animate-fade-in">
//                         Welcome to Our Platform
//                     </h1>
//                     <p className="text-lg leading-relaxed">
//                         Discover a world of possibilities with our innovative solutions.
//                         We're here to help you achieve your goals and transform your ideas
//                         into reality.
//                     </p>
//                     <div className="flex gap-4 justify-center">
//                         <button className="px-7 py-3 text-lg hover:cursor-pointer rounded-lg bg-[#ED4C67] hover:bg-[#ED4C67] text-white outline-none btn-lg hover:scale-105 transition-transform">
//                             Get Started
//                         </button>
//                         <button className="px-7 py-3 text-lg hover:cursor-pointer rounded-lg border-white hover:bg-white hover:scale-105 hover:text-black border-2 outline-white transition-all">
//                             Learn More
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default Banner;

import React from 'react';

const Banner = () => {
    return (
        <div className="carousel w-full mt-6 rounded-2xl h-[70vh]">
            {/* Slide 1 - Drawing & Painting */}
            <div id="slide1" className="carousel-item relative w-full">
                <img
                    src="https://img.freepik.com/free-photo/group-people-drawing-painting-together_23-2149230401.jpg"
                    className="w-full object-cover rounded-2xl"
                    alt="Drawing & Painting"
                />
                <div className="absolute flex items-center h-full left-0 right-0 bg-black bg-opacity-50 rounded-2xl text-white justify-center text-center px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Express Your Creativity</h2>
                        <p className="text-lg">Join our Drawing & Painting circles and bring your imagination to life on canvas.</p>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>

            {/* Slide 2 - Cooking */}
            <div id="slide2" className="carousel-item relative w-full">
                <img
                    src="https://img.freepik.com/free-photo/chef-cooking-kitchen-restaurant_1303-23385.jpg"
                    className="w-full object-cover rounded-2xl"
                    alt="Cooking"
                />
                <div className="absolute flex items-center h-full left-0 right-0 bg-black bg-opacity-50 rounded-2xl text-white justify-center text-center px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Cook, Share & Enjoy</h2>
                        <p className="text-lg">Discover new recipes and share your culinary skills with local cooking enthusiasts.</p>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>

            {/* Slide 3 - Reading */}
            <div id="slide3" className="carousel-item relative w-full">
                <img
                    src="https://img.freepik.com/free-photo/group-people-book-club_23-2149300306.jpg"
                    className="w-full object-cover rounded-2xl"
                    alt="Reading"
                />
                <div className="absolute flex items-center h-full left-0 right-0 bg-black bg-opacity-50 rounded-2xl text-white justify-center text-center px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Read Together, Grow Together</h2>
                        <p className="text-lg">Join vibrant book clubs and share your love for stories, literature, and learning.</p>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;



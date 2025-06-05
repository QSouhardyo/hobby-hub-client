import { useLoaderData } from "react-router";
import Banner from "../components/Banner";
import FeaturedSection from "../components/FeaturedSection";
import PopularCategories from "../components/PopularCategories";

const Home = () => {
    const allgroups = useLoaderData();

    return (
        <>
            <Banner />
            <FeaturedSection allgroups={allgroups} />
            <div className="my-16 px-4 text-center max-w-4xl mx-auto space-y-6">
                <h2 className="text-3xl font-bold">Why Join HobbyHub?</h2>
                <p className="text-gray-600">
                    HobbyHub helps you connect with passionate people who share your interests.
                    Whether you want to learn something new or just have fun, there’s a group for you!
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                    <div className="bg-white shadow-md p-6 rounded-xl">
                        <h4 className="text-xl font-semibold">Make Friends</h4>
                        <p className="text-sm text-gray-600 mt-2">Meet new people in your area who love the same hobbies you do.</p>
                    </div>
                    <div className="bg-white shadow-md p-6 rounded-xl">
                        <h4 className="text-xl font-semibold">Learn & Grow</h4>
                        <p className="text-sm text-gray-600 mt-2">Join groups that help you improve your skills and explore new hobbies.</p>
                    </div>
                    <div className="bg-white shadow-md p-6 rounded-xl">
                        <h4 className="text-xl font-semibold">Share Your Passion</h4>
                        <p className="text-sm text-gray-600 mt-2">Start your own group and build a community around what you love.</p>
                    </div>
                </div>
            </div>

            <PopularCategories />
        </>
    );
};
export default Home;

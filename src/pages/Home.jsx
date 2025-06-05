import { useLoaderData } from "react-router";
import Banner from "../components/Banner";
import FeaturedSection from "../components/FeaturedSection";
import PopularCategories from "../components/PopularCategories";
import WhyJoin from "../components/WhyJoin";

const Home = () => {
    const allGroups = useLoaderData();



    return (
        <>
            <Banner />
            <FeaturedSection key={allGroups._id} allGroups={allGroups} />
            <WhyJoin></WhyJoin>
            <PopularCategories />
        </>
    );
};
export default Home;

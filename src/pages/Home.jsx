import { useLoaderData } from "react-router";
import Banner from "../components/Banner";
import FeaturedSection from "../components/FeaturedSection";

const Home = () => {
    const allgroups = useLoaderData();

    return (
        <>
            <Banner />
            <FeaturedSection allgroups={allgroups} />
        </>
    );
};
export default Home;

import { Link, NavLink } from "react-router";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";
import useTheme from "../hooks/useTheme";

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const { theme, toggleTheme } = useTheme();

    const handleSignOut = async () => {
        try {
            await logOut();
            toast.success("Signed Out Successfully");
        } catch (error) {
            console.error(error);
            toast.error(error.message);
        }
    };

    return (
        <div className="z-[200] mt-4">
            <Link to={"/"} className="flex md:hidden btn btn-ghost text-3xl font-bold">
                <img className="w-10 h-10 rounded-full" src="https://i.ibb.co/B5LB66MJ/White-Black-Elegant-Concept-Football-Club-Logo.png" alt="logo" />
                Hobby<span className="text-blue-700">Hub</span>
            </Link>

            <div className="navbar bg-base-100">
                <div className="navbar-start">

                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost 2xl:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul tabIndex={0} className="space-y-2 dropdown-content z-[10] p-3 shadow bg-base-100 rounded-box w-52">
                            {["/", "/all-groups", "/add-group", "/my-groups"].map((path, idx) => (
                                <li key={idx}>
                                    <NavLink
                                        to={path}
                                        className={({ isActive }) =>
                                            isActive
                                                ? "bg-blue-700 text-white px-3 py-2 rounded-lg w-full inline-block"
                                                : "hover:bg-blue-700 hover:text-white px-3 py-2 rounded-lg w-full inline-block"
                                        }
                                    >
                                        {path === "/" ? "Home" : path.replace("/", "").replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Link to={"/"} className="hidden md:flex btn btn-ghost text-3xl font-bold">
                        <img className="w-10 h-10 rounded-full" src="https://i.ibb.co/B5LB66MJ/White-Black-Elegant-Concept-Football-Club-Logo.png" alt="logo" />
                        Hobby<span className="text-blue-700">Hub</span>
                    </Link>
                </div>

                <div className="navbar-center mx-auto hidden lg:flex">
                    <ul className="flex px-1 gap-2">
                        {["/", "/all-groups", "/add-group", "/my-groups"].map((path, idx) => (
                            <li key={idx}>
                                <NavLink
                                    to={path}
                                    className={({ isActive }) =>
                                        isActive
                                            ? "bg-blue-700 text-white px-3 py-2 rounded-lg"
                                            : "hover:bg-blue-700 hover:text-white px-3 py-2 rounded-lg"
                                    }
                                >
                                    {path === "/" ? "Home" : path.replace("/", "").replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="navbar-end gap-4">

                    <input
                        type="checkbox"
                        value="dark"
                        className="toggle theme-controller text-yellow-300 dark:text-white"
                        checked={theme === "dark"}
                        onChange={(e) => toggleTheme(e.target.checked)}
                    />

                    {user ? (
                        <div className="flex items-center gap-2">
                            <div className="tooltip tooltip-bottom" data-tip={user.displayName}>
                                <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full" />
                            </div>
                            <button onClick={handleSignOut} className="btn bg-blue-700 text-white">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div>
                            <Link to={"/login"} className="btn bg-blue-700 text-white">Login</Link>
                            <Link to={"/register"} className="btn bg-blue-700 text-white ml-2">Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;

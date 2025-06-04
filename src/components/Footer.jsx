import React from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link, NavLink } from "react-router";


const Footer = () => {
    return (
        <div className=''>
            <footer className="footer  footer-horizontal footer-center bg-black text-white rounded p-5 py-5">
                <div>
                    <img src="https://i.ibb.co/B5LB66MJ/White-Black-Elegant-Concept-Football-Club-Logo.png" alt="" className='w-24 h-24 rounded-full' />
                </div>
                <nav >

                    <ul className="grid grid-flow-col gap-4">
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/all-groups">All Group</NavLink></li>
                        <li><NavLink to="/add-group">Add Group</NavLink></li>
                        <li><NavLink to="/my-groups">My Group</NavLink></li>
                    </ul>

                </nav>
                <nav>
                    <div className="w-[300px] md:w-[700px]  border-t-2 border-dotted border-gray-500  py-5 flex justify-center">
                        <div className="grid grid-flow-col gap-8">
                            <a target='_blank' href='https://www.facebook.com/qa.souhardyo'>
                                <FaFacebook size={25} />
                            </a>
                            <a target='_blank' href='https://www.linkedin.com/in/quazi-aumio-souhardyo-743aa9241/'>
                                <FaLinkedin size={25} />
                            </a>
                            <a target='_blank' href='https://github.com/QSouhardyo'>
                                <FaGithub size={25} />
                            </a>
                        </div>
                    </div>
                </nav>

            </footer>
        </div>
    );
};

export default Footer;

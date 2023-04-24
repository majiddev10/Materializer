import { Button } from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";
import Menu from "./Menu";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import "../Styles/header.css";

function Header(props) {
    const { currentUser } = useSelector((state) => state.user);
    return (
        <div className="page-header">
            <Link className="header-content" to="/">
                <img src={Logo} alt="logo" className="w-12" />
                <h1 className="uppercase text-3xl font-bold">Materializer</h1>
            </Link>
            <div className="header-menu">
                <Button className={props?.activePage === "home" ? "active" : ""} variant="elevated">
                    <Link to="/">Home</Link>
                </Button>
                {currentUser?.token ? (
                    <>
                        <Button
                            className={props?.activePage === "projects" ? "active" : ""}
                            variant="elevated">
                            <Link to="/projects">Projects</Link>
                        </Button>
                        <Button
                            className={props?.activePage === "media" ? "active" : ""}
                            variant="elevated">
                            <Link to="/media">Media Library</Link>
                        </Button>
                        <Button
                            className={props?.activePage === "backend" ? "active" : ""}
                            variant="elevated">
                            <Link to="/backend">Backend Designer</Link>
                        </Button>
                        <Button variant="elevated">
                            <Link to="/#">Frontend Designer</Link>
                        </Button>
                    </>
                ) : null}
                <Button
                    className={props?.activePage === "user-guide" ? "active" : ""}
                    variant="elevated">
                    <Link to="/user-guide">User Guide</Link>
                </Button>
            </div>
            {currentUser?.token ? (
                <>
                    <div>
                        <div className="header-content">
                            <Menu />
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="header-content">
                        <Link to="/login">
                            <Button variant="contained" className="login">
                                Login
                            </Button>
                        </Link>
                        <Link to="/register">
                            <Button variant="contained" className="register ">
                                SignUp
                            </Button>
                        </Link>
                    </div>
                </>
            )}
        </div>
    );
}

export default Header;

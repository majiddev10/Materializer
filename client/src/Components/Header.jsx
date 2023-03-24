import { Button } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Manu from "./Manu";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import '../css/header.css';

function Header() {
    const { currentUser } = useSelector((state) => state.user);
    return (
        <div className="page-header">
            <Link className="header-content" to='/'>
                <img src={Logo} alt="logo" className="w-12" />
                <h1 className="uppercase text-3xl font-bold">Materializer</h1>
            </Link>
            <div className="manue">
                <Button variant="elevated">Collections</Button>
                <Button variant="elevated">Arts</Button>
                <Button variant="elevated">Space</Button>
                <Button variant="elevated">Game</Button>
                <Button variant="elevated">Utility</Button>
                <Button variant="elevated">Cards</Button>
            </div>
            {currentUser?.token ? (
                <>
                    <div>
                        <div className="header-content">
                            <Manu />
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

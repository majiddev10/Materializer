import { Button } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/reducers/userRedux";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Header() {
    const { currentUser } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    function handleLogout() {
        dispatch(logout());
    }
    return (
        <div className="flex items-center my-4 mx-4">
            <img src={Logo} alt="logo" className="w-12" />
            <h1 className="uppercase text-3xl font-bold">aterializer</h1>

            {currentUser?.token ? (
                <>
                    <div className="profile">
                        Hi{" "}
                        <Link className="text-blue-500" to="/profile">
                            {currentUser?.username}
                        </Link>
                    </div>

                    <Button variant="contained" className="logout" onClick={handleLogout}>
                        Logout
                    </Button>
                </>
            ) : (
                <>
                    <Link to="/login">
                        <Button variant="contained" className="login">
                            Login
                        </Button>
                    </Link>
                    <Link to="/register">
                        <Button variant="contained" className="register">
                            SignUp
                        </Button>
                    </Link>
                </>
            )}
        </div>
    );
}

export default Header;

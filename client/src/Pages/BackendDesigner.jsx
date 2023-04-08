import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import StorageIcon from "@mui/icons-material/Storage";
import LinkIcon from "@mui/icons-material/Link";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import "../Styles/backendDesigner.css";
import DB from "./BackendDesigner/DB";
import Collection from "./BackendDesigner/Collection";
import Apis from "./BackendDesigner/Apis";
import FooterBar from "../Components/FooterBar";
import { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";

function BackendDesigner(props) {
    const [activePage, setActivePage] = useState(props.page ?? "database");

    const pages = {
        database: <DB />,
        collections: <Collection />,
        apis: <Apis />,
    };

    useEffect(() => {
        const element = document.querySelectorAll(`.backend-menu .side-menu#${activePage}-page`);
        if (element.length) element[0].classList.add("active");

        return () => {
            const element = document.querySelectorAll(
                `.backend-menu .side-menu#${activePage}-page`
            );
            if (element.length) element[0].classList.remove("active");
        };
    }, [activePage]);

    useEffect(() => {
        setActivePage(props.page ?? "database");
    }, [props.page]);

    return (
        <>
            <Header activePage="backend"></Header>
            <Toaster position="top-center" reverseOrder={false}></Toaster>
            <div className="backend-menu">
                <div className="p-3">
                    <ul className="space-y-2">
                        <li>
                            <Link to={"/collection"}>
                                <div className="side-menu" id="database-page" title="database">
                                    <StorageIcon />
                                    <div className="icons-title">Database</div>
                                </div>
                            </Link>
                        </li>
                        <li>
                            <Link to={"/collection/collections"}>
                                <div
                                    className="side-menu"
                                    id="collections-page"
                                    title="collections">
                                    <LinkIcon />
                                    <div className="icons-title">Collections</div>
                                </div>
                            </Link>
                        </li>
                        <li>
                            <Link to={"/collection/apis"}>
                                <div className="side-menu" id="apis-page" title="apis">
                                    <ApiRoundedIcon />
                                    <div className="icons-title">APIs</div>
                                </div>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="backend-body body-fheader-fsidebar">
                <div>{pages[activePage]}</div>
            </div>
            <FooterBar />
        </>
    );
}

export default BackendDesigner;

import React, { useState } from "react";
import Header from "../Components/Header";
import StorageIcon from "@mui/icons-material/Storage";
import LinkIcon from "@mui/icons-material/Link";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import "../Styles/backendDesigner.css";
import DB from "./BackendDesigner/DB";
import Collection from "./BackendDesigner/Collection";
import Apis from "./BackendDesigner/Apis";
import FooterBar from "../Components/FooterBar";

function BackendDesigner() {
    const [activeMenu, setActiveMenu] = useState("database");

    const pages = {
        database: <DB />,
        collections: <Collection />,
        apis: <Apis />,
    };

    function handleActiveMenu(e) {
        setActiveMenu(e.currentTarget.id);
        const elements = document.querySelectorAll(".backend-menu .side-menu");

        elements.forEach((element) => {
            element.classList.remove("active");
        });

        e.currentTarget.classList.add("active");
    }

    return (
        <>
            <Header activePage="backend"></Header>
            <div className="backend-menu">
                    <div className="p-3">
                        <ul className="space-y-2">
                            <li>
                                <div
                                    className="side-menu active"
                                    id="database"
                                    title="database"
                                    onClick={(e) => handleActiveMenu(e)}>
                                    <StorageIcon />
                                    <div className="icons-title">Database</div>
                                </div>
                            </li>
                            <li>
                                <div
                                    className="side-menu"
                                    id="collections"
                                    title="collections"
                                    onClick={(e) => handleActiveMenu(e)}>
                                    <LinkIcon />
                                    <div className="icons-title">Collections</div>
                                </div>
                            </li>
                            <li>
                                <div
                                    className="side-menu"
                                    id="apis"
                                    title="apis"
                                    onClick={(e) => handleActiveMenu(e)}>
                                    <ApiRoundedIcon />
                                    <div className="icons-title">APIs</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            <div className="backend-body body-fheader-fsidebar">
                <div>{pages[activeMenu]}</div>
            </div>
            <FooterBar/>
        </>
    );
}

export default BackendDesigner;

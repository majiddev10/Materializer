import React, { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import FooterBar from "../Components/FooterBar";
import FolderZipIcon from '@mui/icons-material/FolderZip';
import BrowserUpdatedIcon from '@mui/icons-material/BrowserUpdated';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import ProjectConfigs from "../Components/ProjectConfigs";
import Export from "./Export";
import ProjectTab from "./ProjectTab";
import "../Styles/backendDesigner.css";

function Projects(props) {
    const [activePage, setActivePage] = useState(props.page ?? "projects");

    const pages = {
        projects: <ProjectTab/>,
        configs: <ProjectConfigs />,
        export: <Export />,
    };

    useEffect(() => {

        let newactivePage = activePage;
        const element = document.querySelectorAll(`.project-menu .side-menu#${newactivePage}-page`);
        if (element.length) element[0].classList.add("active");

        return () => {

            const element = document.querySelectorAll(
                `.project-menu .side-menu#${newactivePage}-page`
            );
            if (element.length) element[0].classList.remove("active");
        };
    }, [activePage]);

    useEffect(() => {
        setActivePage(props.page ?? "projects");
    }, [props.page]);

    return (
        <>
            <Header activePage="projects"></Header>
            <Toaster position="top-center" reverseOrder={false}></Toaster>
            <div className="project-menu">
                <div className="p-3">
                    <ul className="space-y-2">
                        <li>
                            <Link to={"/projects"}>
                                <div
                                    className="side-menu"
                                    id="projects-page"
                                    title="projects">
                                    <FolderZipIcon />
                                    <div className="icons-title">Projects</div>
                                </div>
                            </Link>
                        </li>
                        <li>
                            <Link to={"/project/configs"}>
                                <div
                                    className="side-menu"
                                    id="configs-page"
                                    title="configs">
                                    <ToggleOnIcon />
                                    <div className="icons-title">Configs</div>
                                </div>
                            </Link>
                        </li>
                        <li>
                            <Link to={"/project/export"}>
                                <div className="side-menu" id="export-page" title="export">
                                    <BrowserUpdatedIcon />
                                    <div className="icons-title">Export</div>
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

export default Projects;

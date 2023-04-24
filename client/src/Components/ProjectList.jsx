import React, { useEffect, useState } from "react";
import { useFetch } from "../Hooks/useFetch.hook";
import { userRequest } from "../middleware/requestMethods";
import { setProject, unSetProject } from "../redux/reducers/projectRedux";
import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Slide,
} from "@mui/material";
import { toast } from "react-hot-toast";
import { red } from "@mui/material/colors";
import { deleteProject } from "../redux/ProjectApiCalls";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import "../Styles/projectCollection.css";
import { useDispatch, useSelector } from "react-redux";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function ProjectList() {
    const [open, setOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [deleted, setDeleted] = useState("");
    const { project } = useSelector((state) => state.project);
    const [activeProject, setActiveProject] = useState(project);
    const dispatch = useDispatch();

    const { response, loading, error, fetchData } = useFetch(
        userRequest,
        `/project/get/all`,
        "get"
    );

    const handleClickOpen = (id, projectName) => {
        setSelectedIndex(id);
        setSelectedProject(projectName);
        setOpen(true);
    };

    const handleClose = () => {
        setSelectedIndex(null);
        setSelectedProject(null);
        setOpen(false);
    };

    const activateProject = (projectName) => {
        dispatch(setProject({project: projectName}));
        toast.success(`${projectName} activated.`);
    };

    const deactivateProject = (projectName) => {
        dispatch(unSetProject());
        toast.success(` ${projectName} is deactivated and Default demo project is activated.`);
    };

    useEffect(() => {
        setActiveProject(project);
    }, [project]);

    const handleDelete = (id) => {
        handleClose();
        let monogo_id = id;
        if (monogo_id) {
            let res = deleteProject(monogo_id);
            res.then(() => {
                setDeleted(monogo_id);
            });
        } else {
            toast.success("Error while getting Project ID.");
        }
    };

    useEffect(() => {
        if (deleted) {
            fetchData();
        }
        // eslint-disable-next-line
    }, [deleted]);

    if (loading)
        return (
            <h1 className="text-2xl font-bold flex min-h-screen justify-center items-center">
                <CircularProgress />
            </h1>
        );
    if (error)
        return (
            <h1 className="flex min-h-screen justify-center items-center text-xl text-red-500">
                {error}
            </h1>
        );
    return response.length ? (
        <>
            <div className="project-collection">
                <div className="collec-list">
                    <ul>
                        <li>
                            <div>
                                <span>No.</span>
                                <div>Project Name</div>
                                <div>No. of Collection</div>
                                <div>No. of Apis</div>
                            </div>
                            <div>
                                <span> Avtive/Deactivate</span>
                                <span>Delete</span>
                            </div>
                        </li>
                        {response.map((data, index) => (
                            <li key={data._id} className={activeProject === data.name ? "ative-project-list" : null}>
                                <div>
                                    <span>{index + 1}</span>
                                    <div>{data.name}</div>
                                    <div>{data.collections}</div>
                                    <div>{data.apis}</div>
                                </div>
                                <div>
                                    <button
                                        onClick={() => activeProject === data.name ? deactivateProject(data.name) : activateProject(data.name)}
                                        title="View Collection Detail"
                                        className={"text-sm text-gray-500 cursor-pointer" + activeProject === data.name ? "ative-project" : "not-active-project"}>
                                        {activeProject === data.name ? "Deactivate" : "Active"}
                                    </button>
                                    <span
                                        data-id={data._id}
                                        onClick={() => handleClickOpen(data._id, data.name)}
                                        className="bg-white rounded-full shadow-lg p-1 m-1">
                                        <DeleteOutlineOutlinedIcon sx={{ color: red["A700"] }} />
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <Dialog
                        open={open}
                        TransitionComponent={Transition}
                        keepMounted
                        onClose={handleClose}
                        aria-describedby="alert-dialog-slide-description">
                        <DialogTitle>Delete project named {selectedProject}</DialogTitle>
                        <DialogContent>
                            <DialogContentText id="alert-dialog-slide-description">
                                Are you sure to delete {selectedProject} project permanatily? Keep
                                in mind All collection and apis and media will be deleted related to
                                that project.
                            </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={() => handleDelete(selectedIndex)} color="error">
                                Delete
                            </Button>
                            <Button onClick={handleClose}>Cancle</Button>
                        </DialogActions>
                    </Dialog>
                </div>
            </div>
        </>
    ) : (
        <div className="h-[84vh]">
            <p className="ml-error h-[84vh] flex justify-center items-center">
                <i>You have no Project</i> {".·´¯`(>▂<)´¯`·."}
            </p>
        </div>
    );
}

export default ProjectList;

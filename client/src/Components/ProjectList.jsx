import React, { useEffect, useState } from "react";
import { useFetch } from "../Hooks/useFetch.hook";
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
import { deleteProject, exportProject } from "../redux/ProjectApiCalls";
import { useDispatch, useSelector } from "react-redux";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import "../Styles/projectCollection.css";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function ProjectList() {
    const [open, setOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [deleted, setDeleted] = useState("");
    const { project } = useSelector((state) => state.project);
    const { currentUser } = useSelector((state) => state.user);
    const [activeProject, setActiveProject] = useState(project);
    const dispatch = useDispatch();

    const { response, loading, error, fetchData } = useFetch(
        'user',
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

    const downloadProject = (projectName) => {
        if (projectName) {
          exportProject(projectName);
        }else{
            toast.error('Unable to find project name')
        }
      }

    useEffect(() => {
        if (deleted) {
            fetchData();
        }
        // eslint-disable-next-line
    }, [deleted]);

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line
      }, [currentUser]);

    if (loading)
        return (
            <h1 className="text-2xl font-bold flex min-h-[60vh] justify-center items-center">
                <CircularProgress />
            </h1>
        );
    if (error)
        return (
            <h1 className="flex min-h-[60vh] justify-center items-center text-xl text-red-500">
                {error}
            </h1>
        );
    return response.length ? (
        <>
        <div className="overflow-auto">
            <div className="collection-table collection-table-wraper">
                <table>
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Project Name</th>
                            <th>Actions</th>
                            <th>Export</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                    {response.map((data, index) => (
                            <tr key={data._id} className={activeProject === data.name ? "active-project-list" : "not-active-project-list"} >
                                <td>{index + 1}</td>
                                <td>{data.name}</td>
                                <td>
                                    <button
                                        onClick={() => activeProject === data.name ? deactivateProject(data.name) : activateProject(data.name)}
                                        title="View Collection Detail"
                                        className={activeProject === data.name ? "active-project" : "not-active-project"}>
                                        {activeProject === data.name ? "Deactivate" : "Active"}
                                    </button>
                                </td> 
                                <td>
                                    <span
                                        onClick={() => downloadProject(data.name)}
                                        className="bg-white rounded-full shadow-lg p-2 m-1 cursor-pointer"
                                        title="Download Project"
                                    >
                                        <DownloadForOfflineIcon sx={{ fontSize: 28 }}/>
                                    </span>
                                </td> 
                                <td>   
                                    <span
                                        data-id={data._id}
                                        onClick={() => handleClickOpen(data._id, data.name)}
                                        className="bg-white rounded-full shadow-lg p-2 m-1 cursor-pointer">
                                        <DeleteOutlineOutlinedIcon sx={{ color: red["A700"] }} />
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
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
                    <Button variant="contained" onClick={handleClose}
                    style={{
                        borderRadius: 0,
                        backgroundColor: "#1f2937"
                    }}
                    >
                        Cancle
                    </Button>
                </DialogActions>
            </Dialog>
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

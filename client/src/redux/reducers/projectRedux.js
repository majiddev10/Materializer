import { createSlice } from "@reduxjs/toolkit";

const projectSlice = createSlice({
    name: "project",
    initialState: {
        project: "default",
        database: "default",
    },
    reducers: {
        setProject: (state, action) => {
            state.project =  action.payload.project;
        },
        unSetProject: (state) => {
            state.project =  "default";
        },
        setDatabase: (state, action) => {
            state.project =  action.payload.database;
        },
        unSetDatabase: (state) => {
            state.project =  "default";
        },
        reset: (state) => {
            state.project =  "default";
            state.project =  "default";
        },
    },
});

export const { setProject, unSetProject, setDatabase, unSetDatabase, reset } = projectSlice.actions;
export default projectSlice.reducer;

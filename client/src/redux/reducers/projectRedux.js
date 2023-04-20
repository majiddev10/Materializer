import { createSlice } from "@reduxjs/toolkit";

const projectSlice = createSlice({
    name: "project",
    initialState: {
        project: "demo",
        database: "demo",
    },
    reducers: {
        setProject: (state, action) => {
            state.project =  action.payload.project;
        },
        unSetProject: (state) => {
            state.project =  "demo";
        },
        setDatabase: (state, action) => {
            state.project =  action.payload.database;
        },
        unSetDatabase: (state) => {
            state.project =  "demo";
        },
        reset: (state) => {
            state.project =  "demo";
            state.project =  "demo";
        },
    },
});

export const { setProject, unSetProject, setDatabase, unSetDatabase, reset } = projectSlice.actions;
export default projectSlice.reducer;

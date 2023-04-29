import React, { useEffect, useState } from 'react'
import { useFetch } from "../Hooks/useFetch.hook";
import { userRequest } from '../middleware/requestMethods';
import { Button, Checkbox, CircularProgress, FormControlLabel, MenuItem, TextField } from '@mui/material';
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { toast } from 'react-hot-toast';
import { methods, types } from '../helper/apiHelper';
import { update } from '../redux/ApisServerCalls';

function ApiUpdateForm(props) {

    const [apiId, setApiId] = useState(props.apiId)
    const [resData, setResData] = useState({});

    const { response, loading, error, fetchData } = useFetch(
        userRequest,
        `/backendApis/get/${apiId}`,
        "get"
    );

    useEffect(() => {
        setApiId(props.apiId)
    }, [props.apiId])

    useEffect(() => {
        setResData(Object.assign({}, response));
    }, [response])


    const handleChange = (e) => {
        if (e.target.name === "exportIncluded") {
            setResData(Object.assign({}, resData, { [e.target.name]: e.target.checked }))
        } else {
            setResData(Object.assign({}, resData, { [e.target.name]: e.target.value.replace(/\s+/g, '') }))
        }

    }

    const handleCopy = (e) => {
        navigator.clipboard.writeText(e.currentTarget.dataset.full_url);
        toast.success("copied: " + e.currentTarget.dataset.full_url);
    };

    const handleSubmit = (_id) => {
        let res = update(_id, resData);
        res.then((data) => {
            fetchData()
        })

    }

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
    return (
        <>
            {resData ?
                <form className='flex felx-row' key={resData._id} onSubmit={(e) => e.preventDefault()}>
                    {resData?.name ? <TextField
                        id="name"
                        name="name"
                        label="Name"
                        variant="standard"
                        value={resData?.name}
                        required
                        disabled
                    /> : null}
                    {resData?.apiBaseUrl ? <TextField
                        id="apiBaseUrl"
                        name="apiBaseUrl"
                        label="Base URL"
                        variant="standard"
                        value={resData?.apiBaseUrl}
                        required
                        disabled
                    /> : null}
                    {resData?.apiEndUrl ? <TextField
                        id="apiEndUrl"
                        name="apiEndUrl"
                        label="End URL"
                        variant="standard"
                        value={resData?.apiEndUrl}
                        required
                        onChange={(e) => handleChange(e)}
                    /> : null}
                    {resData?.apiMethod ? <TextField
                        id="apiMethod"
                        name="apiMethod"
                        label="Method"
                        variant="standard"
                        value={resData?.apiMethod}
                        required
                        select
                        onChange={(e) => handleChange(e)} //drop down ]
                    >
                        {methods.map((option) => (
                            <MenuItem key={option.label} value={option.value}>
                                {option.value}
                            </MenuItem>
                        ))}
                    </TextField> : null}
                    {resData?.type ? <TextField
                        id="type"
                        name="type"
                        label="Type"
                        variant="standard"
                        value={resData?.type}
                        required
                        select
                        onChange={(e) => handleChange(e)}
                    >
                        {types.map((option) => (
                            <MenuItem key={option.label} value={option.value}>
                                {option.value}
                            </MenuItem>
                        ))}

                    </TextField> : null}
                    <FormControlLabel
                        control={<Checkbox />}
                        checked={resData.exportIncluded}
                        label="Include in Export"
                        name="exportIncluded"
                        onChange={(e) => handleChange(e)}
                    />
                    <span
                        title='copy URL'
                        data-full_url={(resData.apiBaseUrl + resData.apiEndUrl).toString()}
                        onClick={handleCopy}
                        className="bg-white rounded-full p-2 drop-shadow-lg">
                        <ContentCopyIcon className="copy-icon" />
                    </span>
                    <Button type='submit' variant='contained' onClick={(e) => handleSubmit(resData._id)}>Update</Button>


                </form> : null
            }
        </>
    )
}

export default ApiUpdateForm

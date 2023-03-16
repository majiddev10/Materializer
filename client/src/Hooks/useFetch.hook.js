import { useEffect, useState } from "react";

export const useFetch = (requestAuthType, url, method, others = {}) => {
    const [response, setResponse] = useState(undefined);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchData = async (requestAuthType, config) => {
        try {
            const result = await requestAuthType.request(config);
            setResponse(result.data);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let config = Object.assign({}, others);
        config.url = url;
        config.method = method;
        fetchData(requestAuthType, config);
    },[]);

    return { response, error, loading };
};

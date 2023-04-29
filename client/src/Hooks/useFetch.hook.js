import { useEffect, useState } from "react";

export const useFetch = (requestAuthType, url, method, others = {}) => {
    const [response, setResponse] = useState(undefined);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            let config = {};
            if (others){
                let data = Object.assign({}, others);
                config.params = data;
            }
            config.url = url;
            config.method = method;
            const result = await requestAuthType.request(config);
            setResponse(result.data);
        } catch (error) {
            setError(error?.response?.data?.error ?? error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line
    }, [url]);

    return { response, error, loading, fetchData };
};

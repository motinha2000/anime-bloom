import axios from "axios";

const api = axios.create({
    baseURL: "https://api.jikan.moe/v4",
    timeout: 8000,
});

export const getExample = async () => {
    const {data } = await api.get("/endpoint");
    return data;
}

export const getTopAnimes = async () => {
    const {data } = await api.get("/top/anime");
    return data;
}


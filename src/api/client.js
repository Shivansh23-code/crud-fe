const BASE_URL = "http://localhost:8093";

export const api = async(endpoint, method="GET", data=null)=>{
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}${endpoint}`,
        {
            method,
            headers:{
                "Content-Type": "application/json",
                ...(token && token !== "undefined"  && { Authorization: `Bearer ${token}` })

            },
            body: data ? JSON.stringify(data):null
        }

    );
    if(!res.ok){
        const errorText = await res.text();
        throw new Error(errorText || "API Error");  
    }

    return res.json();
};
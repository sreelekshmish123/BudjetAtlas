import React from 'react';
import axios from 'axios';
import { useState } from 'react';


const Protected = ({token}) => {

    const [data, setData] = useState(null);

    const fetchData = async () => {
        try {
            const res = await axios.get('http://localhost:4000/protected/data', {
                headers: { Authorization: `Bearer ${token}`},
            });
            setData(res.data);
        } catch (err) {
            setData({ error: err.response?.data?.error || 'Error fetching data'});
        }
    };


  return (
    <div>
     <button onClick={fetchData}>Get protected data</button>
     <pre>{JSON.stringify(data, null, 2)}</pre> 
    </div>
  )
}

export default Protected

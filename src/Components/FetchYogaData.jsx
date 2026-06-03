import React from 'react';
import useFetch from './UseFetch.jsx';
import './FetchData.css';

const FetchYogaData = () => {
    // Using the SAME custom hook with a different API URL
    const [data] = useFetch('https://api.npoint.io/4459a9a10e43812e1152');
    console.log('Yoga data:', data); // Check console

    return (
        <>
            <h1 className='useFetch_heading'>Yoga Benefits</h1>
            <ul className='list_data_main'>
                {data && data.map((item, index) => (
                    <li key={index} className='list_data'>
                        <h3>{item.name}</h3>
                        <p><strong>Benefits:</strong> {item.benefits}</p>
                        <p><strong>Duration:</strong> {item.time_duration}</p>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default FetchYogaData;
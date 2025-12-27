import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import PropertyDetails from '../components/PropertyDetails';

const Dashboard = () => {
    const [properties, setProperties] = useState([]);
    const [selectedProperty, setSelectedProperty] = useState(null);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/properties');
                setProperties(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProperties();
    }, []);

    return (
        <div className="dashboard">
            <h1>Property Listings</h1>
            <div className="property-grid">
                {properties.map(property => (
                    <div key={property._id} onClick={() => setSelectedProperty(property)}>
                        <PropertyCard property={property} />
                    </div>
                ))}
            </div>
            {selectedProperty && (
                <PropertyDetails
                    property={selectedProperty}
                    onClose={() => setSelectedProperty(null)}
                />
            )}
        </div>
    );
};

export default Dashboard;

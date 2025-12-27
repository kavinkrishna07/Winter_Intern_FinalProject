import React from 'react';

const PropertyCard = ({ property }) => {
    return (
        <div className="property-card">
            <img src={property.image} alt={property.title} />
            <div className="property-info">
                <h3>{property.title}</h3>
                <p className="price">₹ {property.price.toLocaleString('en-IN')}</p>
                <p>{property.location}</p>
                <p>{property.bedrooms} BHK</p>
            </div>
        </div>
    );
};

export default PropertyCard;

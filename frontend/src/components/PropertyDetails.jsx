import React, { useState } from 'react';
import axios from 'axios';

const PropertyDetails = ({ property, onClose }) => {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/contact', {
                ...formData,
                propertyId: property._id
            });
            setStatus('Inquiry sent successfully!');
            setTimeout(() => {
                setShowForm(false);
                setStatus('');
                setFormData({ name: '', email: '', phone: '', message: '' });
            }, 2000);
        } catch (err) {
            setStatus('Failed to send inquiry.');
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>
                <img src={property.image} alt={property.title} />
                <h2>{property.title}</h2>
                <p className="price">₹ {property.price.toLocaleString('en-IN')}</p>
                <p><strong>Location:</strong> {property.location}</p>
                <p><strong>Bedrooms:</strong> {property.bedrooms} BHK</p>
                <p className="description">{property.description}</p>

                {!showForm ? (
                    <button className="contact-btn" onClick={() => setShowForm(true)}>Contact Agent</button>
                ) : (
                    <div className="contact-form">
                        <h3>Contact Agent</h3>
                        {status && <p className={status.includes('failed') ? 'error' : 'success'}>{status}</p>}
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                required
                            />
                            <textarea
                                placeholder="Message"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                            ></textarea>
                            <button type="submit">Send Inquiry</button>
                            <button type="button" onClick={() => setShowForm(false)} style={{ background: '#6c757d', marginTop: '10px' }}>Cancel</button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PropertyDetails;

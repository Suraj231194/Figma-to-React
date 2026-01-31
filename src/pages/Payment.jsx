import React from 'react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-navy-900 mb-4">Payment Page</h1>
                <p className="text-gray-600 mb-8">This is where the payment flow would continue.</p>
                <button
                    onClick={() => navigate('/')}
                    className="btn btn-primary"
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default Payment;

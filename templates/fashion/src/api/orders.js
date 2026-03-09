import client from './client';

export const createOrder = async (orderData) => {
    const response = await client.post('/orders', orderData);
    return response.data;
};

export const trackOrder = async (reference) => {
    const response = await client.get(`/orders/track/${reference}`);
    return response.data;
};

const axios = require('axios');

const testRegister = async () => {
    try {
        const res = await axios.post('http://localhost:5001/api/auth/register', {
            name: 'Test User',
            email: 'testapi@example.com',
            password: 'password123',
            role: 'user'
        });
        console.log('Success:', res.data);
    } catch (error) {
        if (error.response) {
            console.log('Error Status:', error.response.status);
            console.log('Error Data:', error.response.data);
        } else {
            console.log('Error:', error.message);
        }
    }
};

testRegister();

require('dotenv').config();

const users =  {
    validUser: {
        email: process.env.SWEETSHOP_USER_EMAIL,
        password: process.env.SWEETSHOP_USER_PASSWORD,
    },

    invalidUser: {
        email: 'invalid@sweetshop.local',
        password: 'incorrect-password',
    },

    emptyUser: {
        email: '',
        password: '',
    },
};

module.exports = { users };
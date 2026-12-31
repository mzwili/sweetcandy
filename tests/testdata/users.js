const users =  {
    validUser: {
        email: process.env.SWEETSHOP_USER_EMAIL ||
        'oneorder@sweetshop.local',
        password: process.env.SWEETSHOP_USER_PASSWORD ||
        'qwerty',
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
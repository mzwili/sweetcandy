
const { test: base } = require('@playwright/test');
const { users } = require('../testdata/users');

const test = base.extend({

  // Reusable user credentials
  users: async ({}, use) => {
    await use(users);
  },

});

module.exports = { test };

'use strict';

//const { BULKDELETE } = require('sequelize/lib/query-types');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('categories',[
      {
        name:'Node js '
      },
      {
        name:'vue js '
      },
      {
        name:'Node js '
      },
      {
        name:'vue js '
      },
      {
        name:'Node js '
      },
      {
        name:'vue js '
      }

    ]);
   
  },

  down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('categories',{},null);

   
  }
};

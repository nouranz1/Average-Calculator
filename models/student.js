const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define("student", {
    id:{
        type: DataTypes.BIGINT({zerofill: false, unsigned: true}),
        primaryKey: true,
        autoIncrement: true,
    },
    studentName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    mid: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    final: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    activities: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    average: {
        type: DataTypes.VIRTUAL,
        get(){
             return +this.getDataValue('mid') + +this.getDataValue("final") + +this.getDataValue('activities');
        }
    }
})
module.exports = Student;
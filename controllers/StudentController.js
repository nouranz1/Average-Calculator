const { validationResult } = require("express-validator");
const Student = require("../models/student");


exports.index = async(req, res) => {
    let result = await Student.findAll();
    res.status(200).render("parent", {students: result, title: "Students Marks"})
}
exports.show = async(req, res) => {

}
exports.create = (req, res) => {

}
exports.store = async(req, res) => {
    let validator = validationResult(req)
    try{
        if(!validator.isEmpty()){
            return res.with('old', req.body).with('errors', validator.array({onlyFirstError: true})).redirect('/students')
        } 
    let result = await Student.create(req.body);
    res.status(202).redirect('/students')
    }
    catch(error){
        res.status(400).send({status: false, message:error.errors
                    ? error.errors[0].message
                    : error.message})
    }
}
exports.update = async(req, res) => {

}
exports.edit = async(req, res) => {

}
exports.destroy = async(req, res) => {
    try{
        let result = await Student.destroy({where: {id: req.params.id}})
        res.status(202).redirect('/students')
    }
    catch{
        res.status(400).send({status:false, message:error.errors
            ? error.errors[0].message
            : error.message})
}
}


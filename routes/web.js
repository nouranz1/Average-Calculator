const express = require('express');
const StudentController = require('../controllers/StudentController')
const Student = require('../models/student');
const { body } = require('express-validator');
const router = express.Router();


router.use((req, res, next) => {
    if(req.body._method == 'DELETE'){
    req.method = req.body._method
}
next();
})

router.get('/students', StudentController.index);
router.get('/students/:id', StudentController.show);
router.get('/students/create', StudentController.create);
router.post("/students",
    [
        body('studentName')
        .trim()
        .notEmpty().withMessage("Name can't be null")
        .isString()
        .isString().withMessage("your name is not correct")
        .isLength({min: 5}).withMessage("check your name length")
        .custom((value) => {
            return Student.count({where: {studentName: value}}).then((count) => {
                if(count > 0) 
                return Promise.reject("This name already been registered");
            })
        }),

        body('mid')
        .trim()
        .notEmpty().withMessage("Mid mark can't be null")
        .isFloat({min: 0, max: 30}).withMessage("your mid mark is not true"),

        body('final')
        .trim()
        .notEmpty().withMessage("Final mark can't be null")
        .isFloat({min: 0, max: 40}).withMessage("your final mark is not true"),

        body('activities')
        .trim()
        .notEmpty().withMessage("Activities mark can't be null")
        .isFloat({min: 0, max: 30}).withMessage("your activities mark is not true")
    ],
StudentController.store);
router.get('/students/:id/edit', StudentController.edit);
router.put('/students/:id', StudentController.update);
router.delete("/students/:id", StudentController.destroy);


module.exports = router;
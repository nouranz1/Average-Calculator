module.exports = (req, res, next) =>{
    res.with = (key, value) => {
        req.session.flash = {...req.session.flash, [key]: value}
        return res;
    }
    next()
}
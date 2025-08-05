module.exports = (req, res, next) => {
    let {flash} = req.session;
    if (flash) {
        res.locals = flash;
        req.session.flash = undefined;
    }
    next();
}
exports.get404 = (req, res, next) => {
    res.render('store/404', { pageTitle: "page not found" })
}
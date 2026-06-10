const Home = require('../models/Home');


exports.postAddHome = (req, res, next) => {
    console.log(req.body)

    const { houseName, price, location, rating, photoUrl } = req.body;
    const newHome = new Home(houseName, price, location, rating, photoUrl);
    newHome.save(error => {
        if (error) {
            res.redirect('/');
        } else {
            res.render('host/home-added', { pageTitle: "Your Home Hosted" })
        }
    });

}
exports.getAddHome = (req, res, next) => {

    res.render('host/edit-home', { editing: false, pageTitle: "Host Your Home" })
}
exports.postEditHome = (req, res, next) => {
    const { id, houseName, price, location, rating, photoUrl } = req.body;
    const newHome = new Home(houseName, price, location, rating, photoUrl);
    newHome.id = id;
    newHome.save((error) => {
        if (error) {
            console.log("Error While Updating home", error);
        } else {
            res.redirect("/host/host-homes")
        }
    })
}
exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log(homeId);
    Home.deleteById(homeId, error => {
        if (error) {
            console.log("Error accured while deleting home", error);
        }
        res.redirect("/host/host-homes")
    })

}
exports.getEditHome = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log(homeId);
    const editing = req.query.editing === 'true';
    if (!editing) {
        console.log("Editing flag not set properly");
        return res.redirect("/host/host-homes");
    }
    Home.findById(homeId, home => {

        if (!home) {
            console.log("Home not found for editing");
            return res.redirect("/host/host-homes");
        }
        console.log(homeId, editing, home)
        res.render('host/edit-home', { home: home, editing: editing, pageTitle: "Edit Your Home" })
    })

}
exports.getHostHomes = (req, res, next) => {

    Home.fetchAll(resisteredHomes => {
        res.render('host/host-homes', { homes: resisteredHomes, pageTitle: "Host-Homes" })
    });

}
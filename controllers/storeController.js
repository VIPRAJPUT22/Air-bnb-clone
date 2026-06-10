const Favourite = require('../models/Favourites');
const Home = require('../models/Home')

exports.getIndex = (req, res, next) => {
    Home.fetchAll(resisteredHomes => {
        res.render('store/index', { homes: resisteredHomes, pageTitle: "hamara airbnb" })
    });

}
exports.getHome = (req, res, next) => {
    Home.fetchAll(resisteredHomes => {
        res.render('store/homes', { homes: resisteredHomes, pageTitle: "hamara airbnb" })
    });

}
exports.getFavourites = (req, res, next) => {
    Favourite.fetchAll(favouriteIds => {
        Home.fetchAll(resisteredHomes => {
            const favouriteHomes = resisteredHomes.filter(home => favouriteIds.includes(home.id))
            res.render('store/favourites', { homes: favouriteHomes, pageTitle: "Favourites" })
        });
    })


}
exports.postAddFavourites = (req, res, next) => {
    const honeId = req.body.id;
    Favourite.addToFavourites(honeId, err => {
        if (err) {
            console.log("Error found")
        }
        res.redirect("/favourites");
    })

}
exports.postRemoveFavourite = (req, res, next) => {
    const homeId = req.params.homeId;
    Favourite.deleteById(homeId, error => {
        if (error) {
            console.log("Error While removing from favourites", error);

        }
        res.redirect("/favourites")
    })


}
exports.getHomeDetail = (req, res, next) => {
    const homeId = req.params.homeId;
    Home.findById(homeId, home => {
        if (!home) {

            return res.redirect("/homes")
        } else {

            res.render('store/home-detail', { home: home, pageTitle: "Detail" })
        }

    })

}
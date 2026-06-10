const fs = require('fs');
const path = require('path');
const Favourite = require('./Favourites');
const rootDir = require('../util/path-util');
const filePath = path.join(rootDir, 'data', 'homes.json');
module.exports = class Home {

    constructor(houseName, price, location, rating, photoUrl) {
        this.houseName = houseName;
        this.price = price;
        this.location = location;
        this.rating = rating;
        this.photoUrl = photoUrl;
    }
    save(callback) {

        Home.fetchAll(resisteredHomes => {
            if (this.id) {
                resisteredHomes = resisteredHomes.map(home => home.id !== this.id ? home : this);

            } else {
                this.id = Math.random().toString();
                resisteredHomes.push(this);
            }


            const filePath = path.join(rootDir, 'data', 'homes.json');
            fs.writeFile(filePath, JSON.stringify(resisteredHomes), callback)
        })

    }
    static fetchAll(callback) {

        fs.readFile(filePath, (err, data) => {
            if (err) {
                callback([]);
            } else {
                callback(JSON.parse(data))
            }

        })
    }
    static findById(homeId, callback) {
        Home.fetchAll(homes => {
            const home = homes.find(home => home.id === homeId)
            callback(home)
        })
    }
    static deleteById(homeId, callback) {
        Home.fetchAll(homes => {
            const newHomes = homes.filter(home =>
                home.id !== homeId

            );
            fs.writeFile(filePath, JSON.stringify(newHomes), error => {
                if (error) {
                    callback(error);
                    return;
                }
                Favourite.deleteById(homeId, callback);

            })

        })
    }


}
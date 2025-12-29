const Campground = require('../models/Campground');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const geocoder = mbxGeocoding({ accessToken: process.env.MAPBOX_TOKEN });

module.exports.index = async (req, res) => {
  const camps = await Campground.find({});
  res.render('campgrounds/index', { camps });
};

module.exports.renderNewForm = (req, res) => {
  res.render('campgrounds/new');
};

module.exports.createCampground = async (req, res) => {
  const geoData = await geocoder.forwardGeocode({
    query: req.body.location,
    limit: 1
  }).send();

  const camp = new Campground(req.body);
  camp.geometry = geoData.body.features[0].geometry;
  await camp.save();
  res.redirect(`/campgrounds/${camp._id}`);
};

module.exports.showCampground = async (req, res) => {
  const camp = await Campground.findById(req.params.id);
  res.render('campgrounds/show', { camp });
};

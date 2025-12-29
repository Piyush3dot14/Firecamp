const User = require('../models/User');

module.exports.renderRegister = (req, res) => {
  res.render('users/register');
};

module.exports.register = async (req, res) => {
  const user = new User({ username: req.body.username });
  await User.register(user, req.body.password);
  res.redirect('/campgrounds');
};

module.exports.renderLogin = (req, res) => {
  res.render('users/login');
};

module.exports.login = (req, res) => {
  res.redirect('/campgrounds');
};

module.exports.logout = (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
};

const React = require('react');
const {
  createRoot
} = require('react-dom/client');
const {
  App
} = require('./App.js');
const root = createRoot(document.getElementById('app'));
root.render(/*#__PURE__*/React.createElement(App, null));

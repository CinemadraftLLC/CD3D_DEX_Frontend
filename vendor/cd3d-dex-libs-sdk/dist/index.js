
'use strict'

if (process.env.NODE_ENV === 'production') {
  module.exports = require('./cd3d-dex-libs-sdk.cjs.production.min.js')
} else {
  module.exports = require('./cd3d-dex-libs-sdk.cjs.development.js')
}

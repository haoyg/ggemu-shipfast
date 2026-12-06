import { registerAllLocaleBundles } from '#/lib/i18n/server-bundles'

// The server registers the locale copy when the worker boots. The tests run
// without a worker, so they register the same bundles here.
registerAllLocaleBundles()

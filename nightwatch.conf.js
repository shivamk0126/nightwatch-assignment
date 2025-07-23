module.exports = {
  src_folders: ['tests/step_definations'],
  test_runner: {
    type: 'cucumber',
    options: {
      feature_path: 'tests/features/*.feature',
      auto_start_session: true,
      parallel: 1
    }
  },
  test_settings: {
    default: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          w3c: true,
          args: ['--log-level=0'] // Required for getting console logs
        }
      },
      webdriver: {
        start_process: true,
        server_path: require('chromedriver').path
      },
    },
  }
};
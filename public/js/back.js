var backEventListener = null;

var unregister = function () {
    if (backEventListener !== null) {
        document.removeEventListener('tizenhwkey', backEventListener);
        backEventListener = null;
        window.tizen.application.getCurrentApplication().exit();
    }
};

var lockScreen = function () {
    console.log('disabling screensaver...');
    webapis.appcommon.setScreenSaver(
        webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF,
        function (result) {
            console.log(result);
        }, function (error) {
            console.log(JSON.stringify(error));
        }
    )
};

//Initialize function
var init = function () {
    // register once
    if (backEventListener !== null) {
        return;
    }

    try {
        lockScreen();
    } catch (e) {
        // TODO: handle exception
        console.log("cannot lock screen");
        console.log(e);
    }

    // TODO:: Do your initialization job
    console.log("init() called");

    var backEvent = function (e) {
        if (e.keyName === "back") {
            try {
                unregister();
            } catch (ex) {
                console.log("cannot close the app");
                console.log(ex);
            }
        }
    };

    // add eventListener for tizenhwkey (Back Button)
    document.addEventListener('tizenhwkey', backEvent);
    backEventListener = backEvent;
};
init();
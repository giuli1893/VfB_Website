(function () {
    "use strict";

    var stage = document.getElementById("stage");
    if (!stage) return;

    // The existing design uses fixed CSS coordinates across a 1920 x 768 canvas.
    // Desktop layout remains unscaled. Tablets and smaller screens get one uniform scale.
    var DESIGN_WIDTH = 1920;
    var DESIGN_HEIGHT = 900;
    var isIPad = /iPad/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var isAndroidTablet = /Android/i.test(navigator.userAgent) && !/Mobile/i.test(navigator.userAgent);

    function fitDesign() {
        var width = window.innerWidth || document.documentElement.clientWidth;
        var height = window.innerHeight || document.documentElement.clientHeight;
        var isPhonePortrait = width <= 600 && height > width;

        // Phones in portrait use a mobile-only layout in CSS, so the controls stay readable.
        // The PC and iPad layout below is left as-is.
        if (isPhonePortrait) {
            stage.style.width = width + "px";
            stage.style.height = height + "px";
            stage.style.transform = "none";
            stage.style.left = "0px";
            stage.style.top = "0px";
            stage.style.overflow = "hidden";
            document.body.style.overflow = "hidden";
            return;
        }

        // Reset the fixed design canvas after a phone rotates to landscape.
        stage.style.width = DESIGN_WIDTH + "px";
        stage.style.height = DESIGN_HEIGHT + "px";
        var needsScale = isIPad || isAndroidTablet || width < 1200;

        if (!needsScale) {
            // Preserve the PC layout exactly: no transform and no positional changes.
            stage.style.transform = "none";
            stage.style.left = "0px";
            stage.style.top = "0px";
            stage.style.overflow = "visible";
            document.body.style.overflow = "";
            return;
        }

        // Uniform scale: never stretch the logo, text, buttons, or jersey design.
        var scale = Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);
        var renderedWidth = DESIGN_WIDTH * scale;
        var renderedHeight = DESIGN_HEIGHT * scale;

        stage.style.transformOrigin = "top left";
        stage.style.transform = "scale(" + scale + ")";
        stage.style.left = Math.max(0, (width - renderedWidth) / 2) + "px";
        stage.style.top = Math.max(0, (height - renderedHeight) / 2) + "px";
        stage.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
    }

    fitDesign();
    window.addEventListener("resize", fitDesign, { passive: true });
    window.addEventListener("orientationchange", fitDesign, { passive: true });
})();

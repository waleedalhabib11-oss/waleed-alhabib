(function () {
    function syncNavHeight() {
        var nav = document.querySelector('nav');
        if (!nav) return;
        var h = nav.getBoundingClientRect().height;
        if (h > 0) {
            document.documentElement.style.setProperty('--nav-h', Math.ceil(h) + 'px');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncNavHeight);
    } else {
        syncNavHeight();
    }
    window.addEventListener('load', syncNavHeight);
    window.addEventListener('resize', syncNavHeight);
    window.addEventListener('orientationchange', function () {
        setTimeout(syncNavHeight, 100);
    });
})();

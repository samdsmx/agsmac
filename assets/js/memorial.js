/* Homenajes temporales en portada; la entrada de Historia permanece. */
(function ($) {
    'use strict';

    var anchor = document.getElementById('memorial-anchor');
    if (!anchor) return;

    function validDate(value) {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        var date = new Date(value + 'T00:00:00Z');
        return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    }

    function localDate() {
        var now = new Date();
        return now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    }

    $.getJSON('includes/data/historia.json').done(function (config) {
        if (!config || !Array.isArray(config.hitos)) {
            console.error('No se pudieron cargar los homenajes: historia.json no contiene un arreglo de hitos.');
            return;
        }

        var homenajes = config.hitos.filter(function (hito) {
            if (hito.categoria !== 'memoriam' || !hito.portada) return false;
            var periodo = hito.portada;
            var imagen = hito.imagenes && hito.imagenes[0];
            if (typeof hito.id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(hito.id) ||
                !validDate(periodo.desde) || !validDate(periodo.hasta) || periodo.desde >= periodo.hasta ||
                !imagen || !/^images\/[a-zA-Z0-9_./-]+\.(jpe?g|png|webp)$/i.test(imagen.src)) {
                console.error('Homenaje con identificador, periodo de portada o imagen no válidos:', hito.id);
                return false;
            }
            return true;
        });

        function render() {
            var today = localDate();
            $(anchor).siblings('.memorial-tile').remove();
            homenajes.forEach(function (hito) {
                if (today < hito.portada.desde || today >= hito.portada.hasta) return;
                var imagen = hito.imagenes[0];
                var $card = $('<a class="metro-tile metro-image metro-dark memorial-tile"></a>')
                    .attr('href', 'detail1.html?historia=' + encodeURIComponent(hito.id))
                    .attr('aria-label', 'Ver en Nuestra Historia: ' + hito.titulo)
                    .attr('title', hito.resumen)
                    .css('background-image', 'url("' + imagen.src + '")');
                var $text = $('<div class="metro-text"></div>').appendTo($card);
                $('<h3></h3>').text('En memoria de').appendTo($text);
                $('<p></p>').text(hito.titulo.replace(/^En memoria de (?:la |el )?/i, '')).appendTo($text);
                $(anchor).before($card);
            });
        }

        function scheduleRefresh() {
            var now = new Date();
            var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
            setTimeout(function () {
                render();
                scheduleRefresh();
            }, midnight.getTime() - now.getTime() + 100);
        }

        render();
        scheduleRefresh();
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) render();
        });
    }).fail(function () {
        console.error('No se pudieron cargar los homenajes de includes/data/historia.json.');
    });
})(jQuery);

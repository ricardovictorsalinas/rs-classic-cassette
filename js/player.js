(function () {
  "use strict";

  // Emisión en vivo de RS CLASSIC (Icecast/Shoutcast).
  var STREAM_URL = "https://radio14.servidorderadio.net/8750/stream";

  var audio = document.getElementById("rs-audio");
  var statusBox = document.getElementById("rs-status");
  var statusText = document.getElementById("rs-status-text");
  var tape = document.querySelector(".vc-tape");
  var wheelLeft = document.querySelector(".vc-tape-wheel-left");
  var wheelRight = document.querySelector(".vc-tape-wheel-right");
  var sideA = document.querySelector(".vc-tape-side-a");
  var sideB = document.querySelector(".vc-tape-side-b");
  var side = 1;
  var isPlaying = false;

  audio.src = STREAM_URL;
  audio.volume = 0.7;

  function setStatus(message, live) {
    statusText.textContent = message;
    statusBox.classList.toggle("live", !!live);
  }

  function playWheels() {
    wheelLeft.style.animation = "rotateLeft 2s linear infinite";
    wheelRight.style.animation = "rotateRight 2s linear infinite";
  }

  function stopWheels() {
    wheelLeft.style.animation = "none";
    wheelRight.style.animation = "none";
  }

  function playClick() {
    try {
      var click = new Audio("sounds/click.mp3");
      click.volume = Math.min(audio.volume, 0.45);
      click.play().catch(function(){});
    } catch (e) {}
  }

  function buildControls() {
    var controls = document.createElement("ul");
    controls.className = "vc-controls";
    controls.innerHTML =
      '<li class="vc-control-play" role="button" tabindex="0" aria-label="Reproducir">Play<span></span></li>' +
      '<li class="vc-control-rewind" role="button" tabindex="0" aria-label="Rebobinar">Rew<span></span></li>' +
      '<li class="vc-control-fforward" role="button" tabindex="0" aria-label="Avanzar">FF<span></span></li>' +
      '<li class="vc-control-stop" role="button" tabindex="0" aria-label="Detener">Stop<span></span></li>' +
      '<li class="vc-control-switch" role="button" tabindex="0" aria-label="Cambiar lado">Switch<span></span></li>';
    document.getElementById("vc-container").appendChild(controls);

    var volume = document.createElement("div");
    volume.className = "vc-volume-wrap";
    volume.innerHTML = '<div class="vc-volume-control"><div class="vc-volume-knob"></div></div>';
    document.getElementById("vc-container").appendChild(volume);

    var play = controls.querySelector(".vc-control-play");
    var stop = controls.querySelector(".vc-control-stop");
    var rewind = controls.querySelector(".vc-control-rewind");
    var forward = controls.querySelector(".vc-control-fforward");
    var changeSide = controls.querySelector(".vc-control-switch");

    function pressed(el) {
      el.classList.add("vc-control-pressed");
      window.setTimeout(function(){ el.classList.remove("vc-control-pressed"); }, 120);
    }
    function activate(el) {
      [play, stop, rewind, forward].forEach(function(item) {
        item.classList.remove("vc-control-active");
      });
      if (el) el.classList.add("vc-control-active");
    }
    function bindKey(el, fn) {
      el.addEventListener("click", fn);
      el.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); }
      });
    }

    bindKey(play, function() {
      pressed(play);
      playClick();
      if (audio.paused) {
        setStatus("CONECTANDO CON RS CLASSIC…", false);
        var promise = audio.play();
        if (promise && promise.catch) {
          promise.catch(function() {
            setStatus("NO SE PUDO INICIAR · VOLVÉ A INTENTAR", false);
            activate(null);
            stopWheels();
          });
        }
      } else {
        audio.pause();
      }
    });

    bindKey(stop, function() {
      pressed(stop);
      playClick();
      audio.pause();
      try { audio.currentTime = 0; } catch(e) {}
      activate(null);
      stopWheels();
      setStatus("TRANSMISIÓN DETENIDA", false);
    });

    // En una señal de radio en vivo no existen posiciones para rebobinar o adelantar.
    bindKey(rewind, function() {
      pressed(rewind);
      setStatus("REBOBINAR NO DISPONIBLE EN RADIO EN VIVO", isPlaying);
      window.setTimeout(function() {
        if (isPlaying) setStatus("ESCUCHANDO RS CLASSIC EN VIVO", true);
        else setStatus("LISTO PARA REPRODUCIR", false);
      }, 2200);
    });
    bindKey(forward, function() {
      pressed(forward);
      setStatus("AVANCE NO DISPONIBLE EN RADIO EN VIVO", isPlaying);
      window.setTimeout(function() {
        if (isPlaying) setStatus("ESCUCHANDO RS CLASSIC EN VIVO", true);
        else setStatus("LISTO PARA REPRODUCIR", false);
      }, 2200);
    });

    bindKey(changeSide, function() {
      pressed(changeSide);
      if (side === 1) {
        side = 2;
        tape.style.transform = "rotate3d(0,1,0,180deg)";
        window.setTimeout(function(){ sideA.style.display = "none"; sideB.style.display = "block"; }, 200);
      } else {
        side = 1;
        tape.style.transform = "rotate3d(0,1,0,0deg)";
        window.setTimeout(function(){ sideB.style.display = "none"; sideA.style.display = "block"; }, 200);
      }
      playClick();
    });

    if (window.jQuery && jQuery.fn.knobKnob) {
      jQuery(".vc-volume-knob").knobKnob({
        snap: 10,
        value: 359 * audio.volume,
        turn: function(ratio) { audio.volume = Math.max(0, Math.min(1, ratio)); }
      });
    }
  }

  audio.addEventListener("playing", function() {
    isPlaying = true;
    setStatus("ESCUCHANDO RS CLASSIC EN VIVO", true);
    playWheels();
    var playButton = document.querySelector(".vc-control-play");
    if (playButton) {
      playButton.classList.add("vc-control-active");
      playButton.classList.remove("vc-control-pause");
    }
  });

  audio.addEventListener("pause", function() {
    isPlaying = false;
    stopWheels();
    var playButton = document.querySelector(".vc-control-play");
    if (playButton) playButton.classList.remove("vc-control-active");
    if (statusText.textContent.indexOf("DETENIDA") === -1 &&
        statusText.textContent.indexOf("NO SE PUDO") === -1) {
      setStatus("PAUSADO", false);
    }
  });

  audio.addEventListener("waiting", function() {
    if (!audio.paused) setStatus("CONECTANDO / RECIBIENDO AUDIO…", false);
  });

  audio.addEventListener("error", function() {
    isPlaying = false;
    stopWheels();
    setStatus("ERROR DE TRANSMISIÓN · VERIFICAR EL STREAM", false);
  });

  buildControls();
})();

/* Simple drawings of road signs, signals and pavement markings.
   window.SIGNS[name] is an SVG string (viewBox 0 0 120 120). */
(function () {
  var Y = "#FFCB05", O = "#FF7A00", R = "#C8102E", K = "#111", W = "#fff", G = "#1FA35B";

  function svg(inner, label) {
    return '<svg viewBox="0 0 120 120" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>";
  }
  function diamond(bg, inner, label) {
    return svg('<rect x="21" y="21" width="78" height="78" rx="7" transform="rotate(45 60 60)" fill="' + bg + '" stroke="' + K + '" stroke-width="3"/>' + inner, label);
  }
  function walker(x, y, s) { // simple walking figure, s = scale
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')" stroke="' + K + '" stroke-width="5" stroke-linecap="round" fill="none">' +
      '<circle cx="0" cy="-22" r="5.5" fill="' + K + '" stroke="none"/>' +
      '<path d="M0 -14 L-2 4 M-2 4 L-11 20 M-2 4 L8 20 M-1 -9 L-11 0 M-1 -9 L10 -2"/></g>';
  }
  function prohibit(arrow, label) {
    return svg('<rect x="12" y="12" width="96" height="96" rx="8" fill="' + W + '" stroke="' + K + '" stroke-width="3"/>' + arrow +
      '<circle cx="60" cy="60" r="38" fill="none" stroke="' + R + '" stroke-width="9"/>' +
      '<line x1="33" y1="33" x2="87" y2="87" stroke="' + R + '" stroke-width="9"/>', label);
  }
  function signal(lit, color, flashing, arrow, label) {
    var cols = { red: "#FF3B30", yellow: "#FFCC00", green: "#34C759" };
    var ys = { red: 32, yellow: 60, green: 88 };
    var out = '<rect x="38" y="8" width="44" height="104" rx="12" fill="#22262E"/>';
    ["red", "yellow", "green"].forEach(function (c) {
      var on = c === lit;
      if (on && arrow) {
        out += '<circle cx="60" cy="' + ys[c] + '" r="13" fill="#0c0e12"/>' +
          '<path d="M70 ' + ys[c] + ' H54 M54 ' + ys[c] + ' l7 -7 M54 ' + ys[c] + ' l7 7" stroke="' + cols[color] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
      } else {
        out += '<circle cx="60" cy="' + ys[c] + '" r="13" fill="' + (on ? cols[color] : "#0c0e12") + '"/>';
      }
    });
    if (flashing) {
      var y = ys[lit];
      out += '<g stroke="' + cols[color] + '" stroke-width="5" stroke-linecap="round">' +
        '<line x1="92" y1="' + y + '" x2="106" y2="' + y + '"/><line x1="90" y1="' + (y - 13) + '" x2="102" y2="' + (y - 21) + '"/><line x1="90" y1="' + (y + 13) + '" x2="102" y2="' + (y + 21) + '"/>' +
        '<line x1="28" y1="' + y + '" x2="14" y2="' + y + '"/><line x1="30" y1="' + (y - 13) + '" x2="18" y2="' + (y - 21) + '"/><line x1="30" y1="' + (y + 13) + '" x2="18" y2="' + (y + 21) + '"/></g>';
    }
    return svg(out, label);
  }
  function road(lines, label) {
    return svg('<rect x="0" y="0" width="120" height="120" rx="14" fill="#3B414D"/>' + lines, label);
  }
  var upArrow = function (x, y) {
    return '<path d="M' + x + " " + (y + 12) + " V" + (y - 10) + " M" + x + " " + (y - 12) + " l-7 9 M" + x + " " + (y - 12) + ' l7 9" stroke="#C9CED8" stroke-width="4" stroke-linecap="round" fill="none"/>';
  };
  var downArrow = function (x, y) {
    return '<path d="M' + x + " " + (y - 12) + " V" + (y + 10) + " M" + x + " " + (y + 12) + " l-7 -9 M" + x + " " + (y + 12) + ' l7 -9" stroke="#C9CED8" stroke-width="4" stroke-linecap="round" fill="none"/>';
  };

  window.SIGNS = {
    stop: svg('<polygon points="40,8 80,8 112,40 112,80 80,112 40,112 8,80 8,40" fill="' + R + '" stroke="' + W + '" stroke-width="5"/>' +
      '<text x="60" y="71" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="30" fill="' + W + '">STOP</text>', "Red eight-sided sign reading STOP"),

    yield: svg('<polygon points="8,16 112,16 60,108" fill="' + R + '" stroke="' + R + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<polygon points="34,30 86,30 60,76" fill="' + W + '"/>' +
      '<text x="60" y="47" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" fill="' + R + '">YIELD</text>', "Red and white triangle pointing down"),

    dne: svg('<rect x="8" y="8" width="104" height="104" rx="8" fill="' + W + '" stroke="' + K + '" stroke-width="2"/>' +
      '<circle cx="60" cy="60" r="44" fill="' + R + '"/><rect x="26" y="52" width="68" height="16" rx="2" fill="' + W + '"/>', "White square with a red circle and a white bar"),

    smv: svg('<polygon points="60,10 110,100 10,100" fill="' + R + '" stroke="' + R + '" stroke-width="8" stroke-linejoin="round"/>' +
      '<polygon points="60,38 88,90 32,90" fill="' + O + '"/>', "Orange triangle with a red border"),

    noLeft: prohibit('<path d="M76 92 V58 H46 M46 58 l12 -11 M46 58 l12 11" stroke="' + K + '" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>', "Left-turn arrow in a red circle with a slash"),

    noU: prohibit('<path d="M76 92 V54 a15 15 0 0 0 -30 0 V72 M46 76 l-10 -12 M46 76 l10 -12" stroke="' + K + '" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>', "U-turn arrow in a red circle with a slash"),

    signalAhead: diamond(Y, '<rect x="48" y="30" width="24" height="60" rx="5" fill="' + K + '"/>' +
      '<circle cx="60" cy="42" r="7" fill="#FF3B30"/><circle cx="60" cy="60" r="7" fill="#FFCC00"/><circle cx="60" cy="78" r="7" fill="#34C759"/>', "Yellow diamond with a traffic light"),

    slippery: diamond(Y, '<rect x="44" y="34" width="32" height="20" rx="5" fill="' + K + '"/><rect x="48" y="27" width="24" height="12" rx="4" fill="' + K + '"/>' +
      '<rect x="44" y="52" width="7" height="8" fill="' + K + '"/><rect x="69" y="52" width="7" height="8" fill="' + K + '"/>' +
      '<path d="M49 64 q-9 7 0 14 q9 7 0 14 M71 64 q-9 7 0 14 q9 7 0 14" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round"/>', "Yellow diamond with a car and wavy skid lines"),

    laneEnds: diamond(Y, '<path d="M48 90 V30 M74 90 V66 L62 44 V30" stroke="' + K + '" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>', "Yellow diamond with two lines, the right one bending in"),

    twoWay: diamond(Y, '<path d="M72 88 V36 M72 32 l-9 13 M72 32 l9 13 M48 32 V84 M48 88 l-9 -13 M48 88 l9 -13" stroke="' + K + '" stroke-width="7" fill="none" stroke-linecap="round"/>', "Yellow diamond with one arrow up and one arrow down"),

    crossroad: diamond(Y, '<path d="M60 28 V92 M28 60 H92" stroke="' + K + '" stroke-width="12" fill="none"/>', "Yellow diamond with a black cross"),

    divided: diamond(Y, '<path d="M60 26 c-9 0 -9 10 -9 16 h18 c0 -6 0 -16 -9 -16 z" fill="' + K + '"/>' +
      '<path d="M78 92 V40 M78 34 l-8 12 M78 34 l8 12 M42 34 V86 M42 92 l-8 -12 M42 92 l8 -12" stroke="' + K + '" stroke-width="6" fill="none" stroke-linecap="round"/>', "Yellow diamond with two arrows passing either side of an island"),

    ped: diamond(Y, walker(60, 66, 1.25), "Yellow diamond with one person walking"),

    school: svg('<polygon points="60,8 108,46 108,110 12,110 12,46" fill="#D4E300" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/>' + walker(44, 76, 1.05) + walker(78, 80, 0.85), "Five-sided yellow-green sign with two people walking"),

    merge: diamond(Y, '<path d="M54 92 V36 M54 30 l-9 13 M54 30 l9 13 M78 90 C78 70 60 70 56 54" stroke="' + K + '" stroke-width="7" fill="none" stroke-linecap="round"/>', "Yellow diamond with an arrow and a line joining from the right"),

    workAhead: diamond(O, '<text text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="15" fill="' + K + '">' +
      '<tspan x="60" y="48">ROAD</tspan><tspan x="60" y="66">WORK</tspan><tspan x="60" y="84">AHEAD</tspan></text>', "Orange diamond reading ROAD WORK AHEAD"),

    flagger: diamond(O, '<g stroke="' + K + '" stroke-width="5" stroke-linecap="round" fill="none">' +
      '<circle cx="62" cy="38" r="6" fill="' + K + '" stroke="none"/><path d="M62 46 V68 M62 68 L54 88 M62 68 L70 88 M62 52 L76 60 M62 52 L44 46"/></g>' +
      '<path d="M44 46 V30 M44 30 h-16 v12 h16" stroke="' + K + '" stroke-width="3" fill="' + K + '"/>', "Orange diamond with a person holding a flag"),

    rrAdvance: svg('<circle cx="60" cy="60" r="52" fill="' + Y + '" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M26 26 L94 94 M94 26 L26 94" stroke="' + K + '" stroke-width="9"/>' +
      '<text font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="24" fill="' + K + '"><tspan x="16" y="69">R</tspan><tspan x="87" y="69">R</tspan></text>', "Round yellow sign with a black X and two letter Rs"),

    crossbuck: svg('<g transform="rotate(35 60 60)"><rect x="2" y="48" width="116" height="24" rx="3" fill="' + W + '" stroke="' + K + '" stroke-width="3"/>' +
      '<text x="60" y="65" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" fill="' + K + '">CROSSING</text></g>' +
      '<g transform="rotate(-35 60 60)"><rect x="2" y="48" width="116" height="24" rx="3" fill="' + W + '" stroke="' + K + '" stroke-width="3"/>' +
      '<text x="60" y="65" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" fill="' + K + '">RAILROAD</text></g>', "White X-shaped sign reading RAILROAD CROSSING"),

    flashRed: signal("red", "red", true, false, "Traffic signal with a flashing red light"),
    flashYellow: signal("yellow", "yellow", true, false, "Traffic signal with a flashing yellow light"),
    redArrow: signal("red", "red", false, true, "Traffic signal with a steady red arrow"),
    yellowArrow: signal("yellow", "yellow", false, true, "Traffic signal with a steady yellow arrow"),
    flashYellowArrow: signal("yellow", "yellow", true, true, "Traffic signal with a flashing yellow arrow"),
    greenArrow: signal("green", "green", false, true, "Traffic signal with a green arrow"),

    fogLine: road('<rect x="98" y="0" width="22" height="120" fill="#5FA05A"/><rect x="88" y="0" width="5" height="120" fill="' + W + '"/>' +
      '<g fill="' + Y + '"><rect x="30" y="6" width="5" height="26"/><rect x="30" y="47" width="5" height="26"/><rect x="30" y="88" width="5" height="26"/></g>' + upArrow(62, 60), "Road with a solid white line along its right edge"),

    dashWhite: road('<g fill="' + W + '"><rect x="57" y="6" width="6" height="26"/><rect x="57" y="47" width="6" height="26"/><rect x="57" y="88" width="6" height="26"/></g>' + upArrow(30, 60) + upArrow(90, 60), "Road with a dashed white line between two lanes going the same way"),

    dblYellow: road('<rect x="52" y="0" width="6" height="120" fill="' + Y + '"/><rect x="62" y="0" width="6" height="120" fill="' + Y + '"/>' + downArrow(28, 60) + upArrow(92, 60), "Road with two solid yellow lines down the center"),

    brokenYellow: road('<g fill="' + Y + '"><rect x="57" y="6" width="6" height="26"/><rect x="57" y="47" width="6" height="26"/><rect x="57" y="88" width="6" height="26"/></g>' + downArrow(28, 60) + upArrow(92, 60), "Road with a dashed yellow line down the center")
  };
})();

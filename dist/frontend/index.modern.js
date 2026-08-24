var Z1 = Object.defineProperty;
var J1 = (n, l, i) => l in n ? Z1(n, l, { enumerable: !0, configurable: !0, writable: !0, value: i }) : n[l] = i;
var Si = (n, l, i) => J1(n, typeof l != "symbol" ? l + "" : l, i);
function P1(n, l) {
  for (var i = 0; i < l.length; i++) {
    const o = l[i];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const s in o)
        if (s !== "default" && !(s in n)) {
          const f = Object.getOwnPropertyDescriptor(o, s);
          f && Object.defineProperty(n, s, f.get ? f : {
            enumerable: !0,
            get: () => o[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function sd(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var xf = { exports: {} }, xi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lg;
function I1() {
  if (Lg) return xi;
  Lg = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function i(o, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var p in s)
        p !== "key" && (f[p] = s[p]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: o,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return xi.Fragment = l, xi.jsx = i, xi.jsxs = i, xi;
}
var Hg;
function F1() {
  return Hg || (Hg = 1, xf.exports = I1()), xf.exports;
}
var j = F1(), Cf = { exports: {} }, ye = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yg;
function W1() {
  if (Yg) return ye;
  Yg = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), E = Symbol.iterator;
  function R(O) {
    return O === null || typeof O != "object" ? null : (O = E && O[E] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, M = {};
  function _(O, Q, re) {
    this.props = O, this.context = Q, this.refs = M, this.updater = re || T;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(O, Q) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, Q, "setState");
  }, _.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function V() {
  }
  V.prototype = _.prototype;
  function N(O, Q, re) {
    this.props = O, this.context = Q, this.refs = M, this.updater = re || T;
  }
  var B = N.prototype = new V();
  B.constructor = N, C(B, _.prototype), B.isPureReactComponent = !0;
  var w = Array.isArray;
  function G() {
  }
  var Y = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function ee(O, Q, re) {
    var ie = re.ref;
    return {
      $$typeof: n,
      type: O,
      key: Q,
      ref: ie !== void 0 ? ie : null,
      props: re
    };
  }
  function v(O, Q) {
    return ee(O.type, Q, O.props);
  }
  function $(O) {
    return typeof O == "object" && O !== null && O.$$typeof === n;
  }
  function H(O) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(re) {
      return Q[re];
    });
  }
  var P = /\/+/g;
  function ae(O, Q) {
    return typeof O == "object" && O !== null && O.key != null ? H("" + O.key) : Q.toString(36);
  }
  function te(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(G, G) : (O.status = "pending", O.then(
          function(Q) {
            O.status === "pending" && (O.status = "fulfilled", O.value = Q);
          },
          function(Q) {
            O.status === "pending" && (O.status = "rejected", O.reason = Q);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function z(O, Q, re, ie, de) {
    var he = typeof O;
    (he === "undefined" || he === "boolean") && (O = null);
    var Ce = !1;
    if (O === null) Ce = !0;
    else
      switch (he) {
        case "bigint":
        case "string":
        case "number":
          Ce = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case n:
            case l:
              Ce = !0;
              break;
            case y:
              return Ce = O._init, z(
                Ce(O._payload),
                Q,
                re,
                ie,
                de
              );
          }
      }
    if (Ce)
      return de = de(O), Ce = ie === "" ? "." + ae(O, 0) : ie, w(de) ? (re = "", Ce != null && (re = Ce.replace(P, "$&/") + "/"), z(de, Q, re, "", function(En) {
        return En;
      })) : de != null && ($(de) && (de = v(
        de,
        re + (de.key == null || O && O.key === de.key ? "" : ("" + de.key).replace(
          P,
          "$&/"
        ) + "/") + Ce
      )), Q.push(de)), 1;
    Ce = 0;
    var Ie = ie === "" ? "." : ie + ":";
    if (w(O))
      for (var Ye = 0; Ye < O.length; Ye++)
        ie = O[Ye], he = Ie + ae(ie, Ye), Ce += z(
          ie,
          Q,
          re,
          he,
          de
        );
    else if (Ye = R(O), typeof Ye == "function")
      for (O = Ye.call(O), Ye = 0; !(ie = O.next()).done; )
        ie = ie.value, he = Ie + ae(ie, Ye++), Ce += z(
          ie,
          Q,
          re,
          he,
          de
        );
    else if (he === "object") {
      if (typeof O.then == "function")
        return z(
          te(O),
          Q,
          re,
          ie,
          de
        );
      throw Q = String(O), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ce;
  }
  function K(O, Q, re) {
    if (O == null) return O;
    var ie = [], de = 0;
    return z(O, ie, "", "", function(he) {
      return Q.call(re, he, de++);
    }), ie;
  }
  function ne(O) {
    if (O._status === -1) {
      var Q = O._result;
      Q = Q(), Q.then(
        function(re) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = re);
        },
        function(re) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = re);
        }
      ), O._status === -1 && (O._status = 0, O._result = Q);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var le = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(Q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  }, me = {
    map: K,
    forEach: function(O, Q, re) {
      K(
        O,
        function() {
          Q.apply(this, arguments);
        },
        re
      );
    },
    count: function(O) {
      var Q = 0;
      return K(O, function() {
        Q++;
      }), Q;
    },
    toArray: function(O) {
      return K(O, function(Q) {
        return Q;
      }) || [];
    },
    only: function(O) {
      if (!$(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return ye.Activity = b, ye.Children = me, ye.Component = _, ye.Fragment = i, ye.Profiler = s, ye.PureComponent = N, ye.StrictMode = o, ye.Suspense = h, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return Y.H.useMemoCache(O);
    }
  }, ye.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(O, Q, re) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var ie = C({}, O.props), de = O.key;
    if (Q != null)
      for (he in Q.key !== void 0 && (de = "" + Q.key), Q)
        !W.call(Q, he) || he === "key" || he === "__self" || he === "__source" || he === "ref" && Q.ref === void 0 || (ie[he] = Q[he]);
    var he = arguments.length - 2;
    if (he === 1) ie.children = re;
    else if (1 < he) {
      for (var Ce = Array(he), Ie = 0; Ie < he; Ie++)
        Ce[Ie] = arguments[Ie + 2];
      ie.children = Ce;
    }
    return ee(O.type, de, ie);
  }, ye.createContext = function(O) {
    return O = {
      $$typeof: d,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: f,
      _context: O
    }, O;
  }, ye.createElement = function(O, Q, re) {
    var ie, de = {}, he = null;
    if (Q != null)
      for (ie in Q.key !== void 0 && (he = "" + Q.key), Q)
        W.call(Q, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (de[ie] = Q[ie]);
    var Ce = arguments.length - 2;
    if (Ce === 1) de.children = re;
    else if (1 < Ce) {
      for (var Ie = Array(Ce), Ye = 0; Ye < Ce; Ye++)
        Ie[Ye] = arguments[Ye + 2];
      de.children = Ie;
    }
    if (O && O.defaultProps)
      for (ie in Ce = O.defaultProps, Ce)
        de[ie] === void 0 && (de[ie] = Ce[ie]);
    return ee(O, he, de);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(O) {
    return { $$typeof: p, render: O };
  }, ye.isValidElement = $, ye.lazy = function(O) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: O },
      _init: ne
    };
  }, ye.memo = function(O, Q) {
    return {
      $$typeof: g,
      type: O,
      compare: Q === void 0 ? null : Q
    };
  }, ye.startTransition = function(O) {
    var Q = Y.T, re = {};
    Y.T = re;
    try {
      var ie = O(), de = Y.S;
      de !== null && de(re, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then(G, le);
    } catch (he) {
      le(he);
    } finally {
      Q !== null && re.types !== null && (Q.types = re.types), Y.T = Q;
    }
  }, ye.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, ye.use = function(O) {
    return Y.H.use(O);
  }, ye.useActionState = function(O, Q, re) {
    return Y.H.useActionState(O, Q, re);
  }, ye.useCallback = function(O, Q) {
    return Y.H.useCallback(O, Q);
  }, ye.useContext = function(O) {
    return Y.H.useContext(O);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(O, Q) {
    return Y.H.useDeferredValue(O, Q);
  }, ye.useEffect = function(O, Q) {
    return Y.H.useEffect(O, Q);
  }, ye.useEffectEvent = function(O) {
    return Y.H.useEffectEvent(O);
  }, ye.useId = function() {
    return Y.H.useId();
  }, ye.useImperativeHandle = function(O, Q, re) {
    return Y.H.useImperativeHandle(O, Q, re);
  }, ye.useInsertionEffect = function(O, Q) {
    return Y.H.useInsertionEffect(O, Q);
  }, ye.useLayoutEffect = function(O, Q) {
    return Y.H.useLayoutEffect(O, Q);
  }, ye.useMemo = function(O, Q) {
    return Y.H.useMemo(O, Q);
  }, ye.useOptimistic = function(O, Q) {
    return Y.H.useOptimistic(O, Q);
  }, ye.useReducer = function(O, Q, re) {
    return Y.H.useReducer(O, Q, re);
  }, ye.useRef = function(O) {
    return Y.H.useRef(O);
  }, ye.useState = function(O) {
    return Y.H.useState(O);
  }, ye.useSyncExternalStore = function(O, Q, re) {
    return Y.H.useSyncExternalStore(
      O,
      Q,
      re
    );
  }, ye.useTransition = function() {
    return Y.H.useTransition();
  }, ye.version = "19.2.8", ye;
}
var qg;
function cd() {
  return qg || (qg = 1, Cf.exports = W1()), Cf.exports;
}
var x = cd();
const fe = /* @__PURE__ */ sd(x), _u = /* @__PURE__ */ P1({
  __proto__: null,
  default: fe
}, [x]), _i = {
  black: "#000",
  white: "#fff"
}, ur = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, sr = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, cr = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, fr = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, dr = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
}, Ci = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, eS = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
};
function xl(n, ...l) {
  const i = new URL(`https://mui.com/production-error/?code=${n}`);
  return l.forEach((o) => i.searchParams.append("args[]", o)), `Minified MUI error #${n}; visit ${i} for the full message.`;
}
const Hn = "$$material";
function Nu() {
  return Nu = Object.assign ? Object.assign.bind() : function(n) {
    for (var l = 1; l < arguments.length; l++) {
      var i = arguments[l];
      for (var o in i) ({}).hasOwnProperty.call(i, o) && (n[o] = i[o]);
    }
    return n;
  }, Nu.apply(null, arguments);
}
function tS(n) {
  if (n.sheet)
    return n.sheet;
  for (var l = 0; l < document.styleSheets.length; l++)
    if (document.styleSheets[l].ownerNode === n)
      return document.styleSheets[l];
}
function nS(n) {
  var l = document.createElement("style");
  return l.setAttribute("data-emotion", n.key), n.nonce !== void 0 && l.setAttribute("nonce", n.nonce), l.appendChild(document.createTextNode("")), l.setAttribute("data-s", ""), l;
}
var i0 = /* @__PURE__ */ (function() {
  function n(i) {
    var o = this;
    this._insertTag = function(s) {
      var f;
      o.tags.length === 0 ? o.insertionPoint ? f = o.insertionPoint.nextSibling : o.prepend ? f = o.container.firstChild : f = o.before : f = o.tags[o.tags.length - 1].nextSibling, o.container.insertBefore(s, f), o.tags.push(s);
    }, this.isSpeedy = i.speedy === void 0 ? !0 : i.speedy, this.tags = [], this.ctr = 0, this.nonce = i.nonce, this.key = i.key, this.container = i.container, this.prepend = i.prepend, this.insertionPoint = i.insertionPoint, this.before = null;
  }
  var l = n.prototype;
  return l.hydrate = function(o) {
    o.forEach(this._insertTag);
  }, l.insert = function(o) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(nS(this));
    var s = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var f = tS(s);
      try {
        f.insertRule(o, f.cssRules.length);
      } catch {
      }
    } else
      s.appendChild(document.createTextNode(o));
    this.ctr++;
  }, l.flush = function() {
    this.tags.forEach(function(o) {
      var s;
      return (s = o.parentNode) == null ? void 0 : s.removeChild(o);
    }), this.tags = [], this.ctr = 0;
  }, n;
})(), Nt = "-ms-", Bu = "-moz-", _e = "-webkit-", o0 = "comm", fd = "rule", dd = "decl", aS = "@import", u0 = "@keyframes", lS = "@layer", rS = Math.abs, qu = String.fromCharCode, iS = Object.assign;
function oS(n, l) {
  return Ot(n, 0) ^ 45 ? (((l << 2 ^ Ot(n, 0)) << 2 ^ Ot(n, 1)) << 2 ^ Ot(n, 2)) << 2 ^ Ot(n, 3) : 0;
}
function s0(n) {
  return n.trim();
}
function uS(n, l) {
  return (n = l.exec(n)) ? n[0] : n;
}
function Ne(n, l, i) {
  return n.replace(l, i);
}
function Kf(n, l) {
  return n.indexOf(l);
}
function Ot(n, l) {
  return n.charCodeAt(l) | 0;
}
function Ni(n, l, i) {
  return n.slice(l, i);
}
function kn(n) {
  return n.length;
}
function pd(n) {
  return n.length;
}
function yu(n, l) {
  return l.push(n), n;
}
function sS(n, l) {
  return n.map(l).join("");
}
var Vu = 1, xr = 1, c0 = 0, Kt = 0, dt = 0, Tr = "";
function Gu(n, l, i, o, s, f, d) {
  return { value: n, root: l, parent: i, type: o, props: s, children: f, line: Vu, column: xr, length: d, return: "" };
}
function Ei(n, l) {
  return iS(Gu("", null, null, "", null, null, 0), n, { length: -n.length }, l);
}
function cS() {
  return dt;
}
function fS() {
  return dt = Kt > 0 ? Ot(Tr, --Kt) : 0, xr--, dt === 10 && (xr = 1, Vu--), dt;
}
function on() {
  return dt = Kt < c0 ? Ot(Tr, Kt++) : 0, xr++, dt === 10 && (xr = 1, Vu++), dt;
}
function Yn() {
  return Ot(Tr, Kt);
}
function Au() {
  return Kt;
}
function Vi(n, l) {
  return Ni(Tr, n, l);
}
function Bi(n) {
  switch (n) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function f0(n) {
  return Vu = xr = 1, c0 = kn(Tr = n), Kt = 0, [];
}
function d0(n) {
  return Tr = "", n;
}
function Mu(n) {
  return s0(Vi(Kt - 1, Zf(n === 91 ? n + 2 : n === 40 ? n + 1 : n)));
}
function dS(n) {
  for (; (dt = Yn()) && dt < 33; )
    on();
  return Bi(n) > 2 || Bi(dt) > 3 ? "" : " ";
}
function pS(n, l) {
  for (; --l && on() && !(dt < 48 || dt > 102 || dt > 57 && dt < 65 || dt > 70 && dt < 97); )
    ;
  return Vi(n, Au() + (l < 6 && Yn() == 32 && on() == 32));
}
function Zf(n) {
  for (; on(); )
    switch (dt) {
      // ] ) " '
      case n:
        return Kt;
      // " '
      case 34:
      case 39:
        n !== 34 && n !== 39 && Zf(dt);
        break;
      // (
      case 40:
        n === 41 && Zf(n);
        break;
      // \
      case 92:
        on();
        break;
    }
  return Kt;
}
function hS(n, l) {
  for (; on() && n + dt !== 57; )
    if (n + dt === 84 && Yn() === 47)
      break;
  return "/*" + Vi(l, Kt - 1) + "*" + qu(n === 47 ? n : on());
}
function mS(n) {
  for (; !Bi(Yn()); )
    on();
  return Vi(n, Kt);
}
function gS(n) {
  return d0(Ou("", null, null, null, [""], n = f0(n), 0, [0], n));
}
function Ou(n, l, i, o, s, f, d, p, h) {
  for (var g = 0, y = 0, b = d, E = 0, R = 0, T = 0, C = 1, M = 1, _ = 1, V = 0, N = "", B = s, w = f, G = o, Y = N; M; )
    switch (T = V, V = on()) {
      // (
      case 40:
        if (T != 108 && Ot(Y, b - 1) == 58) {
          Kf(Y += Ne(Mu(V), "&", "&\f"), "&\f") != -1 && (_ = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        Y += Mu(V);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        Y += dS(T);
        break;
      // \
      case 92:
        Y += pS(Au() - 1, 7);
        continue;
      // /
      case 47:
        switch (Yn()) {
          case 42:
          case 47:
            yu(yS(hS(on(), Au()), l, i), h);
            break;
          default:
            Y += "/";
        }
        break;
      // {
      case 123 * C:
        p[g++] = kn(Y) * _;
      // } ; \0
      case 125 * C:
      case 59:
      case 0:
        switch (V) {
          // \0 }
          case 0:
          case 125:
            M = 0;
          // ;
          case 59 + y:
            _ == -1 && (Y = Ne(Y, /\f/g, "")), R > 0 && kn(Y) - b && yu(R > 32 ? Gg(Y + ";", o, i, b - 1) : Gg(Ne(Y, " ", "") + ";", o, i, b - 2), h);
            break;
          // @ ;
          case 59:
            Y += ";";
          // { rule/at-rule
          default:
            if (yu(G = Vg(Y, l, i, g, y, s, p, N, B = [], w = [], b), f), V === 123)
              if (y === 0)
                Ou(Y, l, G, G, B, f, b, p, w);
              else
                switch (E === 99 && Ot(Y, 3) === 110 ? 100 : E) {
                  // d l m s
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    Ou(n, G, G, o && yu(Vg(n, G, G, 0, 0, s, p, N, s, B = [], b), w), s, w, b, p, o ? B : w);
                    break;
                  default:
                    Ou(Y, G, G, G, [""], w, 0, p, w);
                }
        }
        g = y = R = 0, C = _ = 1, N = Y = "", b = d;
        break;
      // :
      case 58:
        b = 1 + kn(Y), R = T;
      default:
        if (C < 1) {
          if (V == 123)
            --C;
          else if (V == 125 && C++ == 0 && fS() == 125)
            continue;
        }
        switch (Y += qu(V), V * C) {
          // &
          case 38:
            _ = y > 0 ? 1 : (Y += "\f", -1);
            break;
          // ,
          case 44:
            p[g++] = (kn(Y) - 1) * _, _ = 1;
            break;
          // @
          case 64:
            Yn() === 45 && (Y += Mu(on())), E = Yn(), y = b = kn(N = Y += mS(Au())), V++;
            break;
          // -
          case 45:
            T === 45 && kn(Y) == 2 && (C = 0);
        }
    }
  return f;
}
function Vg(n, l, i, o, s, f, d, p, h, g, y) {
  for (var b = s - 1, E = s === 0 ? f : [""], R = pd(E), T = 0, C = 0, M = 0; T < o; ++T)
    for (var _ = 0, V = Ni(n, b + 1, b = rS(C = d[T])), N = n; _ < R; ++_)
      (N = s0(C > 0 ? E[_] + " " + V : Ne(V, /&\f/g, E[_]))) && (h[M++] = N);
  return Gu(n, l, i, s === 0 ? fd : p, h, g, y);
}
function yS(n, l, i) {
  return Gu(n, l, i, o0, qu(cS()), Ni(n, 2, -2), 0);
}
function Gg(n, l, i, o) {
  return Gu(n, l, i, dd, Ni(n, 0, o), Ni(n, o + 1, -1), o);
}
function yr(n, l) {
  for (var i = "", o = pd(n), s = 0; s < o; s++)
    i += l(n[s], s, n, l) || "";
  return i;
}
function vS(n, l, i, o) {
  switch (n.type) {
    case lS:
      if (n.children.length) break;
    case aS:
    case dd:
      return n.return = n.return || n.value;
    case o0:
      return "";
    case u0:
      return n.return = n.value + "{" + yr(n.children, o) + "}";
    case fd:
      n.value = n.props.join(",");
  }
  return kn(i = yr(n.children, o)) ? n.return = n.value + "{" + i + "}" : "";
}
function bS(n) {
  var l = pd(n);
  return function(i, o, s, f) {
    for (var d = "", p = 0; p < l; p++)
      d += n[p](i, o, s, f) || "";
    return d;
  };
}
function SS(n) {
  return function(l) {
    l.root || (l = l.return) && n(l);
  };
}
function p0(n) {
  var l = /* @__PURE__ */ Object.create(null);
  return function(i) {
    return l[i] === void 0 && (l[i] = n(i)), l[i];
  };
}
var xS = function(l, i, o) {
  for (var s = 0, f = 0; s = f, f = Yn(), s === 38 && f === 12 && (i[o] = 1), !Bi(f); )
    on();
  return Vi(l, Kt);
}, CS = function(l, i) {
  var o = -1, s = 44;
  do
    switch (Bi(s)) {
      case 0:
        s === 38 && Yn() === 12 && (i[o] = 1), l[o] += xS(Kt - 1, i, o);
        break;
      case 2:
        l[o] += Mu(s);
        break;
      case 4:
        if (s === 44) {
          l[++o] = Yn() === 58 ? "&\f" : "", i[o] = l[o].length;
          break;
        }
      // fallthrough
      default:
        l[o] += qu(s);
    }
  while (s = on());
  return l;
}, ES = function(l, i) {
  return d0(CS(f0(l), i));
}, Xg = /* @__PURE__ */ new WeakMap(), TS = function(l) {
  if (!(l.type !== "rule" || !l.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  l.length < 1)) {
    for (var i = l.value, o = l.parent, s = l.column === o.column && l.line === o.line; o.type !== "rule"; )
      if (o = o.parent, !o) return;
    if (!(l.props.length === 1 && i.charCodeAt(0) !== 58 && !Xg.get(o)) && !s) {
      Xg.set(l, !0);
      for (var f = [], d = ES(i, f), p = o.props, h = 0, g = 0; h < d.length; h++)
        for (var y = 0; y < p.length; y++, g++)
          l.props[g] = f[h] ? d[h].replace(/&\f/g, p[y]) : p[y] + " " + d[h];
    }
  }
}, RS = function(l) {
  if (l.type === "decl") {
    var i = l.value;
    // charcode for l
    i.charCodeAt(0) === 108 && // charcode for b
    i.charCodeAt(2) === 98 && (l.return = "", l.value = "");
  }
};
function h0(n, l) {
  switch (oS(n, l)) {
    // color-adjust
    case 5103:
      return _e + "print-" + n + n;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return _e + n + n;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return _e + n + Bu + n + Nt + n + n;
    // flex, flex-direction
    case 6828:
    case 4268:
      return _e + n + Nt + n + n;
    // order
    case 6165:
      return _e + n + Nt + "flex-" + n + n;
    // align-items
    case 5187:
      return _e + n + Ne(n, /(\w+).+(:[^]+)/, _e + "box-$1$2" + Nt + "flex-$1$2") + n;
    // align-self
    case 5443:
      return _e + n + Nt + "flex-item-" + Ne(n, /flex-|-self/, "") + n;
    // align-content
    case 4675:
      return _e + n + Nt + "flex-line-pack" + Ne(n, /align-content|flex-|-self/, "") + n;
    // flex-shrink
    case 5548:
      return _e + n + Nt + Ne(n, "shrink", "negative") + n;
    // flex-basis
    case 5292:
      return _e + n + Nt + Ne(n, "basis", "preferred-size") + n;
    // flex-grow
    case 6060:
      return _e + "box-" + Ne(n, "-grow", "") + _e + n + Nt + Ne(n, "grow", "positive") + n;
    // transition
    case 4554:
      return _e + Ne(n, /([^-])(transform)/g, "$1" + _e + "$2") + n;
    // cursor
    case 6187:
      return Ne(Ne(Ne(n, /(zoom-|grab)/, _e + "$1"), /(image-set)/, _e + "$1"), n, "") + n;
    // background, background-image
    case 5495:
    case 3959:
      return Ne(n, /(image-set\([^]*)/, _e + "$1$`$1");
    // justify-content
    case 4968:
      return Ne(Ne(n, /(.+:)(flex-)?(.*)/, _e + "box-pack:$3" + Nt + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + _e + n + n;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return Ne(n, /(.+)-inline(.+)/, _e + "$1$2") + n;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (kn(n) - 1 - l > 6) switch (Ot(n, l + 1)) {
        // (m)ax-content, (m)in-content
        case 109:
          if (Ot(n, l + 4) !== 45) break;
        // (f)ill-available, (f)it-content
        case 102:
          return Ne(n, /(.+:)(.+)-([^]+)/, "$1" + _e + "$2-$3$1" + Bu + (Ot(n, l + 3) == 108 ? "$3" : "$2-$3")) + n;
        // (s)tretch
        case 115:
          return ~Kf(n, "stretch") ? h0(Ne(n, "stretch", "fill-available"), l) + n : n;
      }
      break;
    // position: sticky
    case 4949:
      if (Ot(n, l + 1) !== 115) break;
    // display: (flex|inline-flex)
    case 6444:
      switch (Ot(n, kn(n) - 3 - (~Kf(n, "!important") && 10))) {
        // stic(k)y
        case 107:
          return Ne(n, ":", ":" + _e) + n;
        // (inline-)?fl(e)x
        case 101:
          return Ne(n, /(.+:)([^;!]+)(;|!.+)?/, "$1" + _e + (Ot(n, 14) === 45 ? "inline-" : "") + "box$3$1" + _e + "$2$3$1" + Nt + "$2box$3") + n;
      }
      break;
    // writing-mode
    case 5936:
      switch (Ot(n, l + 11)) {
        // vertical-l(r)
        case 114:
          return _e + n + Nt + Ne(n, /[svh]\w+-[tblr]{2}/, "tb") + n;
        // vertical-r(l)
        case 108:
          return _e + n + Nt + Ne(n, /[svh]\w+-[tblr]{2}/, "tb-rl") + n;
        // horizontal(-)tb
        case 45:
          return _e + n + Nt + Ne(n, /[svh]\w+-[tblr]{2}/, "lr") + n;
      }
      return _e + n + Nt + n + n;
  }
  return n;
}
var AS = function(l, i, o, s) {
  if (l.length > -1 && !l.return) switch (l.type) {
    case dd:
      l.return = h0(l.value, l.length);
      break;
    case u0:
      return yr([Ei(l, {
        value: Ne(l.value, "@", "@" + _e)
      })], s);
    case fd:
      if (l.length) return sS(l.props, function(f) {
        switch (uS(f, /(::plac\w+|:read-\w+)/)) {
          // :read-(only|write)
          case ":read-only":
          case ":read-write":
            return yr([Ei(l, {
              props: [Ne(f, /:(read-\w+)/, ":" + Bu + "$1")]
            })], s);
          // :placeholder
          case "::placeholder":
            return yr([Ei(l, {
              props: [Ne(f, /:(plac\w+)/, ":" + _e + "input-$1")]
            }), Ei(l, {
              props: [Ne(f, /:(plac\w+)/, ":" + Bu + "$1")]
            }), Ei(l, {
              props: [Ne(f, /:(plac\w+)/, Nt + "input-$1")]
            })], s);
        }
        return "";
      });
  }
}, MS = [AS], m0 = function(l) {
  var i = l.key;
  if (i === "css") {
    var o = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(o, function(C) {
      var M = C.getAttribute("data-emotion");
      M.indexOf(" ") !== -1 && (document.head.appendChild(C), C.setAttribute("data-s", ""));
    });
  }
  var s = l.stylisPlugins || MS, f = {}, d, p = [];
  d = l.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + i + ' "]'),
    function(C) {
      for (var M = C.getAttribute("data-emotion").split(" "), _ = 1; _ < M.length; _++)
        f[M[_]] = !0;
      p.push(C);
    }
  );
  var h, g = [TS, RS];
  {
    var y, b = [vS, SS(function(C) {
      y.insert(C);
    })], E = bS(g.concat(s, b)), R = function(M) {
      return yr(gS(M), E);
    };
    h = function(M, _, V, N) {
      y = V, R(M ? M + "{" + _.styles + "}" : _.styles), N && (T.inserted[_.name] = !0);
    };
  }
  var T = {
    key: i,
    sheet: new i0({
      key: i,
      container: d,
      nonce: l.nonce,
      speedy: l.speedy,
      prepend: l.prepend,
      insertionPoint: l.insertionPoint
    }),
    nonce: l.nonce,
    inserted: f,
    registered: {},
    insert: h
  };
  return T.sheet.hydrate(p), T;
}, Ef = { exports: {} }, Be = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qg;
function OS() {
  if (Qg) return Be;
  Qg = 1;
  var n = typeof Symbol == "function" && Symbol.for, l = n ? Symbol.for("react.element") : 60103, i = n ? Symbol.for("react.portal") : 60106, o = n ? Symbol.for("react.fragment") : 60107, s = n ? Symbol.for("react.strict_mode") : 60108, f = n ? Symbol.for("react.profiler") : 60114, d = n ? Symbol.for("react.provider") : 60109, p = n ? Symbol.for("react.context") : 60110, h = n ? Symbol.for("react.async_mode") : 60111, g = n ? Symbol.for("react.concurrent_mode") : 60111, y = n ? Symbol.for("react.forward_ref") : 60112, b = n ? Symbol.for("react.suspense") : 60113, E = n ? Symbol.for("react.suspense_list") : 60120, R = n ? Symbol.for("react.memo") : 60115, T = n ? Symbol.for("react.lazy") : 60116, C = n ? Symbol.for("react.block") : 60121, M = n ? Symbol.for("react.fundamental") : 60117, _ = n ? Symbol.for("react.responder") : 60118, V = n ? Symbol.for("react.scope") : 60119;
  function N(w) {
    if (typeof w == "object" && w !== null) {
      var G = w.$$typeof;
      switch (G) {
        case l:
          switch (w = w.type, w) {
            case h:
            case g:
            case o:
            case f:
            case s:
            case b:
              return w;
            default:
              switch (w = w && w.$$typeof, w) {
                case p:
                case y:
                case T:
                case R:
                case d:
                  return w;
                default:
                  return G;
              }
          }
        case i:
          return G;
      }
    }
  }
  function B(w) {
    return N(w) === g;
  }
  return Be.AsyncMode = h, Be.ConcurrentMode = g, Be.ContextConsumer = p, Be.ContextProvider = d, Be.Element = l, Be.ForwardRef = y, Be.Fragment = o, Be.Lazy = T, Be.Memo = R, Be.Portal = i, Be.Profiler = f, Be.StrictMode = s, Be.Suspense = b, Be.isAsyncMode = function(w) {
    return B(w) || N(w) === h;
  }, Be.isConcurrentMode = B, Be.isContextConsumer = function(w) {
    return N(w) === p;
  }, Be.isContextProvider = function(w) {
    return N(w) === d;
  }, Be.isElement = function(w) {
    return typeof w == "object" && w !== null && w.$$typeof === l;
  }, Be.isForwardRef = function(w) {
    return N(w) === y;
  }, Be.isFragment = function(w) {
    return N(w) === o;
  }, Be.isLazy = function(w) {
    return N(w) === T;
  }, Be.isMemo = function(w) {
    return N(w) === R;
  }, Be.isPortal = function(w) {
    return N(w) === i;
  }, Be.isProfiler = function(w) {
    return N(w) === f;
  }, Be.isStrictMode = function(w) {
    return N(w) === s;
  }, Be.isSuspense = function(w) {
    return N(w) === b;
  }, Be.isValidElementType = function(w) {
    return typeof w == "string" || typeof w == "function" || w === o || w === g || w === f || w === s || w === b || w === E || typeof w == "object" && w !== null && (w.$$typeof === T || w.$$typeof === R || w.$$typeof === d || w.$$typeof === p || w.$$typeof === y || w.$$typeof === M || w.$$typeof === _ || w.$$typeof === V || w.$$typeof === C);
  }, Be.typeOf = N, Be;
}
var Kg;
function zS() {
  return Kg || (Kg = 1, Ef.exports = OS()), Ef.exports;
}
var Tf, Zg;
function wS() {
  if (Zg) return Tf;
  Zg = 1;
  var n = zS(), l = {
    childContextTypes: !0,
    contextType: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    getDerivedStateFromError: !0,
    getDerivedStateFromProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0
  }, i = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0
  }, o = {
    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
  }, s = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
  }, f = {};
  f[n.ForwardRef] = o, f[n.Memo] = s;
  function d(T) {
    return n.isMemo(T) ? s : f[T.$$typeof] || l;
  }
  var p = Object.defineProperty, h = Object.getOwnPropertyNames, g = Object.getOwnPropertySymbols, y = Object.getOwnPropertyDescriptor, b = Object.getPrototypeOf, E = Object.prototype;
  function R(T, C, M) {
    if (typeof C != "string") {
      if (E) {
        var _ = b(C);
        _ && _ !== E && R(T, _, M);
      }
      var V = h(C);
      g && (V = V.concat(g(C)));
      for (var N = d(T), B = d(C), w = 0; w < V.length; ++w) {
        var G = V[w];
        if (!i[G] && !(M && M[G]) && !(B && B[G]) && !(N && N[G])) {
          var Y = y(C, G);
          try {
            p(T, G, Y);
          } catch {
          }
        }
      }
    }
    return T;
  }
  return Tf = R, Tf;
}
wS();
var DS = !0;
function g0(n, l, i) {
  var o = "";
  return i.split(" ").forEach(function(s) {
    n[s] !== void 0 ? l.push(n[s] + ";") : s && (o += s + " ");
  }), o;
}
var hd = function(l, i, o) {
  var s = l.key + "-" + i.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (o === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  DS === !1) && l.registered[s] === void 0 && (l.registered[s] = i.styles);
}, md = function(l, i, o) {
  hd(l, i, o);
  var s = l.key + "-" + i.name;
  if (l.inserted[i.name] === void 0) {
    var f = i;
    do
      l.insert(i === f ? "." + s : "", f, l.sheet, !0), f = f.next;
    while (f !== void 0);
  }
};
function _S(n) {
  for (var l = 0, i, o = 0, s = n.length; s >= 4; ++o, s -= 4)
    i = n.charCodeAt(o) & 255 | (n.charCodeAt(++o) & 255) << 8 | (n.charCodeAt(++o) & 255) << 16 | (n.charCodeAt(++o) & 255) << 24, i = /* Math.imul(k, m): */
    (i & 65535) * 1540483477 + ((i >>> 16) * 59797 << 16), i ^= /* k >>> r: */
    i >>> 24, l = /* Math.imul(k, m): */
    (i & 65535) * 1540483477 + ((i >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16);
  switch (s) {
    case 3:
      l ^= (n.charCodeAt(o + 2) & 255) << 16;
    case 2:
      l ^= (n.charCodeAt(o + 1) & 255) << 8;
    case 1:
      l ^= n.charCodeAt(o) & 255, l = /* Math.imul(h, m): */
      (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16);
  }
  return l ^= l >>> 13, l = /* Math.imul(h, m): */
  (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16), ((l ^ l >>> 15) >>> 0).toString(36);
}
var NS = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, BS = /[A-Z]|^ms/g, $S = /_EMO_([^_]+?)_([^]*?)_EMO_/g, y0 = function(l) {
  return l.charCodeAt(1) === 45;
}, Jg = function(l) {
  return l != null && typeof l != "boolean";
}, Rf = /* @__PURE__ */ p0(function(n) {
  return y0(n) ? n : n.replace(BS, "-$&").toLowerCase();
}), Pg = function(l, i) {
  switch (l) {
    case "animation":
    case "animationName":
      if (typeof i == "string")
        return i.replace($S, function(o, s, f) {
          return Un = {
            name: s,
            styles: f,
            next: Un
          }, s;
        });
  }
  return NS[l] !== 1 && !y0(l) && typeof i == "number" && i !== 0 ? i + "px" : i;
};
function $i(n, l, i) {
  if (i == null)
    return "";
  var o = i;
  if (o.__emotion_styles !== void 0)
    return o;
  switch (typeof i) {
    case "boolean":
      return "";
    case "object": {
      var s = i;
      if (s.anim === 1)
        return Un = {
          name: s.name,
          styles: s.styles,
          next: Un
        }, s.name;
      var f = i;
      if (f.styles !== void 0) {
        var d = f.next;
        if (d !== void 0)
          for (; d !== void 0; )
            Un = {
              name: d.name,
              styles: d.styles,
              next: Un
            }, d = d.next;
        var p = f.styles + ";";
        return p;
      }
      return jS(n, l, i);
    }
    case "function": {
      if (n !== void 0) {
        var h = Un, g = i(n);
        return Un = h, $i(n, l, g);
      }
      break;
    }
  }
  var y = i;
  if (l == null)
    return y;
  var b = l[y];
  return b !== void 0 ? b : y;
}
function jS(n, l, i) {
  var o = "";
  if (Array.isArray(i))
    for (var s = 0; s < i.length; s++)
      o += $i(n, l, i[s]) + ";";
  else
    for (var f in i) {
      var d = i[f];
      if (typeof d != "object") {
        var p = d;
        l != null && l[p] !== void 0 ? o += f + "{" + l[p] + "}" : Jg(p) && (o += Rf(f) + ":" + Pg(f, p) + ";");
      } else if (Array.isArray(d) && typeof d[0] == "string" && (l == null || l[d[0]] === void 0))
        for (var h = 0; h < d.length; h++)
          Jg(d[h]) && (o += Rf(f) + ":" + Pg(f, d[h]) + ";");
      else {
        var g = $i(n, l, d);
        switch (f) {
          case "animation":
          case "animationName": {
            o += Rf(f) + ":" + g + ";";
            break;
          }
          default:
            o += f + "{" + g + "}";
        }
      }
    }
  return o;
}
var Ig = /label:\s*([^\s;{]+)\s*(;|$)/g, Un;
function Gi(n, l, i) {
  if (n.length === 1 && typeof n[0] == "object" && n[0] !== null && n[0].styles !== void 0)
    return n[0];
  var o = !0, s = "";
  Un = void 0;
  var f = n[0];
  if (f == null || f.raw === void 0)
    o = !1, s += $i(i, l, f);
  else {
    var d = f;
    s += d[0];
  }
  for (var p = 1; p < n.length; p++)
    if (s += $i(i, l, n[p]), o) {
      var h = f;
      s += h[p];
    }
  Ig.lastIndex = 0;
  for (var g = "", y; (y = Ig.exec(s)) !== null; )
    g += "-" + y[1];
  var b = _S(s) + g;
  return {
    name: b,
    styles: s,
    next: Un
  };
}
var kS = function(l) {
  return l();
}, v0 = _u.useInsertionEffect ? _u.useInsertionEffect : !1, b0 = v0 || kS, Fg = v0 || x.useLayoutEffect, S0 = /* @__PURE__ */ x.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ m0({
    key: "css"
  }) : null
), US = S0.Provider, gd = function(l) {
  return /* @__PURE__ */ x.forwardRef(function(i, o) {
    var s = x.useContext(S0);
    return l(i, s, o);
  });
}, Xi = /* @__PURE__ */ x.createContext({}), yd = {}.hasOwnProperty, Jf = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", LS = function(l, i) {
  var o = {};
  for (var s in i)
    yd.call(i, s) && (o[s] = i[s]);
  return o[Jf] = l, o;
}, HS = function(l) {
  var i = l.cache, o = l.serialized, s = l.isStringTag;
  return hd(i, o, s), b0(function() {
    return md(i, o, s);
  }), null;
}, YS = /* @__PURE__ */ gd(function(n, l, i) {
  var o = n.css;
  typeof o == "string" && l.registered[o] !== void 0 && (o = l.registered[o]);
  var s = n[Jf], f = [o], d = "";
  typeof n.className == "string" ? d = g0(l.registered, f, n.className) : n.className != null && (d = n.className + " ");
  var p = Gi(f, void 0, x.useContext(Xi));
  d += l.key + "-" + p.name;
  var h = {};
  for (var g in n)
    yd.call(n, g) && g !== "css" && g !== Jf && (h[g] = n[g]);
  return h.className = d, i && (h.ref = i), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(HS, {
    cache: l,
    serialized: p,
    isStringTag: typeof s == "string"
  }), /* @__PURE__ */ x.createElement(s, h));
}), qS = YS, Wg = function(l, i) {
  var o = arguments;
  if (i == null || !yd.call(i, "css"))
    return x.createElement.apply(void 0, o);
  var s = o.length, f = new Array(s);
  f[0] = qS, f[1] = LS(l, i);
  for (var d = 2; d < s; d++)
    f[d] = o[d];
  return x.createElement.apply(null, f);
};
(function(n) {
  var l;
  l || (l = n.JSX || (n.JSX = {}));
})(Wg || (Wg = {}));
var VS = /* @__PURE__ */ gd(function(n, l) {
  var i = n.styles, o = Gi([i], void 0, x.useContext(Xi)), s = x.useRef();
  return Fg(function() {
    var f = l.key + "-global", d = new l.sheet.constructor({
      key: f,
      nonce: l.sheet.nonce,
      container: l.sheet.container,
      speedy: l.sheet.isSpeedy
    }), p = !1, h = document.querySelector('style[data-emotion="' + f + " " + o.name + '"]');
    return l.sheet.tags.length && (d.before = l.sheet.tags[0]), h !== null && (p = !0, h.setAttribute("data-emotion", f), d.hydrate([h])), s.current = [d, p], function() {
      d.flush();
    };
  }, [l]), Fg(function() {
    var f = s.current, d = f[0], p = f[1];
    if (p) {
      f[1] = !1;
      return;
    }
    if (o.next !== void 0 && md(l, o.next, !0), d.tags.length) {
      var h = d.tags[d.tags.length - 1].nextElementSibling;
      d.before = h, d.flush();
    }
    l.insert("", o, d, !1);
  }, [l, o.name]), null;
});
function vd() {
  for (var n = arguments.length, l = new Array(n), i = 0; i < n; i++)
    l[i] = arguments[i];
  return Gi(l);
}
function Qi() {
  var n = vd.apply(void 0, arguments), l = "animation-" + n.name;
  return {
    name: l,
    styles: "@keyframes " + l + "{" + n.styles + "}",
    anim: 1,
    toString: function() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}
var GS = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, XS = /* @__PURE__ */ p0(
  function(n) {
    return GS.test(n) || n.charCodeAt(0) === 111 && n.charCodeAt(1) === 110 && n.charCodeAt(2) < 91;
  }
  /* Z+1 */
), QS = XS, KS = function(l) {
  return l !== "theme";
}, ey = function(l) {
  return typeof l == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  l.charCodeAt(0) > 96 ? QS : KS;
}, ty = function(l, i, o) {
  var s;
  if (i) {
    var f = i.shouldForwardProp;
    s = l.__emotion_forwardProp && f ? function(d) {
      return l.__emotion_forwardProp(d) && f(d);
    } : f;
  }
  return typeof s != "function" && o && (s = l.__emotion_forwardProp), s;
}, ZS = function(l) {
  var i = l.cache, o = l.serialized, s = l.isStringTag;
  return hd(i, o, s), b0(function() {
    return md(i, o, s);
  }), null;
}, JS = function n(l, i) {
  var o = l.__emotion_real === l, s = o && l.__emotion_base || l, f, d;
  i !== void 0 && (f = i.label, d = i.target);
  var p = ty(l, i, o), h = p || ey(s), g = !h("as");
  return function() {
    var y = arguments, b = o && l.__emotion_styles !== void 0 ? l.__emotion_styles.slice(0) : [];
    if (f !== void 0 && b.push("label:" + f + ";"), y[0] == null || y[0].raw === void 0)
      b.push.apply(b, y);
    else {
      var E = y[0];
      b.push(E[0]);
      for (var R = y.length, T = 1; T < R; T++)
        b.push(y[T], E[T]);
    }
    var C = gd(function(M, _, V) {
      var N = g && M.as || s, B = "", w = [], G = M;
      if (M.theme == null) {
        G = {};
        for (var Y in M)
          G[Y] = M[Y];
        G.theme = x.useContext(Xi);
      }
      typeof M.className == "string" ? B = g0(_.registered, w, M.className) : M.className != null && (B = M.className + " ");
      var W = Gi(b.concat(w), _.registered, G);
      B += _.key + "-" + W.name, d !== void 0 && (B += " " + d);
      var ee = g && p === void 0 ? ey(N) : h, v = {};
      for (var $ in M)
        g && $ === "as" || ee($) && (v[$] = M[$]);
      return v.className = B, V && (v.ref = V), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(ZS, {
        cache: _,
        serialized: W,
        isStringTag: typeof N == "string"
      }), /* @__PURE__ */ x.createElement(N, v));
    });
    return C.displayName = f !== void 0 ? f : "Styled(" + (typeof s == "string" ? s : s.displayName || s.name || "Component") + ")", C.defaultProps = l.defaultProps, C.__emotion_real = C, C.__emotion_base = s, C.__emotion_styles = b, C.__emotion_forwardProp = p, Object.defineProperty(C, "toString", {
      value: function() {
        return "." + d;
      }
    }), C.withComponent = function(M, _) {
      var V = n(M, Nu({}, i, _, {
        shouldForwardProp: ty(C, _, !0)
      }));
      return V.apply(void 0, b);
    }, C;
  };
}, PS = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "big",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "keygen",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "param",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  // SVG
  "circle",
  "clipPath",
  "defs",
  "ellipse",
  "foreignObject",
  "g",
  "image",
  "line",
  "linearGradient",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "text",
  "tspan"
], Pf = JS.bind(null);
PS.forEach(function(n) {
  Pf[n] = Pf(n);
});
const Af = /* @__PURE__ */ new Map(), IS = (n, l) => {
  const i = m0(n);
  return i.sheet = new l({
    key: i.key,
    nonce: i.sheet.nonce,
    container: i.sheet.container,
    speedy: i.sheet.isSpeedy,
    prepend: i.sheet.prepend,
    insertionPoint: i.sheet.insertionPoint
  }), i;
};
let Ga;
if (typeof document == "object" && (Ga = document.querySelector('[name="emotion-insertion-point"]'), !Ga)) {
  Ga = document.createElement("meta"), Ga.setAttribute("name", "emotion-insertion-point"), Ga.setAttribute("content", "");
  const n = document.querySelector("head");
  n && n.prepend(Ga);
}
function FS(n, l) {
  if (n || l) {
    class i extends i0 {
      insert(f, d) {
        return this.key && this.key.endsWith("global") && (this.before = Ga), super.insert(f, d);
      }
    }
    const o = IS({
      key: "css",
      insertionPoint: n ? Ga : void 0
    }, i);
    if (l) {
      const s = o.insert;
      o.insert = (...f) => (f[1].styles.match(/^@layer\s+[^{]*$/) || (f[1].styles = `@layer mui {${f[1].styles}}`), s(...f));
    }
    return o;
  }
}
function WS(n) {
  const {
    injectFirst: l,
    enableCssLayer: i,
    children: o
  } = n, s = x.useMemo(() => {
    const f = `${l}-${i}`;
    if (typeof document == "object" && Af.has(f))
      return Af.get(f);
    const d = FS(l, i);
    return Af.set(f, d), d;
  }, [l, i]);
  return s ? /* @__PURE__ */ j.jsx(US, {
    value: s,
    children: o
  }) : o;
}
function ex(n) {
  return n == null || Object.keys(n).length === 0;
}
function x0(n) {
  const {
    styles: l,
    defaultTheme: i = {}
  } = n, o = typeof l == "function" ? (s) => l(ex(s) ? i : s) : l;
  return /* @__PURE__ */ j.jsx(VS, {
    styles: o
  });
}
/**
 * @mui/styled-engine v6.5.0
 *
 * @license MIT
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function C0(n, l) {
  return Pf(n, l);
}
function tx(n, l) {
  Array.isArray(n.__emotion_styles) && (n.__emotion_styles = l(n.__emotion_styles));
}
const ny = [];
function Xa(n) {
  return ny[0] = n, Gi(ny);
}
var Mf = { exports: {} }, He = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ay;
function nx() {
  if (ay) return He;
  ay = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), g = Symbol.for("react.suspense_list"), y = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), E = Symbol.for("react.view_transition"), R = Symbol.for("react.client.reference");
  function T(C) {
    if (typeof C == "object" && C !== null) {
      var M = C.$$typeof;
      switch (M) {
        case n:
          switch (C = C.type, C) {
            case i:
            case s:
            case o:
            case h:
            case g:
            case E:
              return C;
            default:
              switch (C = C && C.$$typeof, C) {
                case d:
                case p:
                case b:
                case y:
                  return C;
                case f:
                  return C;
                default:
                  return M;
              }
          }
        case l:
          return M;
      }
    }
  }
  return He.ContextConsumer = f, He.ContextProvider = d, He.Element = n, He.ForwardRef = p, He.Fragment = i, He.Lazy = b, He.Memo = y, He.Portal = l, He.Profiler = s, He.StrictMode = o, He.Suspense = h, He.SuspenseList = g, He.isContextConsumer = function(C) {
    return T(C) === f;
  }, He.isContextProvider = function(C) {
    return T(C) === d;
  }, He.isElement = function(C) {
    return typeof C == "object" && C !== null && C.$$typeof === n;
  }, He.isForwardRef = function(C) {
    return T(C) === p;
  }, He.isFragment = function(C) {
    return T(C) === i;
  }, He.isLazy = function(C) {
    return T(C) === b;
  }, He.isMemo = function(C) {
    return T(C) === y;
  }, He.isPortal = function(C) {
    return T(C) === l;
  }, He.isProfiler = function(C) {
    return T(C) === s;
  }, He.isStrictMode = function(C) {
    return T(C) === o;
  }, He.isSuspense = function(C) {
    return T(C) === h;
  }, He.isSuspenseList = function(C) {
    return T(C) === g;
  }, He.isValidElementType = function(C) {
    return typeof C == "string" || typeof C == "function" || C === i || C === s || C === o || C === h || C === g || typeof C == "object" && C !== null && (C.$$typeof === b || C.$$typeof === y || C.$$typeof === d || C.$$typeof === f || C.$$typeof === p || C.$$typeof === R || C.getModuleId !== void 0);
  }, He.typeOf = T, He;
}
var ly;
function ax() {
  return ly || (ly = 1, Mf.exports = /* @__PURE__ */ nx()), Mf.exports;
}
var E0 = /* @__PURE__ */ ax();
function Ln(n) {
  if (typeof n != "object" || n === null)
    return !1;
  const l = Object.getPrototypeOf(n);
  return (l === null || l === Object.prototype || Object.getPrototypeOf(l) === null) && !(Symbol.toStringTag in n) && !(Symbol.iterator in n);
}
function T0(n) {
  if (/* @__PURE__ */ x.isValidElement(n) || E0.isValidElementType(n) || !Ln(n))
    return n;
  const l = {};
  return Object.keys(n).forEach((i) => {
    l[i] = T0(n[i]);
  }), l;
}
function kt(n, l, i = {
  clone: !0
}) {
  const o = i.clone ? {
    ...n
  } : n;
  return Ln(n) && Ln(l) && Object.keys(l).forEach((s) => {
    /* @__PURE__ */ x.isValidElement(l[s]) || E0.isValidElementType(l[s]) ? o[s] = l[s] : Ln(l[s]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(n, s) && Ln(n[s]) ? o[s] = kt(n[s], l[s], i) : i.clone ? o[s] = Ln(l[s]) ? T0(l[s]) : l[s] : o[s] = l[s];
  }), o;
}
const lx = (n) => {
  const l = Object.keys(n).map((i) => ({
    key: i,
    val: n[i]
  })) || [];
  return l.sort((i, o) => i.val - o.val), l.reduce((i, o) => ({
    ...i,
    [o.key]: o.val
  }), {});
};
function R0(n) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: l = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: i = "px",
    step: o = 5,
    ...s
  } = n, f = lx(l), d = Object.keys(f);
  function p(E) {
    return `@media (min-width:${typeof l[E] == "number" ? l[E] : E}${i})`;
  }
  function h(E) {
    return `@media (max-width:${(typeof l[E] == "number" ? l[E] : E) - o / 100}${i})`;
  }
  function g(E, R) {
    const T = d.indexOf(R);
    return `@media (min-width:${typeof l[E] == "number" ? l[E] : E}${i}) and (max-width:${(T !== -1 && typeof l[d[T]] == "number" ? l[d[T]] : R) - o / 100}${i})`;
  }
  function y(E) {
    return d.indexOf(E) + 1 < d.length ? g(E, d[d.indexOf(E) + 1]) : p(E);
  }
  function b(E) {
    const R = d.indexOf(E);
    return R === 0 ? p(d[1]) : R === d.length - 1 ? h(d[R]) : g(E, d[d.indexOf(E) + 1]).replace("@media", "@media not all and");
  }
  return {
    keys: d,
    values: f,
    up: p,
    down: h,
    between: g,
    only: y,
    not: b,
    unit: i,
    ...s
  };
}
function ry(n, l) {
  if (!n.containerQueries)
    return l;
  const i = Object.keys(l).filter((o) => o.startsWith("@container")).sort((o, s) => {
    var d, p;
    const f = /min-width:\s*([0-9.]+)/;
    return +(((d = o.match(f)) == null ? void 0 : d[1]) || 0) - +(((p = s.match(f)) == null ? void 0 : p[1]) || 0);
  });
  return i.length ? i.reduce((o, s) => {
    const f = l[s];
    return delete o[s], o[s] = f, o;
  }, {
    ...l
  }) : l;
}
function rx(n, l) {
  return l === "@" || l.startsWith("@") && (n.some((i) => l.startsWith(`@${i}`)) || !!l.match(/^@\d/));
}
function ix(n, l) {
  const i = l.match(/^@([^/]+)?\/?(.+)?$/);
  if (!i)
    return null;
  const [, o, s] = i, f = Number.isNaN(+o) ? o || 0 : +o;
  return n.containerQueries(s).up(f);
}
function ox(n) {
  const l = (f, d) => f.replace("@media", d ? `@container ${d}` : "@container");
  function i(f, d) {
    f.up = (...p) => l(n.breakpoints.up(...p), d), f.down = (...p) => l(n.breakpoints.down(...p), d), f.between = (...p) => l(n.breakpoints.between(...p), d), f.only = (...p) => l(n.breakpoints.only(...p), d), f.not = (...p) => {
      const h = l(n.breakpoints.not(...p), d);
      return h.includes("not all and") ? h.replace("not all and ", "").replace("min-width:", "width<").replace("max-width:", "width>").replace("and", "or") : h;
    };
  }
  const o = {}, s = (f) => (i(o, f), o);
  return i(s), {
    ...n,
    containerQueries: s
  };
}
const ux = {
  borderRadius: 4
};
function zi(n, l) {
  return l ? kt(n, l, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : n;
}
const Xu = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, iy = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (n) => `@media (min-width:${Xu[n]}px)`
}, sx = {
  containerQueries: (n) => ({
    up: (l) => {
      let i = typeof l == "number" ? l : Xu[l] || l;
      return typeof i == "number" && (i = `${i}px`), n ? `@container ${n} (min-width:${i})` : `@container (min-width:${i})`;
    }
  })
};
function wn(n, l, i) {
  const o = n.theme || {};
  if (Array.isArray(l)) {
    const f = o.breakpoints || iy;
    return l.reduce((d, p, h) => (d[f.up(f.keys[h])] = i(l[h]), d), {});
  }
  if (typeof l == "object") {
    const f = o.breakpoints || iy;
    return Object.keys(l).reduce((d, p) => {
      if (rx(f.keys, p)) {
        const h = ix(o.containerQueries ? o : sx, p);
        h && (d[h] = i(l[p], p));
      } else if (Object.keys(f.values || Xu).includes(p)) {
        const h = f.up(p);
        d[h] = i(l[p], p);
      } else {
        const h = p;
        d[h] = l[h];
      }
      return d;
    }, {});
  }
  return i(l);
}
function A0(n = {}) {
  var i;
  return ((i = n.keys) == null ? void 0 : i.reduce((o, s) => {
    const f = n.up(s);
    return o[f] = {}, o;
  }, {})) || {};
}
function If(n, l) {
  return n.reduce((i, o) => {
    const s = i[o];
    return (!s || Object.keys(s).length === 0) && delete i[o], i;
  }, l);
}
function cx(n, ...l) {
  const i = A0(n), o = [i, ...l].reduce((s, f) => kt(s, f), {});
  return If(Object.keys(i), o);
}
function fx(n, l) {
  if (typeof n != "object")
    return {};
  const i = {}, o = Object.keys(l);
  return Array.isArray(n) ? o.forEach((s, f) => {
    f < n.length && (i[s] = !0);
  }) : o.forEach((s) => {
    n[s] != null && (i[s] = !0);
  }), i;
}
function Of({
  values: n,
  breakpoints: l,
  base: i
}) {
  const o = i || fx(n, l), s = Object.keys(o);
  if (s.length === 0)
    return n;
  let f;
  return s.reduce((d, p, h) => (Array.isArray(n) ? (d[p] = n[h] != null ? n[h] : n[f], f = h) : typeof n == "object" ? (d[p] = n[p] != null ? n[p] : n[f], f = p) : d[p] = n, d), {});
}
function oe(n) {
  if (typeof n != "string")
    throw new Error(xl(7));
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function Qu(n, l, i = !0) {
  if (!l || typeof l != "string")
    return null;
  if (n && n.vars && i) {
    const o = `vars.${l}`.split(".").reduce((s, f) => s && s[f] ? s[f] : null, n);
    if (o != null)
      return o;
  }
  return l.split(".").reduce((o, s) => o && o[s] != null ? o[s] : null, n);
}
function $u(n, l, i, o = i) {
  let s;
  return typeof n == "function" ? s = n(i) : Array.isArray(n) ? s = n[i] || o : s = Qu(n, i) || o, l && (s = l(s, o, n)), s;
}
function it(n) {
  const {
    prop: l,
    cssProperty: i = n.prop,
    themeKey: o,
    transform: s
  } = n, f = (d) => {
    if (d[l] == null)
      return null;
    const p = d[l], h = d.theme, g = Qu(h, o) || {};
    return wn(d, p, (b) => {
      let E = $u(g, s, b);
      return b === E && typeof b == "string" && (E = $u(g, s, `${l}${b === "default" ? "" : oe(b)}`, b)), i === !1 ? E : {
        [i]: E
      };
    });
  };
  return f.propTypes = {}, f.filterProps = [l], f;
}
function dx(n) {
  const l = {};
  return (i) => (l[i] === void 0 && (l[i] = n(i)), l[i]);
}
const px = {
  m: "margin",
  p: "padding"
}, hx = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, oy = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, mx = dx((n) => {
  if (n.length > 2)
    if (oy[n])
      n = oy[n];
    else
      return [n];
  const [l, i] = n.split(""), o = px[l], s = hx[i] || "";
  return Array.isArray(s) ? s.map((f) => o + f) : [o + s];
}), bd = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], Sd = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"];
[...bd, ...Sd];
function Ki(n, l, i, o) {
  const s = Qu(n, l, !0) ?? i;
  return typeof s == "number" || typeof s == "string" ? (f) => typeof f == "string" ? f : typeof s == "string" ? `calc(${f} * ${s})` : s * f : Array.isArray(s) ? (f) => {
    if (typeof f == "string")
      return f;
    const d = Math.abs(f), p = s[d];
    return f >= 0 ? p : typeof p == "number" ? -p : `-${p}`;
  } : typeof s == "function" ? s : () => {
  };
}
function Ku(n) {
  return Ki(n, "spacing", 8);
}
function Cl(n, l) {
  return typeof l == "string" || l == null ? l : n(l);
}
function gx(n, l) {
  return (i) => n.reduce((o, s) => (o[s] = Cl(l, i), o), {});
}
function yx(n, l, i, o) {
  if (!l.includes(i))
    return null;
  const s = mx(i), f = gx(s, o), d = n[i];
  return wn(n, d, f);
}
function M0(n, l) {
  const i = Ku(n.theme);
  return Object.keys(n).map((o) => yx(n, l, o, i)).reduce(zi, {});
}
function et(n) {
  return M0(n, bd);
}
et.propTypes = {};
et.filterProps = bd;
function tt(n) {
  return M0(n, Sd);
}
tt.propTypes = {};
tt.filterProps = Sd;
function xd(n = 8, l = Ku({
  spacing: n
})) {
  if (n.mui)
    return n;
  const i = (...o) => (o.length === 0 ? [1] : o).map((f) => {
    const d = l(f);
    return typeof d == "number" ? `${d}px` : d;
  }).join(" ");
  return i.mui = !0, i;
}
function Zu(...n) {
  const l = n.reduce((o, s) => (s.filterProps.forEach((f) => {
    o[f] = s;
  }), o), {}), i = (o) => Object.keys(o).reduce((s, f) => l[f] ? zi(s, l[f](o)) : s, {});
  return i.propTypes = {}, i.filterProps = n.reduce((o, s) => o.concat(s.filterProps), []), i;
}
function Sn(n) {
  return typeof n != "number" ? n : `${n}px solid`;
}
function xn(n, l) {
  return it({
    prop: n,
    themeKey: "borders",
    transform: l
  });
}
const vx = xn("border", Sn), bx = xn("borderTop", Sn), Sx = xn("borderRight", Sn), xx = xn("borderBottom", Sn), Cx = xn("borderLeft", Sn), Ex = xn("borderColor"), Tx = xn("borderTopColor"), Rx = xn("borderRightColor"), Ax = xn("borderBottomColor"), Mx = xn("borderLeftColor"), Ox = xn("outline", Sn), zx = xn("outlineColor"), Ju = (n) => {
  if (n.borderRadius !== void 0 && n.borderRadius !== null) {
    const l = Ki(n.theme, "shape.borderRadius", 4), i = (o) => ({
      borderRadius: Cl(l, o)
    });
    return wn(n, n.borderRadius, i);
  }
  return null;
};
Ju.propTypes = {};
Ju.filterProps = ["borderRadius"];
Zu(vx, bx, Sx, xx, Cx, Ex, Tx, Rx, Ax, Mx, Ju, Ox, zx);
const Pu = (n) => {
  if (n.gap !== void 0 && n.gap !== null) {
    const l = Ki(n.theme, "spacing", 8), i = (o) => ({
      gap: Cl(l, o)
    });
    return wn(n, n.gap, i);
  }
  return null;
};
Pu.propTypes = {};
Pu.filterProps = ["gap"];
const Iu = (n) => {
  if (n.columnGap !== void 0 && n.columnGap !== null) {
    const l = Ki(n.theme, "spacing", 8), i = (o) => ({
      columnGap: Cl(l, o)
    });
    return wn(n, n.columnGap, i);
  }
  return null;
};
Iu.propTypes = {};
Iu.filterProps = ["columnGap"];
const Fu = (n) => {
  if (n.rowGap !== void 0 && n.rowGap !== null) {
    const l = Ki(n.theme, "spacing", 8), i = (o) => ({
      rowGap: Cl(l, o)
    });
    return wn(n, n.rowGap, i);
  }
  return null;
};
Fu.propTypes = {};
Fu.filterProps = ["rowGap"];
const wx = it({
  prop: "gridColumn"
}), Dx = it({
  prop: "gridRow"
}), _x = it({
  prop: "gridAutoFlow"
}), Nx = it({
  prop: "gridAutoColumns"
}), Bx = it({
  prop: "gridAutoRows"
}), $x = it({
  prop: "gridTemplateColumns"
}), jx = it({
  prop: "gridTemplateRows"
}), kx = it({
  prop: "gridTemplateAreas"
}), Ux = it({
  prop: "gridArea"
});
Zu(Pu, Iu, Fu, wx, Dx, _x, Nx, Bx, $x, jx, kx, Ux);
function vr(n, l) {
  return l === "grey" ? l : n;
}
const Lx = it({
  prop: "color",
  themeKey: "palette",
  transform: vr
}), Hx = it({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: vr
}), Yx = it({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: vr
});
Zu(Lx, Hx, Yx);
function rn(n) {
  return n <= 1 && n !== 0 ? `${n * 100}%` : n;
}
const qx = it({
  prop: "width",
  transform: rn
}), Cd = (n) => {
  if (n.maxWidth !== void 0 && n.maxWidth !== null) {
    const l = (i) => {
      var s, f, d, p, h;
      const o = ((d = (f = (s = n.theme) == null ? void 0 : s.breakpoints) == null ? void 0 : f.values) == null ? void 0 : d[i]) || Xu[i];
      return o ? ((h = (p = n.theme) == null ? void 0 : p.breakpoints) == null ? void 0 : h.unit) !== "px" ? {
        maxWidth: `${o}${n.theme.breakpoints.unit}`
      } : {
        maxWidth: o
      } : {
        maxWidth: rn(i)
      };
    };
    return wn(n, n.maxWidth, l);
  }
  return null;
};
Cd.filterProps = ["maxWidth"];
const Vx = it({
  prop: "minWidth",
  transform: rn
}), Gx = it({
  prop: "height",
  transform: rn
}), Xx = it({
  prop: "maxHeight",
  transform: rn
}), Qx = it({
  prop: "minHeight",
  transform: rn
});
it({
  prop: "size",
  cssProperty: "width",
  transform: rn
});
it({
  prop: "size",
  cssProperty: "height",
  transform: rn
});
const Kx = it({
  prop: "boxSizing"
});
Zu(qx, Cd, Vx, Gx, Xx, Qx, Kx);
const Zi = {
  // borders
  border: {
    themeKey: "borders",
    transform: Sn
  },
  borderTop: {
    themeKey: "borders",
    transform: Sn
  },
  borderRight: {
    themeKey: "borders",
    transform: Sn
  },
  borderBottom: {
    themeKey: "borders",
    transform: Sn
  },
  borderLeft: {
    themeKey: "borders",
    transform: Sn
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: Sn
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: Ju
  },
  // palette
  color: {
    themeKey: "palette",
    transform: vr
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: vr
  },
  backgroundColor: {
    themeKey: "palette",
    transform: vr
  },
  // spacing
  p: {
    style: tt
  },
  pt: {
    style: tt
  },
  pr: {
    style: tt
  },
  pb: {
    style: tt
  },
  pl: {
    style: tt
  },
  px: {
    style: tt
  },
  py: {
    style: tt
  },
  padding: {
    style: tt
  },
  paddingTop: {
    style: tt
  },
  paddingRight: {
    style: tt
  },
  paddingBottom: {
    style: tt
  },
  paddingLeft: {
    style: tt
  },
  paddingX: {
    style: tt
  },
  paddingY: {
    style: tt
  },
  paddingInline: {
    style: tt
  },
  paddingInlineStart: {
    style: tt
  },
  paddingInlineEnd: {
    style: tt
  },
  paddingBlock: {
    style: tt
  },
  paddingBlockStart: {
    style: tt
  },
  paddingBlockEnd: {
    style: tt
  },
  m: {
    style: et
  },
  mt: {
    style: et
  },
  mr: {
    style: et
  },
  mb: {
    style: et
  },
  ml: {
    style: et
  },
  mx: {
    style: et
  },
  my: {
    style: et
  },
  margin: {
    style: et
  },
  marginTop: {
    style: et
  },
  marginRight: {
    style: et
  },
  marginBottom: {
    style: et
  },
  marginLeft: {
    style: et
  },
  marginX: {
    style: et
  },
  marginY: {
    style: et
  },
  marginInline: {
    style: et
  },
  marginInlineStart: {
    style: et
  },
  marginInlineEnd: {
    style: et
  },
  marginBlock: {
    style: et
  },
  marginBlockStart: {
    style: et
  },
  marginBlockEnd: {
    style: et
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (n) => ({
      "@media print": {
        display: n
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: Pu
  },
  rowGap: {
    style: Fu
  },
  columnGap: {
    style: Iu
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: rn
  },
  maxWidth: {
    style: Cd
  },
  minWidth: {
    transform: rn
  },
  height: {
    transform: rn
  },
  maxHeight: {
    transform: rn
  },
  minHeight: {
    transform: rn
  },
  boxSizing: {},
  // typography
  font: {
    themeKey: "font"
  },
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function Zx(...n) {
  const l = n.reduce((o, s) => o.concat(Object.keys(s)), []), i = new Set(l);
  return n.every((o) => i.size === Object.keys(o).length);
}
function Jx(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function Px() {
  function n(i, o, s, f) {
    const d = {
      [i]: o,
      theme: s
    }, p = f[i];
    if (!p)
      return {
        [i]: o
      };
    const {
      cssProperty: h = i,
      themeKey: g,
      transform: y,
      style: b
    } = p;
    if (o == null)
      return null;
    if (g === "typography" && o === "inherit")
      return {
        [i]: o
      };
    const E = Qu(s, g) || {};
    return b ? b(d) : wn(d, o, (T) => {
      let C = $u(E, y, T);
      return T === C && typeof T == "string" && (C = $u(E, y, `${i}${T === "default" ? "" : oe(T)}`, T)), h === !1 ? C : {
        [h]: C
      };
    });
  }
  function l(i) {
    const {
      sx: o,
      theme: s = {},
      nested: f
    } = i || {};
    if (!o)
      return null;
    const d = s.unstable_sxConfig ?? Zi;
    function p(h) {
      let g = h;
      if (typeof h == "function")
        g = h(s);
      else if (typeof h != "object")
        return h;
      if (!g)
        return null;
      const y = A0(s.breakpoints), b = Object.keys(y);
      let E = y;
      return Object.keys(g).forEach((R) => {
        const T = Jx(g[R], s);
        if (T != null)
          if (typeof T == "object")
            if (d[R])
              E = zi(E, n(R, T, s, d));
            else {
              const C = wn({
                theme: s
              }, T, (M) => ({
                [R]: M
              }));
              Zx(C, T) ? E[R] = l({
                sx: T,
                theme: s,
                nested: !0
              }) : E = zi(E, C);
            }
          else
            E = zi(E, n(R, T, s, d));
      }), !f && s.modularCssLayers ? {
        "@layer sx": ry(s, If(b, E))
      } : ry(s, If(b, E));
    }
    return Array.isArray(o) ? o.map(p) : p(o);
  }
  return l;
}
const Qa = Px();
Qa.filterProps = ["sx"];
function Ix(n, l) {
  var o;
  const i = this;
  if (i.vars) {
    if (!((o = i.colorSchemes) != null && o[n]) || typeof i.getColorSchemeSelector != "function")
      return {};
    let s = i.getColorSchemeSelector(n);
    return s === "&" ? l : ((s.includes("data-") || s.includes(".")) && (s = `*:where(${s.replace(/\s*&$/, "")}) &`), {
      [s]: l
    });
  }
  return i.palette.mode === n ? l : {};
}
function Wu(n = {}, ...l) {
  const {
    breakpoints: i = {},
    palette: o = {},
    spacing: s,
    shape: f = {},
    ...d
  } = n, p = R0(i), h = xd(s);
  let g = kt({
    breakpoints: p,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: {
      mode: "light",
      ...o
    },
    spacing: h,
    shape: {
      ...ux,
      ...f
    }
  }, d);
  return g = ox(g), g.applyStyles = Ix, g = l.reduce((y, b) => kt(y, b), g), g.unstable_sxConfig = {
    ...Zi,
    ...d == null ? void 0 : d.unstable_sxConfig
  }, g.unstable_sx = function(b) {
    return Qa({
      sx: b,
      theme: this
    });
  }, g;
}
function Fx(n) {
  return Object.keys(n).length === 0;
}
function es(n = null) {
  const l = x.useContext(Xi);
  return !l || Fx(l) ? n : l;
}
const Wx = Wu();
function ts(n = Wx) {
  return es(n);
}
function zf(n) {
  const l = Xa(n);
  return n !== l && l.styles ? (l.styles.match(/^@layer\s+[^{]*$/) || (l.styles = `@layer global{${l.styles}}`), l) : n;
}
function e2({
  styles: n,
  themeId: l,
  defaultTheme: i = {}
}) {
  const o = ts(i), s = l && o[l] || o;
  let f = typeof n == "function" ? n(s) : n;
  return s.modularCssLayers && (Array.isArray(f) ? f = f.map((d) => zf(typeof d == "function" ? d(s) : d)) : f = zf(f)), /* @__PURE__ */ j.jsx(x0, {
    styles: f
  });
}
const t2 = (n) => {
  var o;
  const l = {
    systemProps: {},
    otherProps: {}
  }, i = ((o = n == null ? void 0 : n.theme) == null ? void 0 : o.unstable_sxConfig) ?? Zi;
  return Object.keys(n).forEach((s) => {
    i[s] ? l.systemProps[s] = n[s] : l.otherProps[s] = n[s];
  }), l;
};
function Ed(n) {
  const {
    sx: l,
    ...i
  } = n, {
    systemProps: o,
    otherProps: s
  } = t2(i);
  let f;
  return Array.isArray(l) ? f = [o, ...l] : typeof l == "function" ? f = (...d) => {
    const p = l(...d);
    return Ln(p) ? {
      ...o,
      ...p
    } : o;
  } : f = {
    ...o,
    ...l
  }, {
    ...s,
    sx: f
  };
}
const uy = (n) => n, n2 = () => {
  let n = uy;
  return {
    configure(l) {
      n = l;
    },
    generate(l) {
      return n(l);
    },
    reset() {
      n = uy;
    }
  };
}, O0 = n2();
function z0(n) {
  var l, i, o = "";
  if (typeof n == "string" || typeof n == "number") o += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (l = 0; l < s; l++) n[l] && (i = z0(n[l])) && (o && (o += " "), o += i);
  } else for (i in n) n[i] && (o && (o += " "), o += i);
  return o;
}
function be() {
  for (var n, l, i = 0, o = "", s = arguments.length; i < s; i++) (n = arguments[i]) && (l = z0(n)) && (o && (o += " "), o += l);
  return o;
}
function a2(n = {}) {
  const {
    themeId: l,
    defaultTheme: i,
    defaultClassName: o = "MuiBox-root",
    generateClassName: s
  } = n, f = C0("div", {
    shouldForwardProp: (p) => p !== "theme" && p !== "sx" && p !== "as"
  })(Qa);
  return /* @__PURE__ */ x.forwardRef(function(h, g) {
    const y = ts(i), {
      className: b,
      component: E = "div",
      ...R
    } = Ed(h);
    return /* @__PURE__ */ j.jsx(f, {
      as: E,
      ref: g,
      className: be(b, s ? s(o) : o),
      theme: l && y[l] || y,
      ...R
    });
  });
}
const l2 = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function gt(n, l, i = "Mui") {
  const o = l2[l];
  return o ? `${i}-${o}` : `${O0.generate(n)}-${l}`;
}
function yt(n, l, i = "Mui") {
  const o = {};
  return l.forEach((s) => {
    o[s] = gt(n, s, i);
  }), o;
}
function w0(n) {
  const {
    variants: l,
    ...i
  } = n, o = {
    variants: l,
    style: Xa(i),
    isProcessed: !0
  };
  return o.style === i || l && l.forEach((s) => {
    typeof s.style != "function" && (s.style = Xa(s.style));
  }), o;
}
const r2 = Wu();
function wf(n) {
  return n !== "ownerState" && n !== "theme" && n !== "sx" && n !== "as";
}
function bl(n, l) {
  return l && n && typeof n == "object" && n.styles && !n.styles.startsWith("@layer") && (n.styles = `@layer ${l}{${String(n.styles)}}`), n;
}
function i2(n) {
  return n ? (l, i) => i[n] : null;
}
function o2(n, l, i) {
  n.theme = s2(n.theme) ? i : n.theme[l] || n.theme;
}
function zu(n, l, i) {
  const o = typeof l == "function" ? l(n) : l;
  if (Array.isArray(o))
    return o.flatMap((s) => zu(n, s, i));
  if (Array.isArray(o == null ? void 0 : o.variants)) {
    let s;
    if (o.isProcessed)
      s = i ? bl(o.style, i) : o.style;
    else {
      const {
        variants: f,
        ...d
      } = o;
      s = i ? bl(Xa(d), i) : d;
    }
    return D0(n, o.variants, [s], i);
  }
  return o != null && o.isProcessed ? i ? bl(Xa(o.style), i) : o.style : i ? bl(Xa(o), i) : o;
}
function D0(n, l, i = [], o = void 0) {
  var f;
  let s;
  e: for (let d = 0; d < l.length; d += 1) {
    const p = l[d];
    if (typeof p.props == "function") {
      if (s ?? (s = {
        ...n,
        ...n.ownerState,
        ownerState: n.ownerState
      }), !p.props(s))
        continue;
    } else
      for (const h in p.props)
        if (n[h] !== p.props[h] && ((f = n.ownerState) == null ? void 0 : f[h]) !== p.props[h])
          continue e;
    typeof p.style == "function" ? (s ?? (s = {
      ...n,
      ...n.ownerState,
      ownerState: n.ownerState
    }), i.push(o ? bl(Xa(p.style(s)), o) : p.style(s))) : i.push(o ? bl(Xa(p.style), o) : p.style);
  }
  return i;
}
function _0(n = {}) {
  const {
    themeId: l,
    defaultTheme: i = r2,
    rootShouldForwardProp: o = wf,
    slotShouldForwardProp: s = wf
  } = n;
  function f(p) {
    o2(p, l, i);
  }
  return (p, h = {}) => {
    tx(p, (G) => G.filter((Y) => Y !== Qa));
    const {
      name: g,
      slot: y,
      skipVariantsResolver: b,
      skipSx: E,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: R = i2(f2(y)),
      ...T
    } = h, C = g && g.startsWith("Mui") || y ? "components" : "custom", M = b !== void 0 ? b : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      y && y !== "Root" && y !== "root" || !1
    ), _ = E || !1;
    let V = wf;
    y === "Root" || y === "root" ? V = o : y ? V = s : c2(p) && (V = void 0);
    const N = C0(p, {
      shouldForwardProp: V,
      label: u2(),
      ...T
    }), B = (G) => {
      if (G.__emotion_real === G)
        return G;
      if (typeof G == "function")
        return function(W) {
          return zu(W, G, W.theme.modularCssLayers ? C : void 0);
        };
      if (Ln(G)) {
        const Y = w0(G);
        return function(ee) {
          return Y.variants ? zu(ee, Y, ee.theme.modularCssLayers ? C : void 0) : ee.theme.modularCssLayers ? bl(Y.style, C) : Y.style;
        };
      }
      return G;
    }, w = (...G) => {
      const Y = [], W = G.map(B), ee = [];
      if (Y.push(f), g && R && ee.push(function(P) {
        var K, ne;
        const te = (ne = (K = P.theme.components) == null ? void 0 : K[g]) == null ? void 0 : ne.styleOverrides;
        if (!te)
          return null;
        const z = {};
        for (const le in te)
          z[le] = zu(P, te[le], P.theme.modularCssLayers ? "theme" : void 0);
        return R(P, z);
      }), g && !M && ee.push(function(P) {
        var z, K;
        const ae = P.theme, te = (K = (z = ae == null ? void 0 : ae.components) == null ? void 0 : z[g]) == null ? void 0 : K.variants;
        return te ? D0(P, te, [], P.theme.modularCssLayers ? "theme" : void 0) : null;
      }), _ || ee.push(Qa), Array.isArray(W[0])) {
        const H = W.shift(), P = new Array(Y.length).fill(""), ae = new Array(ee.length).fill("");
        let te;
        te = [...P, ...H, ...ae], te.raw = [...P, ...H.raw, ...ae], Y.unshift(te);
      }
      const v = [...Y, ...W, ...ee], $ = N(...v);
      return p.muiName && ($.muiName = p.muiName), $;
    };
    return N.withConfig && (w.withConfig = N.withConfig), w;
  };
}
function u2(n, l) {
  return void 0;
}
function s2(n) {
  for (const l in n)
    return !1;
  return !0;
}
function c2(n) {
  return typeof n == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  n.charCodeAt(0) > 96;
}
function f2(n) {
  return n && n.charAt(0).toLowerCase() + n.slice(1);
}
const d2 = _0();
function ji(n, l) {
  const i = {
    ...l
  };
  for (const o in n)
    if (Object.prototype.hasOwnProperty.call(n, o)) {
      const s = o;
      if (s === "components" || s === "slots")
        i[s] = {
          ...n[s],
          ...i[s]
        };
      else if (s === "componentsProps" || s === "slotProps") {
        const f = n[s], d = l[s];
        if (!d)
          i[s] = f || {};
        else if (!f)
          i[s] = d;
        else {
          i[s] = {
            ...d
          };
          for (const p in f)
            if (Object.prototype.hasOwnProperty.call(f, p)) {
              const h = p;
              i[s][h] = ji(f[h], d[h]);
            }
        }
      } else i[s] === void 0 && (i[s] = n[s]);
    }
  return i;
}
function N0(n) {
  const {
    theme: l,
    name: i,
    props: o
  } = n;
  return !l || !l.components || !l.components[i] || !l.components[i].defaultProps ? o : ji(l.components[i].defaultProps, o);
}
function p2({
  props: n,
  name: l,
  defaultTheme: i,
  themeId: o
}) {
  let s = ts(i);
  return o && (s = s[o] || s), N0({
    theme: s,
    name: l,
    props: n
  });
}
const Cr = typeof window < "u" ? x.useLayoutEffect : x.useEffect;
function h2(n, l, i, o, s) {
  const [f, d] = x.useState(() => s && i ? i(n).matches : o ? o(n).matches : l);
  return Cr(() => {
    if (!i)
      return;
    const p = i(n), h = () => {
      d(p.matches);
    };
    return h(), p.addEventListener("change", h), () => {
      p.removeEventListener("change", h);
    };
  }, [n, i]), f;
}
const m2 = {
  ..._u
}, B0 = m2.useSyncExternalStore;
function g2(n, l, i, o, s) {
  const f = x.useCallback(() => l, [l]), d = x.useMemo(() => {
    if (s && i)
      return () => i(n).matches;
    if (o !== null) {
      const {
        matches: y
      } = o(n);
      return () => y;
    }
    return f;
  }, [f, n, o, s, i]), [p, h] = x.useMemo(() => {
    if (i === null)
      return [f, () => () => {
      }];
    const y = i(n);
    return [() => y.matches, (b) => (y.addEventListener("change", b), () => {
      y.removeEventListener("change", b);
    })];
  }, [f, i, n]);
  return B0(h, p, d);
}
function $0(n = {}) {
  const {
    themeId: l
  } = n;
  return function(o, s = {}) {
    let f = es();
    f && l && (f = f[l] || f);
    const d = typeof window < "u" && typeof window.matchMedia < "u", {
      defaultMatches: p = !1,
      matchMedia: h = d ? window.matchMedia : null,
      ssrMatchMedia: g = null,
      noSsr: y = !1
    } = N0({
      name: "MuiUseMediaQuery",
      props: s,
      theme: f
    });
    let b = typeof o == "function" ? o(f) : o;
    return b = b.replace(/^@media( ?)/m, ""), b.includes("print") && console.warn(["MUI: You have provided a `print` query to the `useMediaQuery` hook.", "Using the print media query to modify print styles can lead to unexpected results.", "Consider using the `displayPrint` field in the `sx` prop instead.", "More information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print."].join(`
`)), (B0 !== void 0 ? g2 : h2)(b, p, h, g, y);
  };
}
$0();
function y2(n, l = Number.MIN_SAFE_INTEGER, i = Number.MAX_SAFE_INTEGER) {
  return Math.max(l, Math.min(n, i));
}
function Td(n, l = 0, i = 1) {
  return y2(n, l, i);
}
function v2(n) {
  n = n.slice(1);
  const l = new RegExp(`.{1,${n.length >= 6 ? 2 : 1}}`, "g");
  let i = n.match(l);
  return i && i[0].length === 1 && (i = i.map((o) => o + o)), i ? `rgb${i.length === 4 ? "a" : ""}(${i.map((o, s) => s < 3 ? parseInt(o, 16) : Math.round(parseInt(o, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function Ka(n) {
  if (n.type)
    return n;
  if (n.charAt(0) === "#")
    return Ka(v2(n));
  const l = n.indexOf("("), i = n.substring(0, l);
  if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(i))
    throw new Error(xl(9, n));
  let o = n.substring(l + 1, n.length - 1), s;
  if (i === "color") {
    if (o = o.split(" "), s = o.shift(), o.length === 4 && o[3].charAt(0) === "/" && (o[3] = o[3].slice(1)), !["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].includes(s))
      throw new Error(xl(10, s));
  } else
    o = o.split(",");
  return o = o.map((f) => parseFloat(f)), {
    type: i,
    values: o,
    colorSpace: s
  };
}
const b2 = (n) => {
  const l = Ka(n);
  return l.values.slice(0, 3).map((i, o) => l.type.includes("hsl") && o !== 0 ? `${i}%` : i).join(" ");
}, Ai = (n, l) => {
  try {
    return b2(n);
  } catch {
    return n;
  }
};
function ns(n) {
  const {
    type: l,
    colorSpace: i
  } = n;
  let {
    values: o
  } = n;
  return l.includes("rgb") ? o = o.map((s, f) => f < 3 ? parseInt(s, 10) : s) : l.includes("hsl") && (o[1] = `${o[1]}%`, o[2] = `${o[2]}%`), l.includes("color") ? o = `${i} ${o.join(" ")}` : o = `${o.join(", ")}`, `${l}(${o})`;
}
function j0(n) {
  n = Ka(n);
  const {
    values: l
  } = n, i = l[0], o = l[1] / 100, s = l[2] / 100, f = o * Math.min(s, 1 - s), d = (g, y = (g + i / 30) % 12) => s - f * Math.max(Math.min(y - 3, 9 - y, 1), -1);
  let p = "rgb";
  const h = [Math.round(d(0) * 255), Math.round(d(8) * 255), Math.round(d(4) * 255)];
  return n.type === "hsla" && (p += "a", h.push(l[3])), ns({
    type: p,
    values: h
  });
}
function Ff(n) {
  n = Ka(n);
  let l = n.type === "hsl" || n.type === "hsla" ? Ka(j0(n)).values : n.values;
  return l = l.map((i) => (n.type !== "color" && (i /= 255), i <= 0.03928 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)), Number((0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]).toFixed(3));
}
function S2(n, l) {
  const i = Ff(n), o = Ff(l);
  return (Math.max(i, o) + 0.05) / (Math.min(i, o) + 0.05);
}
function rt(n, l) {
  return n = Ka(n), l = Td(l), (n.type === "rgb" || n.type === "hsl") && (n.type += "a"), n.type === "color" ? n.values[3] = `/${l}` : n.values[3] = l, ns(n);
}
function vu(n, l, i) {
  try {
    return rt(n, l);
  } catch {
    return n;
  }
}
function ki(n, l) {
  if (n = Ka(n), l = Td(l), n.type.includes("hsl"))
    n.values[2] *= 1 - l;
  else if (n.type.includes("rgb") || n.type.includes("color"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] *= 1 - l;
  return ns(n);
}
function Ve(n, l, i) {
  try {
    return ki(n, l);
  } catch {
    return n;
  }
}
function Ui(n, l) {
  if (n = Ka(n), l = Td(l), n.type.includes("hsl"))
    n.values[2] += (100 - n.values[2]) * l;
  else if (n.type.includes("rgb"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] += (255 - n.values[i]) * l;
  else if (n.type.includes("color"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] += (1 - n.values[i]) * l;
  return ns(n);
}
function Ge(n, l, i) {
  try {
    return Ui(n, l);
  } catch {
    return n;
  }
}
function x2(n, l = 0.15) {
  return Ff(n) > 0.5 ? ki(n, l) : Ui(n, l);
}
function bu(n, l, i) {
  try {
    return x2(n, l);
  } catch {
    return n;
  }
}
function sy(...n) {
  return n.reduce((l, i) => i == null ? l : function(...s) {
    l.apply(this, s), i.apply(this, s);
  }, () => {
  });
}
function C2(n, l = 166) {
  let i;
  function o(...s) {
    const f = () => {
      n.apply(this, s);
    };
    clearTimeout(i), i = setTimeout(f, l);
  }
  return o.clear = () => {
    clearTimeout(i);
  }, o;
}
function El(n) {
  return n && n.ownerDocument || document;
}
function Er(n) {
  return El(n).defaultView || window;
}
function cy(n, l) {
  typeof n == "function" ? n(l) : n && (n.current = l);
}
let fy = 0;
function E2(n) {
  const [l, i] = x.useState(n), o = n || l;
  return x.useEffect(() => {
    l == null && (fy += 1, i(`mui-${fy}`));
  }, [l]), o;
}
const T2 = {
  ..._u
}, dy = T2.useId;
function Rd(n) {
  if (dy !== void 0) {
    const l = dy();
    return n ?? l;
  }
  return E2(n);
}
function br(n) {
  const l = x.useRef(n);
  return Cr(() => {
    l.current = n;
  }), x.useRef((...i) => (
    // @ts-expect-error hide `this`
    (0, l.current)(...i)
  )).current;
}
function da(...n) {
  const l = x.useRef(void 0), i = x.useCallback((o) => {
    const s = n.map((f) => {
      if (f == null)
        return null;
      if (typeof f == "function") {
        const d = f, p = d(o);
        return typeof p == "function" ? p : () => {
          d(null);
        };
      }
      return f.current = o, () => {
        f.current = null;
      };
    });
    return () => {
      s.forEach((f) => f == null ? void 0 : f());
    };
  }, n);
  return x.useMemo(() => n.every((o) => o == null) ? null : (o) => {
    l.current && (l.current(), l.current = void 0), o != null && (l.current = i(o));
  }, n);
}
const py = {};
function k0(n, l) {
  const i = x.useRef(py);
  return i.current === py && (i.current = n(l)), i;
}
const R2 = [];
function A2(n) {
  x.useEffect(n, R2);
}
class Ad {
  constructor() {
    Si(this, "currentId", null);
    Si(this, "clear", () => {
      this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
    });
    Si(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new Ad();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(l, i) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, i();
    }, l);
  }
}
function M2() {
  const n = k0(Ad.create).current;
  return A2(n.disposeEffect), n;
}
function hy(n) {
  try {
    return n.matches(":focus-visible");
  } catch {
  }
  return !1;
}
function O2(n = window) {
  const l = n.document.documentElement.clientWidth;
  return n.innerWidth - l;
}
const U0 = (n) => {
  const l = x.useRef({});
  return x.useEffect(() => {
    l.current = n;
  }), l.current;
};
function xt(n, l, i = void 0) {
  const o = {};
  for (const s in n) {
    const f = n[s];
    let d = "", p = !0;
    for (let h = 0; h < f.length; h += 1) {
      const g = f[h];
      g && (d += (p === !0 ? "" : " ") + l(g), p = !1, i && i[g] && (d += " " + i[g]));
    }
    o[s] = d;
  }
  return o;
}
function z2(n) {
  return typeof n == "string";
}
function w2(n, l, i) {
  return n === void 0 || z2(n) ? l : {
    ...l,
    ownerState: {
      ...l.ownerState,
      ...i
    }
  };
}
function L0(n, l = []) {
  if (n === void 0)
    return {};
  const i = {};
  return Object.keys(n).filter((o) => o.match(/^on[A-Z]/) && typeof n[o] == "function" && !l.includes(o)).forEach((o) => {
    i[o] = n[o];
  }), i;
}
function my(n) {
  if (n === void 0)
    return {};
  const l = {};
  return Object.keys(n).filter((i) => !(i.match(/^on[A-Z]/) && typeof n[i] == "function")).forEach((i) => {
    l[i] = n[i];
  }), l;
}
function D2(n) {
  const {
    getSlotProps: l,
    additionalProps: i,
    externalSlotProps: o,
    externalForwardedProps: s,
    className: f
  } = n;
  if (!l) {
    const R = be(i == null ? void 0 : i.className, f, s == null ? void 0 : s.className, o == null ? void 0 : o.className), T = {
      ...i == null ? void 0 : i.style,
      ...s == null ? void 0 : s.style,
      ...o == null ? void 0 : o.style
    }, C = {
      ...i,
      ...s,
      ...o
    };
    return R.length > 0 && (C.className = R), Object.keys(T).length > 0 && (C.style = T), {
      props: C,
      internalRef: void 0
    };
  }
  const d = L0({
    ...s,
    ...o
  }), p = my(o), h = my(s), g = l(d), y = be(g == null ? void 0 : g.className, i == null ? void 0 : i.className, f, s == null ? void 0 : s.className, o == null ? void 0 : o.className), b = {
    ...g == null ? void 0 : g.style,
    ...i == null ? void 0 : i.style,
    ...s == null ? void 0 : s.style,
    ...o == null ? void 0 : o.style
  }, E = {
    ...g,
    ...i,
    ...h,
    ...p
  };
  return y.length > 0 && (E.className = y), Object.keys(b).length > 0 && (E.style = b), {
    props: E,
    internalRef: g.ref
  };
}
function _2(n, l, i) {
  return typeof n == "function" ? n(l, i) : n;
}
function as(n) {
  var l;
  return parseInt(x.version, 10) >= 19 ? ((l = n == null ? void 0 : n.props) == null ? void 0 : l.ref) || null : (n == null ? void 0 : n.ref) || null;
}
const H0 = /* @__PURE__ */ x.createContext(null);
function Md() {
  return x.useContext(H0);
}
const N2 = typeof Symbol == "function" && Symbol.for, B2 = N2 ? Symbol.for("mui.nested") : "__THEME_NESTED__";
function $2(n, l) {
  return typeof l == "function" ? l(n) : {
    ...n,
    ...l
  };
}
function j2(n) {
  const {
    children: l,
    theme: i
  } = n, o = Md(), s = x.useMemo(() => {
    const f = o === null ? {
      ...i
    } : $2(o, i);
    return f != null && (f[B2] = o !== null), f;
  }, [i, o]);
  return /* @__PURE__ */ j.jsx(H0.Provider, {
    value: s,
    children: l
  });
}
const Y0 = /* @__PURE__ */ x.createContext();
function k2({
  value: n,
  ...l
}) {
  return /* @__PURE__ */ j.jsx(Y0.Provider, {
    value: n ?? !0,
    ...l
  });
}
const U2 = () => x.useContext(Y0) ?? !1, q0 = /* @__PURE__ */ x.createContext(void 0);
function L2({
  value: n,
  children: l
}) {
  return /* @__PURE__ */ j.jsx(q0.Provider, {
    value: n,
    children: l
  });
}
function H2(n) {
  const {
    theme: l,
    name: i,
    props: o
  } = n;
  if (!l || !l.components || !l.components[i])
    return o;
  const s = l.components[i];
  return s.defaultProps ? ji(s.defaultProps, o) : !s.styleOverrides && !s.variants ? ji(s, o) : o;
}
function Y2({
  props: n,
  name: l
}) {
  const i = x.useContext(q0);
  return H2({
    props: n,
    name: l,
    theme: {
      components: i
    }
  });
}
function q2(n) {
  const l = es(), i = Rd() || "", {
    modularCssLayers: o
  } = n;
  let s = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
  return !o || l !== null ? s = "" : typeof o == "string" ? s = o.replace(/mui(?!\.)/g, s) : s = `@layer ${s};`, Cr(() => {
    var p, h;
    const f = document.querySelector("head");
    if (!f)
      return;
    const d = f.firstChild;
    if (s) {
      if (d && ((p = d.hasAttribute) != null && p.call(d, "data-mui-layer-order")) && d.getAttribute("data-mui-layer-order") === i)
        return;
      const g = document.createElement("style");
      g.setAttribute("data-mui-layer-order", i), g.textContent = s, f.prepend(g);
    } else
      (h = f.querySelector(`style[data-mui-layer-order="${i}"]`)) == null || h.remove();
  }, [s, i]), s ? /* @__PURE__ */ j.jsx(e2, {
    styles: s
  }) : null;
}
const gy = {};
function yy(n, l, i, o = !1) {
  return x.useMemo(() => {
    const s = n && l[n] || l;
    if (typeof i == "function") {
      const f = i(s), d = n ? {
        ...l,
        [n]: f
      } : f;
      return o ? () => d : d;
    }
    return n ? {
      ...l,
      [n]: i
    } : {
      ...l,
      ...i
    };
  }, [n, l, i, o]);
}
function V0(n) {
  const {
    children: l,
    theme: i,
    themeId: o
  } = n, s = es(gy), f = Md() || gy, d = yy(o, s, i), p = yy(o, f, i, !0), h = (o ? d[o] : d).direction === "rtl", g = q2(d);
  return /* @__PURE__ */ j.jsx(j2, {
    theme: p,
    children: /* @__PURE__ */ j.jsx(Xi.Provider, {
      value: d,
      children: /* @__PURE__ */ j.jsx(k2, {
        value: h,
        children: /* @__PURE__ */ j.jsxs(L2, {
          value: o ? d[o].components : d.components,
          children: [g, l]
        })
      })
    })
  });
}
const vy = {
  theme: void 0
};
function V2(n) {
  let l, i;
  return function(s) {
    let f = l;
    return (f === void 0 || s.theme !== i) && (vy.theme = s.theme, f = w0(n(vy)), l = f, i = s.theme), f;
  };
}
const Od = "mode", zd = "color-scheme", G2 = "data-color-scheme";
function X2(n) {
  const {
    defaultMode: l = "system",
    defaultLightColorScheme: i = "light",
    defaultDarkColorScheme: o = "dark",
    modeStorageKey: s = Od,
    colorSchemeStorageKey: f = zd,
    attribute: d = G2,
    colorSchemeNode: p = "document.documentElement",
    nonce: h
  } = n || {};
  let g = "", y = d;
  if (d === "class" && (y = ".%s"), d === "data" && (y = "[data-%s]"), y.startsWith(".")) {
    const E = y.substring(1);
    g += `${p}.classList.remove('${E}'.replace('%s', light), '${E}'.replace('%s', dark));
      ${p}.classList.add('${E}'.replace('%s', colorScheme));`;
  }
  const b = y.match(/\[([^\]]+)\]/);
  if (b) {
    const [E, R] = b[1].split("=");
    R || (g += `${p}.removeAttribute('${E}'.replace('%s', light));
      ${p}.removeAttribute('${E}'.replace('%s', dark));`), g += `
      ${p}.setAttribute('${E}'.replace('%s', colorScheme), ${R ? `${R}.replace('%s', colorScheme)` : '""'});`;
  } else
    g += `${p}.setAttribute('${y}', colorScheme);`;
  return /* @__PURE__ */ j.jsx("script", {
    suppressHydrationWarning: !0,
    nonce: typeof window > "u" ? h : "",
    dangerouslySetInnerHTML: {
      __html: `(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem('${s}') || '${l}';
  const dark = localStorage.getItem('${f}-dark') || '${o}';
  const light = localStorage.getItem('${f}-light') || '${i}';
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${g}
  }
} catch(e){}})();`
    }
  }, "mui-color-scheme-init");
}
function Q2() {
}
const K2 = ({
  key: n,
  storageWindow: l
}) => (!l && typeof window < "u" && (l = window), {
  get(i) {
    if (typeof window > "u")
      return;
    if (!l)
      return i;
    let o;
    try {
      o = l.localStorage.getItem(n);
    } catch {
    }
    return o || i;
  },
  set: (i) => {
    if (l)
      try {
        l.localStorage.setItem(n, i);
      } catch {
      }
  },
  subscribe: (i) => {
    if (!l)
      return Q2;
    const o = (s) => {
      const f = s.newValue;
      s.key === n && i(f);
    };
    return l.addEventListener("storage", o), () => {
      l.removeEventListener("storage", o);
    };
  }
});
function Df() {
}
function by(n) {
  if (typeof window < "u" && typeof window.matchMedia == "function" && n === "system")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function G0(n, l) {
  if (n.mode === "light" || n.mode === "system" && n.systemMode === "light")
    return l("light");
  if (n.mode === "dark" || n.mode === "system" && n.systemMode === "dark")
    return l("dark");
}
function Z2(n) {
  return G0(n, (l) => {
    if (l === "light")
      return n.lightColorScheme;
    if (l === "dark")
      return n.darkColorScheme;
  });
}
function J2(n) {
  const {
    defaultMode: l = "light",
    defaultLightColorScheme: i,
    defaultDarkColorScheme: o,
    supportedColorSchemes: s = [],
    modeStorageKey: f = Od,
    colorSchemeStorageKey: d = zd,
    storageWindow: p = typeof window > "u" ? void 0 : window,
    storageManager: h = K2,
    noSsr: g = !1
  } = n, y = s.join(","), b = s.length > 1, E = x.useMemo(() => h == null ? void 0 : h({
    key: f,
    storageWindow: p
  }), [h, f, p]), R = x.useMemo(() => h == null ? void 0 : h({
    key: `${d}-light`,
    storageWindow: p
  }), [h, d, p]), T = x.useMemo(() => h == null ? void 0 : h({
    key: `${d}-dark`,
    storageWindow: p
  }), [h, d, p]), [C, M] = x.useState(() => {
    const W = (E == null ? void 0 : E.get(l)) || l, ee = (R == null ? void 0 : R.get(i)) || i, v = (T == null ? void 0 : T.get(o)) || o;
    return {
      mode: W,
      systemMode: by(W),
      lightColorScheme: ee,
      darkColorScheme: v
    };
  }), [_, V] = x.useState(g || !b);
  x.useEffect(() => {
    V(!0);
  }, []);
  const N = Z2(C), B = x.useCallback((W) => {
    M((ee) => {
      if (W === ee.mode)
        return ee;
      const v = W ?? l;
      return E == null || E.set(v), {
        ...ee,
        mode: v,
        systemMode: by(v)
      };
    });
  }, [E, l]), w = x.useCallback((W) => {
    W ? typeof W == "string" ? W && !y.includes(W) ? console.error(`\`${W}\` does not exist in \`theme.colorSchemes\`.`) : M((ee) => {
      const v = {
        ...ee
      };
      return G0(ee, ($) => {
        $ === "light" && (R == null || R.set(W), v.lightColorScheme = W), $ === "dark" && (T == null || T.set(W), v.darkColorScheme = W);
      }), v;
    }) : M((ee) => {
      const v = {
        ...ee
      }, $ = W.light === null ? i : W.light, H = W.dark === null ? o : W.dark;
      return $ && (y.includes($) ? (v.lightColorScheme = $, R == null || R.set($)) : console.error(`\`${$}\` does not exist in \`theme.colorSchemes\`.`)), H && (y.includes(H) ? (v.darkColorScheme = H, T == null || T.set(H)) : console.error(`\`${H}\` does not exist in \`theme.colorSchemes\`.`)), v;
    }) : M((ee) => (R == null || R.set(i), T == null || T.set(o), {
      ...ee,
      lightColorScheme: i,
      darkColorScheme: o
    }));
  }, [y, R, T, i, o]), G = x.useCallback((W) => {
    C.mode === "system" && M((ee) => {
      const v = W != null && W.matches ? "dark" : "light";
      return ee.systemMode === v ? ee : {
        ...ee,
        systemMode: v
      };
    });
  }, [C.mode]), Y = x.useRef(G);
  return Y.current = G, x.useEffect(() => {
    if (typeof window.matchMedia != "function" || !b)
      return;
    const W = (...v) => Y.current(...v), ee = window.matchMedia("(prefers-color-scheme: dark)");
    return ee.addListener(W), W(ee), () => {
      ee.removeListener(W);
    };
  }, [b]), x.useEffect(() => {
    if (b) {
      const W = (E == null ? void 0 : E.subscribe(($) => {
        (!$ || ["light", "dark", "system"].includes($)) && B($ || l);
      })) || Df, ee = (R == null ? void 0 : R.subscribe(($) => {
        (!$ || y.match($)) && w({
          light: $
        });
      })) || Df, v = (T == null ? void 0 : T.subscribe(($) => {
        (!$ || y.match($)) && w({
          dark: $
        });
      })) || Df;
      return () => {
        W(), ee(), v();
      };
    }
  }, [w, B, y, l, p, b, E, R, T]), {
    ...C,
    mode: _ ? C.mode : void 0,
    systemMode: _ ? C.systemMode : void 0,
    colorScheme: _ ? N : void 0,
    setMode: B,
    setColorScheme: w
  };
}
const P2 = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function I2(n) {
  const {
    themeId: l,
    /**
     * This `theme` object needs to follow a certain structure to
     * be used correctly by the finel `CssVarsProvider`. It should have a
     * `colorSchemes` key with the light and dark (and any other) palette.
     * It should also ideally have a vars object created using `prepareCssVars`.
     */
    theme: i = {},
    modeStorageKey: o = Od,
    colorSchemeStorageKey: s = zd,
    disableTransitionOnChange: f = !1,
    defaultColorScheme: d,
    resolveTheme: p
  } = n, h = {
    allColorSchemes: [],
    colorScheme: void 0,
    darkColorScheme: void 0,
    lightColorScheme: void 0,
    mode: void 0,
    setColorScheme: () => {
    },
    setMode: () => {
    },
    systemMode: void 0
  }, g = /* @__PURE__ */ x.createContext(void 0), y = () => x.useContext(g) || h, b = {}, E = {};
  function R(_) {
    var zt, Wi, Mr, Or;
    const {
      children: V,
      theme: N,
      modeStorageKey: B = o,
      colorSchemeStorageKey: w = s,
      disableTransitionOnChange: G = f,
      storageManager: Y,
      storageWindow: W = typeof window > "u" ? void 0 : window,
      documentNode: ee = typeof document > "u" ? void 0 : document,
      colorSchemeNode: v = typeof document > "u" ? void 0 : document.documentElement,
      disableNestedContext: $ = !1,
      disableStyleSheetGeneration: H = !1,
      defaultMode: P = "system",
      noSsr: ae
    } = _, te = x.useRef(!1), z = Md(), K = x.useContext(g), ne = !!K && !$, le = x.useMemo(() => N || (typeof i == "function" ? i() : i), [N]), me = le[l], O = me || le, {
      colorSchemes: Q = b,
      components: re = E,
      cssVarPrefix: ie
    } = O, de = Object.keys(Q).filter((ot) => !!Q[ot]).join(","), he = x.useMemo(() => de.split(","), [de]), Ce = typeof d == "string" ? d : d.light, Ie = typeof d == "string" ? d : d.dark, Ye = Q[Ce] && Q[Ie] ? P : ((Wi = (zt = Q[O.defaultColorScheme]) == null ? void 0 : zt.palette) == null ? void 0 : Wi.mode) || ((Mr = O.palette) == null ? void 0 : Mr.mode), {
      mode: En,
      setMode: Ct,
      systemMode: Zt,
      lightColorScheme: Za,
      darkColorScheme: Ut,
      colorScheme: Ja,
      setColorScheme: ga
    } = J2({
      supportedColorSchemes: he,
      defaultLightColorScheme: Ce,
      defaultDarkColorScheme: Ie,
      modeStorageKey: B,
      colorSchemeStorageKey: w,
      defaultMode: Ye,
      storageManager: Y,
      storageWindow: W,
      noSsr: ae
    });
    let Dn = En, nt = Ja;
    ne && (Dn = K.mode, nt = K.colorScheme);
    const Tn = x.useMemo(() => {
      var Ia;
      const ot = nt || O.defaultColorScheme, wt = ((Ia = O.generateThemeVars) == null ? void 0 : Ia.call(O)) || O.vars, Dt = {
        ...O,
        components: re,
        colorSchemes: Q,
        cssVarPrefix: ie,
        vars: wt
      };
      if (typeof Dt.generateSpacing == "function" && (Dt.spacing = Dt.generateSpacing()), ot) {
        const Jt = Q[ot];
        Jt && typeof Jt == "object" && Object.keys(Jt).forEach(($t) => {
          Jt[$t] && typeof Jt[$t] == "object" ? Dt[$t] = {
            ...Dt[$t],
            ...Jt[$t]
          } : Dt[$t] = Jt[$t];
        });
      }
      return p ? p(Dt) : Dt;
    }, [O, nt, re, Q, ie]), un = O.colorSchemeSelector;
    Cr(() => {
      if (nt && v && un && un !== "media") {
        const ot = un;
        let wt = un;
        if (ot === "class" && (wt = ".%s"), ot === "data" && (wt = "[data-%s]"), ot != null && ot.startsWith("data-") && !ot.includes("%s") && (wt = `[${ot}="%s"]`), wt.startsWith("."))
          v.classList.remove(...he.map((Dt) => wt.substring(1).replace("%s", Dt))), v.classList.add(wt.substring(1).replace("%s", nt));
        else {
          const Dt = wt.replace("%s", nt).match(/\[([^\]]+)\]/);
          if (Dt) {
            const [Ia, Jt] = Dt[1].split("=");
            Jt || he.forEach(($t) => {
              v.removeAttribute(Ia.replace(nt, $t));
            }), v.setAttribute(Ia, Jt ? Jt.replace(/"|'/g, "") : "");
          } else
            v.setAttribute(wt, nt);
        }
      }
    }, [nt, un, v, he]), x.useEffect(() => {
      let ot;
      if (G && te.current && ee) {
        const wt = ee.createElement("style");
        wt.appendChild(ee.createTextNode(P2)), ee.head.appendChild(wt), window.getComputedStyle(ee.body), ot = setTimeout(() => {
          ee.head.removeChild(wt);
        }, 1);
      }
      return () => {
        clearTimeout(ot);
      };
    }, [nt, G, ee]), x.useEffect(() => (te.current = !0, () => {
      te.current = !1;
    }), []);
    const Pa = x.useMemo(() => ({
      allColorSchemes: he,
      colorScheme: nt,
      darkColorScheme: Ut,
      lightColorScheme: Za,
      mode: Dn,
      setColorScheme: ga,
      setMode: Ct,
      systemMode: Zt
    }), [he, nt, Ut, Za, Dn, ga, Ct, Zt, Tn.colorSchemeSelector]);
    let ge = !0;
    (H || O.cssVariables === !1 || ne && (z == null ? void 0 : z.cssVarPrefix) === ie) && (ge = !1);
    const Fi = /* @__PURE__ */ j.jsxs(x.Fragment, {
      children: [/* @__PURE__ */ j.jsx(V0, {
        themeId: me ? l : void 0,
        theme: Tn,
        children: V
      }), ge && /* @__PURE__ */ j.jsx(x0, {
        styles: ((Or = Tn.generateStyleSheets) == null ? void 0 : Or.call(Tn)) || []
      })]
    });
    return ne ? Fi : /* @__PURE__ */ j.jsx(g.Provider, {
      value: Pa,
      children: Fi
    });
  }
  const T = typeof d == "string" ? d : d.light, C = typeof d == "string" ? d : d.dark;
  return {
    CssVarsProvider: R,
    useColorScheme: y,
    getInitColorSchemeScript: (_) => X2({
      colorSchemeStorageKey: s,
      defaultLightColorScheme: T,
      defaultDarkColorScheme: C,
      modeStorageKey: o,
      ..._
    })
  };
}
function F2(n = "") {
  function l(...o) {
    if (!o.length)
      return "";
    const s = o[0];
    return typeof s == "string" && !s.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${n ? `${n}-` : ""}${s}${l(...o.slice(1))})` : `, ${s}`;
  }
  return (o, ...s) => `var(--${n ? `${n}-` : ""}${o}${l(...s)})`;
}
const Sy = (n, l, i, o = []) => {
  let s = n;
  l.forEach((f, d) => {
    d === l.length - 1 ? Array.isArray(s) ? s[Number(f)] = i : s && typeof s == "object" && (s[f] = i) : s && typeof s == "object" && (s[f] || (s[f] = o.includes(f) ? [] : {}), s = s[f]);
  });
}, W2 = (n, l, i) => {
  function o(s, f = [], d = []) {
    Object.entries(s).forEach(([p, h]) => {
      (!i || i && !i([...f, p])) && h != null && (typeof h == "object" && Object.keys(h).length > 0 ? o(h, [...f, p], Array.isArray(h) ? [...d, p] : d) : l([...f, p], h, d));
    });
  }
  o(n);
}, eC = (n, l) => typeof l == "number" ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((o) => n.includes(o)) || n[n.length - 1].toLowerCase().includes("opacity") ? l : `${l}px` : l;
function _f(n, l) {
  const {
    prefix: i,
    shouldSkipGeneratingVar: o
  } = l || {}, s = {}, f = {}, d = {};
  return W2(
    n,
    (p, h, g) => {
      if ((typeof h == "string" || typeof h == "number") && (!o || !o(p, h))) {
        const y = `--${i ? `${i}-` : ""}${p.join("-")}`, b = eC(p, h);
        Object.assign(s, {
          [y]: b
        }), Sy(f, p, `var(${y})`, g), Sy(d, p, `var(${y}, ${b})`, g);
      }
    },
    (p) => p[0] === "vars"
    // skip 'vars/*' paths
  ), {
    css: s,
    vars: f,
    varsWithDefaults: d
  };
}
function tC(n, l = {}) {
  const {
    getSelector: i = M,
    disableCssColorScheme: o,
    colorSchemeSelector: s
  } = l, {
    colorSchemes: f = {},
    components: d,
    defaultColorScheme: p = "light",
    ...h
  } = n, {
    vars: g,
    css: y,
    varsWithDefaults: b
  } = _f(h, l);
  let E = b;
  const R = {}, {
    [p]: T,
    ...C
  } = f;
  if (Object.entries(C || {}).forEach(([N, B]) => {
    const {
      vars: w,
      css: G,
      varsWithDefaults: Y
    } = _f(B, l);
    E = kt(E, Y), R[N] = {
      css: G,
      vars: w
    };
  }), T) {
    const {
      css: N,
      vars: B,
      varsWithDefaults: w
    } = _f(T, l);
    E = kt(E, w), R[p] = {
      css: N,
      vars: B
    };
  }
  function M(N, B) {
    var G, Y;
    let w = s;
    if (s === "class" && (w = ".%s"), s === "data" && (w = "[data-%s]"), s != null && s.startsWith("data-") && !s.includes("%s") && (w = `[${s}="%s"]`), N) {
      if (w === "media")
        return n.defaultColorScheme === N ? ":root" : {
          [`@media (prefers-color-scheme: ${((Y = (G = f[N]) == null ? void 0 : G.palette) == null ? void 0 : Y.mode) || N})`]: {
            ":root": B
          }
        };
      if (w)
        return n.defaultColorScheme === N ? `:root, ${w.replace("%s", String(N))}` : w.replace("%s", String(N));
    }
    return ":root";
  }
  return {
    vars: E,
    generateThemeVars: () => {
      let N = {
        ...g
      };
      return Object.entries(R).forEach(([, {
        vars: B
      }]) => {
        N = kt(N, B);
      }), N;
    },
    generateStyleSheets: () => {
      var W, ee;
      const N = [], B = n.defaultColorScheme || "light";
      function w(v, $) {
        Object.keys($).length && N.push(typeof v == "string" ? {
          [v]: {
            ...$
          }
        } : v);
      }
      w(i(void 0, {
        ...y
      }), y);
      const {
        [B]: G,
        ...Y
      } = R;
      if (G) {
        const {
          css: v
        } = G, $ = (ee = (W = f[B]) == null ? void 0 : W.palette) == null ? void 0 : ee.mode, H = !o && $ ? {
          colorScheme: $,
          ...v
        } : {
          ...v
        };
        w(i(B, {
          ...H
        }), H);
      }
      return Object.entries(Y).forEach(([v, {
        css: $
      }]) => {
        var ae, te;
        const H = (te = (ae = f[v]) == null ? void 0 : ae.palette) == null ? void 0 : te.mode, P = !o && H ? {
          colorScheme: H,
          ...$
        } : {
          ...$
        };
        w(i(v, {
          ...P
        }), P);
      }), N;
    }
  };
}
function nC(n) {
  return function(i) {
    return n === "media" ? `@media (prefers-color-scheme: ${i})` : n ? n.startsWith("data-") && !n.includes("%s") ? `[${n}="${i}"] &` : n === "class" ? `.${i} &` : n === "data" ? `[data-${i}] &` : `${n.replace("%s", i)} &` : "&";
  };
}
const aC = Wu(), lC = d2("div", {
  name: "MuiStack",
  slot: "Root",
  overridesResolver: (n, l) => l.root
});
function rC(n) {
  return p2({
    props: n,
    name: "MuiStack",
    defaultTheme: aC
  });
}
function iC(n, l) {
  const i = x.Children.toArray(n).filter(Boolean);
  return i.reduce((o, s, f) => (o.push(s), f < i.length - 1 && o.push(/* @__PURE__ */ x.cloneElement(l, {
    key: `separator-${f}`
  })), o), []);
}
const oC = (n) => ({
  row: "Left",
  "row-reverse": "Right",
  column: "Top",
  "column-reverse": "Bottom"
})[n], uC = ({
  ownerState: n,
  theme: l
}) => {
  let i = {
    display: "flex",
    flexDirection: "column",
    ...wn({
      theme: l
    }, Of({
      values: n.direction,
      breakpoints: l.breakpoints.values
    }), (o) => ({
      flexDirection: o
    }))
  };
  if (n.spacing) {
    const o = Ku(l), s = Object.keys(l.breakpoints.values).reduce((h, g) => ((typeof n.spacing == "object" && n.spacing[g] != null || typeof n.direction == "object" && n.direction[g] != null) && (h[g] = !0), h), {}), f = Of({
      values: n.direction,
      base: s
    }), d = Of({
      values: n.spacing,
      base: s
    });
    typeof f == "object" && Object.keys(f).forEach((h, g, y) => {
      if (!f[h]) {
        const E = g > 0 ? f[y[g - 1]] : "column";
        f[h] = E;
      }
    }), i = kt(i, wn({
      theme: l
    }, d, (h, g) => n.useFlexGap ? {
      gap: Cl(o, h)
    } : {
      // The useFlexGap={false} implement relies on each child to give up control of the margin.
      // We need to reset the margin to avoid double spacing.
      "& > :not(style):not(style)": {
        margin: 0
      },
      "& > :not(style) ~ :not(style)": {
        [`margin${oC(g ? f[g] : n.direction)}`]: Cl(o, h)
      }
    }));
  }
  return i = cx(l.breakpoints, i), i;
};
function sC(n = {}) {
  const {
    // This will allow adding custom styled fn (for example for custom sx style function)
    createStyledComponent: l = lC,
    useThemeProps: i = rC,
    componentName: o = "MuiStack"
  } = n, s = () => xt({
    root: ["root"]
  }, (h) => gt(o, h), {}), f = l(uC);
  return /* @__PURE__ */ x.forwardRef(function(h, g) {
    const y = i(h), b = Ed(y), {
      component: E = "div",
      direction: R = "column",
      spacing: T = 0,
      divider: C,
      children: M,
      className: _,
      useFlexGap: V = !1,
      ...N
    } = b, B = {
      direction: R,
      spacing: T,
      useFlexGap: V
    }, w = s();
    return /* @__PURE__ */ j.jsx(f, {
      as: E,
      ownerState: B,
      ref: g,
      className: be(w.root, _),
      ...N,
      children: C ? iC(M, C) : M
    });
  });
}
function xy(n) {
  const {
    defaultProps: l = {},
    mixins: i = {},
    overrides: o = {},
    palette: s = {},
    props: f = {},
    styleOverrides: d = {},
    ...p
  } = n, h = {
    ...p,
    components: {}
  };
  Object.keys(l).forEach((C) => {
    const M = h.components[C] || {};
    M.defaultProps = l[C], h.components[C] = M;
  }), Object.keys(f).forEach((C) => {
    const M = h.components[C] || {};
    M.defaultProps = f[C], h.components[C] = M;
  }), Object.keys(d).forEach((C) => {
    const M = h.components[C] || {};
    M.styleOverrides = d[C], h.components[C] = M;
  }), Object.keys(o).forEach((C) => {
    const M = h.components[C] || {};
    M.styleOverrides = o[C], h.components[C] = M;
  }), h.spacing = xd(n.spacing);
  const g = R0(n.breakpoints || {}), y = h.spacing;
  h.mixins = {
    gutters: (C = {}) => ({
      paddingLeft: y(2),
      paddingRight: y(2),
      ...C,
      [g.up("sm")]: {
        paddingLeft: y(3),
        paddingRight: y(3),
        ...C[g.up("sm")]
      }
    }),
    ...i
  };
  const {
    type: b,
    mode: E,
    ...R
  } = s, T = E || b || "light";
  return h.palette = {
    // theme.palette.text.hint
    text: {
      hint: T === "dark" ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.38)"
    },
    mode: T,
    type: T,
    ...R
  }, h;
}
function X0() {
  return {
    // The colors used to style the text.
    text: {
      // The most important text.
      primary: "rgba(0, 0, 0, 0.87)",
      // Secondary text.
      secondary: "rgba(0, 0, 0, 0.6)",
      // Disabled text have even lower visual prominence.
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    // The color used to divide different elements.
    divider: "rgba(0, 0, 0, 0.12)",
    // The background colors used to style the surfaces.
    // Consistency between these values is important.
    background: {
      paper: _i.white,
      default: _i.white
    },
    // The colors used to style the action elements.
    action: {
      // The color of an active action like an icon button.
      active: "rgba(0, 0, 0, 0.54)",
      // The color of an hovered action.
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      // The color of a selected action.
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      // The color of a disabled action.
      disabled: "rgba(0, 0, 0, 0.26)",
      // The background color of a disabled action.
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  };
}
const cC = X0();
function Q0() {
  return {
    text: {
      primary: _i.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: _i.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
}
const Cy = Q0();
function Ey(n, l, i, o) {
  const s = o.light || o, f = o.dark || o * 1.5;
  n[l] || (n.hasOwnProperty(i) ? n[l] = n[i] : l === "light" ? n.light = Ui(n.main, s) : l === "dark" && (n.dark = ki(n.main, f)));
}
function fC(n = "light") {
  return n === "dark" ? {
    main: cr[200],
    light: cr[50],
    dark: cr[400]
  } : {
    main: cr[700],
    light: cr[400],
    dark: cr[800]
  };
}
function dC(n = "light") {
  return n === "dark" ? {
    main: sr[200],
    light: sr[50],
    dark: sr[400]
  } : {
    main: sr[500],
    light: sr[300],
    dark: sr[700]
  };
}
function pC(n = "light") {
  return n === "dark" ? {
    main: ur[500],
    light: ur[300],
    dark: ur[700]
  } : {
    main: ur[700],
    light: ur[400],
    dark: ur[800]
  };
}
function hC(n = "light") {
  return n === "dark" ? {
    main: fr[400],
    light: fr[300],
    dark: fr[700]
  } : {
    main: fr[700],
    light: fr[500],
    dark: fr[900]
  };
}
function mC(n = "light") {
  return n === "dark" ? {
    main: dr[400],
    light: dr[300],
    dark: dr[700]
  } : {
    main: dr[800],
    light: dr[500],
    dark: dr[900]
  };
}
function gC(n = "light") {
  return n === "dark" ? {
    main: Ci[400],
    light: Ci[300],
    dark: Ci[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: Ci[500],
    dark: Ci[900]
  };
}
function wd(n) {
  const {
    mode: l = "light",
    contrastThreshold: i = 3,
    tonalOffset: o = 0.2,
    ...s
  } = n, f = n.primary || fC(l), d = n.secondary || dC(l), p = n.error || pC(l), h = n.info || hC(l), g = n.success || mC(l), y = n.warning || gC(l);
  function b(C) {
    return S2(C, Cy.text.primary) >= i ? Cy.text.primary : cC.text.primary;
  }
  const E = ({
    color: C,
    name: M,
    mainShade: _ = 500,
    lightShade: V = 300,
    darkShade: N = 700
  }) => {
    if (C = {
      ...C
    }, !C.main && C[_] && (C.main = C[_]), !C.hasOwnProperty("main"))
      throw new Error(xl(11, M ? ` (${M})` : "", _));
    if (typeof C.main != "string")
      throw new Error(xl(12, M ? ` (${M})` : "", JSON.stringify(C.main)));
    return Ey(C, "light", V, o), Ey(C, "dark", N, o), C.contrastText || (C.contrastText = b(C.main)), C;
  };
  let R;
  return l === "light" ? R = X0() : l === "dark" && (R = Q0()), kt({
    // A collection of common colors.
    common: {
      ..._i
    },
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: l,
    // The colors used to represent primary interface elements for a user.
    primary: E({
      color: f,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: E({
      color: d,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: E({
      color: p,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: E({
      color: y,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: E({
      color: h,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: E({
      color: g,
      name: "success"
    }),
    // The grey colors.
    grey: eS,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: i,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: b,
    // Generate a rich color object.
    augmentColor: E,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: o,
    // The light and dark mode object.
    ...R
  }, s);
}
function yC(n) {
  const l = {};
  return Object.entries(n).forEach((o) => {
    const [s, f] = o;
    typeof f == "object" && (l[s] = `${f.fontStyle ? `${f.fontStyle} ` : ""}${f.fontVariant ? `${f.fontVariant} ` : ""}${f.fontWeight ? `${f.fontWeight} ` : ""}${f.fontStretch ? `${f.fontStretch} ` : ""}${f.fontSize || ""}${f.lineHeight ? `/${f.lineHeight} ` : ""}${f.fontFamily || ""}`);
  }), l;
}
function vC(n, l) {
  return {
    toolbar: {
      minHeight: 56,
      [n.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [n.up("sm")]: {
        minHeight: 64
      }
    },
    ...l
  };
}
function bC(n) {
  return Math.round(n * 1e5) / 1e5;
}
const Ty = {
  textTransform: "uppercase"
}, Ry = '"Roboto", "Helvetica", "Arial", sans-serif';
function K0(n, l) {
  const {
    fontFamily: i = Ry,
    // The default font size of the Material Specification.
    fontSize: o = 14,
    // px
    fontWeightLight: s = 300,
    fontWeightRegular: f = 400,
    fontWeightMedium: d = 500,
    fontWeightBold: p = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: h = 16,
    // Apply the CSS properties to all the variants.
    allVariants: g,
    pxToRem: y,
    ...b
  } = typeof l == "function" ? l(n) : l, E = o / 14, R = y || ((M) => `${M / h * E}rem`), T = (M, _, V, N, B) => ({
    fontFamily: i,
    fontWeight: M,
    fontSize: R(_),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: V,
    // The letter spacing was designed for the Roboto font-family. Using the same letter-spacing
    // across font-families can cause issues with the kerning.
    ...i === Ry ? {
      letterSpacing: `${bC(N / _)}em`
    } : {},
    ...B,
    ...g
  }), C = {
    h1: T(s, 96, 1.167, -1.5),
    h2: T(s, 60, 1.2, -0.5),
    h3: T(f, 48, 1.167, 0),
    h4: T(f, 34, 1.235, 0.25),
    h5: T(f, 24, 1.334, 0),
    h6: T(d, 20, 1.6, 0.15),
    subtitle1: T(f, 16, 1.75, 0.15),
    subtitle2: T(d, 14, 1.57, 0.1),
    body1: T(f, 16, 1.5, 0.15),
    body2: T(f, 14, 1.43, 0.15),
    button: T(d, 14, 1.75, 0.4, Ty),
    caption: T(f, 12, 1.66, 0.4),
    overline: T(f, 12, 2.66, 1, Ty),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return kt({
    htmlFontSize: h,
    pxToRem: R,
    fontFamily: i,
    fontSize: o,
    fontWeightLight: s,
    fontWeightRegular: f,
    fontWeightMedium: d,
    fontWeightBold: p,
    ...C
  }, b, {
    clone: !1
    // No need to clone deep
  });
}
const SC = 0.2, xC = 0.14, CC = 0.12;
function Je(...n) {
  return [`${n[0]}px ${n[1]}px ${n[2]}px ${n[3]}px rgba(0,0,0,${SC})`, `${n[4]}px ${n[5]}px ${n[6]}px ${n[7]}px rgba(0,0,0,${xC})`, `${n[8]}px ${n[9]}px ${n[10]}px ${n[11]}px rgba(0,0,0,${CC})`].join(",");
}
const EC = ["none", Je(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), Je(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), Je(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), Je(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), Je(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), Je(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), Je(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), Je(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), Je(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), Je(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), Je(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), Je(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), Je(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), Je(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), Je(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), Je(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), Je(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), Je(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), Je(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), Je(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), Je(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), Je(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), Je(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), Je(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], TC = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, RC = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function Ay(n) {
  return `${Math.round(n)}ms`;
}
function AC(n) {
  if (!n)
    return 0;
  const l = n / 36;
  return Math.min(Math.round((4 + 15 * l ** 0.25 + l / 5) * 10), 3e3);
}
function MC(n) {
  const l = {
    ...TC,
    ...n.easing
  }, i = {
    ...RC,
    ...n.duration
  };
  return {
    getAutoHeightDuration: AC,
    create: (s = ["all"], f = {}) => {
      const {
        duration: d = i.standard,
        easing: p = l.easeInOut,
        delay: h = 0,
        ...g
      } = f;
      return (Array.isArray(s) ? s : [s]).map((y) => `${y} ${typeof d == "string" ? d : Ay(d)} ${p} ${typeof h == "string" ? h : Ay(h)}`).join(",");
    },
    ...n,
    easing: l,
    duration: i
  };
}
const OC = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
function zC(n) {
  return Ln(n) || typeof n > "u" || typeof n == "string" || typeof n == "boolean" || typeof n == "number" || Array.isArray(n);
}
function Z0(n = {}) {
  const l = {
    ...n
  };
  function i(o) {
    const s = Object.entries(o);
    for (let f = 0; f < s.length; f++) {
      const [d, p] = s[f];
      !zC(p) || d.startsWith("unstable_") ? delete o[d] : Ln(p) && (o[d] = {
        ...p
      }, i(o[d]));
    }
  }
  return i(l), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(l, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function Wf(n = {}, ...l) {
  const {
    breakpoints: i,
    mixins: o = {},
    spacing: s,
    palette: f = {},
    transitions: d = {},
    typography: p = {},
    shape: h,
    ...g
  } = n;
  if (n.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateThemeVars` is the closest identifier for checking that the `options` is a result of `createTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  n.generateThemeVars === void 0)
    throw new Error(xl(20));
  const y = wd(f), b = Wu(n);
  let E = kt(b, {
    mixins: vC(b.breakpoints, o),
    palette: y,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: EC.slice(),
    typography: K0(y, p),
    transitions: MC(d),
    zIndex: {
      ...OC
    }
  });
  return E = kt(E, g), E = l.reduce((R, T) => kt(R, T), E), E.unstable_sxConfig = {
    ...Zi,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, E.unstable_sx = function(T) {
    return Qa({
      sx: T,
      theme: this
    });
  }, E.toRuntimeSource = Z0, E;
}
function ed(n) {
  let l;
  return n < 1 ? l = 5.11916 * n ** 2 : l = 4.5 * Math.log(n + 1) + 2, Math.round(l * 10) / 1e3;
}
const wC = [...Array(25)].map((n, l) => {
  if (l === 0)
    return "none";
  const i = ed(l);
  return `linear-gradient(rgba(255 255 255 / ${i}), rgba(255 255 255 / ${i}))`;
});
function J0(n) {
  return {
    inputPlaceholder: n === "dark" ? 0.5 : 0.42,
    inputUnderline: n === "dark" ? 0.7 : 0.42,
    switchTrackDisabled: n === "dark" ? 0.2 : 0.12,
    switchTrack: n === "dark" ? 0.3 : 0.38
  };
}
function P0(n) {
  return n === "dark" ? wC : [];
}
function DC(n) {
  const {
    palette: l = {
      mode: "light"
    },
    // need to cast to avoid module augmentation test
    opacity: i,
    overlays: o,
    ...s
  } = n, f = wd(l);
  return {
    palette: f,
    opacity: {
      ...J0(f.mode),
      ...i
    },
    overlays: o || P0(f.mode),
    ...s
  };
}
function _C(n) {
  var l;
  return !!n[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!n[0].match(/sxConfig$/) || // ends with sxConfig
  n[0] === "palette" && !!((l = n[1]) != null && l.match(/(mode|contrastThreshold|tonalOffset)/));
}
const NC = (n) => [...[...Array(25)].map((l, i) => `--${n ? `${n}-` : ""}overlays-${i}`), `--${n ? `${n}-` : ""}palette-AppBar-darkBg`, `--${n ? `${n}-` : ""}palette-AppBar-darkColor`], BC = (n) => (l, i) => {
  const o = n.rootSelector || ":root", s = n.colorSchemeSelector;
  let f = s;
  if (s === "class" && (f = ".%s"), s === "data" && (f = "[data-%s]"), s != null && s.startsWith("data-") && !s.includes("%s") && (f = `[${s}="%s"]`), n.defaultColorScheme === l) {
    if (l === "dark") {
      const d = {};
      return NC(n.cssVarPrefix).forEach((p) => {
        d[p] = i[p], delete i[p];
      }), f === "media" ? {
        [o]: i,
        "@media (prefers-color-scheme: dark)": {
          [o]: d
        }
      } : f ? {
        [f.replace("%s", l)]: d,
        [`${o}, ${f.replace("%s", l)}`]: i
      } : {
        [o]: {
          ...i,
          ...d
        }
      };
    }
    if (f && f !== "media")
      return `${o}, ${f.replace("%s", String(l))}`;
  } else if (l) {
    if (f === "media")
      return {
        [`@media (prefers-color-scheme: ${String(l)})`]: {
          [o]: i
        }
      };
    if (f)
      return f.replace("%s", String(l));
  }
  return o;
};
function $C(n, l) {
  l.forEach((i) => {
    n[i] || (n[i] = {});
  });
}
function J(n, l, i) {
  !n[l] && i && (n[l] = i);
}
function Mi(n) {
  return typeof n != "string" || !n.startsWith("hsl") ? n : j0(n);
}
function ca(n, l) {
  `${l}Channel` in n || (n[`${l}Channel`] = Ai(Mi(n[l])));
}
function jC(n) {
  return typeof n == "number" ? `${n}px` : typeof n == "string" || typeof n == "function" || Array.isArray(n) ? n : "8px";
}
const jn = (n) => {
  try {
    return n();
  } catch {
  }
}, kC = (n = "mui") => F2(n);
function Nf(n, l, i, o) {
  if (!l)
    return;
  l = l === !0 ? {} : l;
  const s = o === "dark" ? "dark" : "light";
  if (!i) {
    n[o] = DC({
      ...l,
      palette: {
        mode: s,
        ...l == null ? void 0 : l.palette
      }
    });
    return;
  }
  const {
    palette: f,
    ...d
  } = Wf({
    ...i,
    palette: {
      mode: s,
      ...l == null ? void 0 : l.palette
    }
  });
  return n[o] = {
    ...l,
    palette: f,
    opacity: {
      ...J0(s),
      ...l == null ? void 0 : l.opacity
    },
    overlays: (l == null ? void 0 : l.overlays) || P0(s)
  }, d;
}
function UC(n = {}, ...l) {
  const {
    colorSchemes: i = {
      light: !0
    },
    defaultColorScheme: o,
    disableCssColorScheme: s = !1,
    cssVarPrefix: f = "mui",
    shouldSkipGeneratingVar: d = _C,
    colorSchemeSelector: p = i.light && i.dark ? "media" : void 0,
    rootSelector: h = ":root",
    ...g
  } = n, y = Object.keys(i)[0], b = o || (i.light && y !== "light" ? "light" : y), E = kC(f), {
    [b]: R,
    light: T,
    dark: C,
    ...M
  } = i, _ = {
    ...M
  };
  let V = R;
  if ((b === "dark" && !("dark" in i) || b === "light" && !("light" in i)) && (V = !0), !V)
    throw new Error(xl(21, b));
  const N = Nf(_, V, g, b);
  T && !_.light && Nf(_, T, void 0, "light"), C && !_.dark && Nf(_, C, void 0, "dark");
  let B = {
    defaultColorScheme: b,
    ...N,
    cssVarPrefix: f,
    colorSchemeSelector: p,
    rootSelector: h,
    getCssVar: E,
    colorSchemes: _,
    font: {
      ...yC(N.typography),
      ...N.font
    },
    spacing: jC(g.spacing)
  };
  Object.keys(B.colorSchemes).forEach((ee) => {
    const v = B.colorSchemes[ee].palette, $ = (H) => {
      const P = H.split("-"), ae = P[1], te = P[2];
      return E(H, v[ae][te]);
    };
    if (v.mode === "light" && (J(v.common, "background", "#fff"), J(v.common, "onBackground", "#000")), v.mode === "dark" && (J(v.common, "background", "#000"), J(v.common, "onBackground", "#fff")), $C(v, ["Alert", "AppBar", "Avatar", "Button", "Chip", "FilledInput", "LinearProgress", "Skeleton", "Slider", "SnackbarContent", "SpeedDialAction", "StepConnector", "StepContent", "Switch", "TableCell", "Tooltip"]), v.mode === "light") {
      J(v.Alert, "errorColor", Ve(v.error.light, 0.6)), J(v.Alert, "infoColor", Ve(v.info.light, 0.6)), J(v.Alert, "successColor", Ve(v.success.light, 0.6)), J(v.Alert, "warningColor", Ve(v.warning.light, 0.6)), J(v.Alert, "errorFilledBg", $("palette-error-main")), J(v.Alert, "infoFilledBg", $("palette-info-main")), J(v.Alert, "successFilledBg", $("palette-success-main")), J(v.Alert, "warningFilledBg", $("palette-warning-main")), J(v.Alert, "errorFilledColor", jn(() => v.getContrastText(v.error.main))), J(v.Alert, "infoFilledColor", jn(() => v.getContrastText(v.info.main))), J(v.Alert, "successFilledColor", jn(() => v.getContrastText(v.success.main))), J(v.Alert, "warningFilledColor", jn(() => v.getContrastText(v.warning.main))), J(v.Alert, "errorStandardBg", Ge(v.error.light, 0.9)), J(v.Alert, "infoStandardBg", Ge(v.info.light, 0.9)), J(v.Alert, "successStandardBg", Ge(v.success.light, 0.9)), J(v.Alert, "warningStandardBg", Ge(v.warning.light, 0.9)), J(v.Alert, "errorIconColor", $("palette-error-main")), J(v.Alert, "infoIconColor", $("palette-info-main")), J(v.Alert, "successIconColor", $("palette-success-main")), J(v.Alert, "warningIconColor", $("palette-warning-main")), J(v.AppBar, "defaultBg", $("palette-grey-100")), J(v.Avatar, "defaultBg", $("palette-grey-400")), J(v.Button, "inheritContainedBg", $("palette-grey-300")), J(v.Button, "inheritContainedHoverBg", $("palette-grey-A100")), J(v.Chip, "defaultBorder", $("palette-grey-400")), J(v.Chip, "defaultAvatarColor", $("palette-grey-700")), J(v.Chip, "defaultIconColor", $("palette-grey-700")), J(v.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"), J(v.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"), J(v.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"), J(v.LinearProgress, "primaryBg", Ge(v.primary.main, 0.62)), J(v.LinearProgress, "secondaryBg", Ge(v.secondary.main, 0.62)), J(v.LinearProgress, "errorBg", Ge(v.error.main, 0.62)), J(v.LinearProgress, "infoBg", Ge(v.info.main, 0.62)), J(v.LinearProgress, "successBg", Ge(v.success.main, 0.62)), J(v.LinearProgress, "warningBg", Ge(v.warning.main, 0.62)), J(v.Skeleton, "bg", `rgba(${$("palette-text-primaryChannel")} / 0.11)`), J(v.Slider, "primaryTrack", Ge(v.primary.main, 0.62)), J(v.Slider, "secondaryTrack", Ge(v.secondary.main, 0.62)), J(v.Slider, "errorTrack", Ge(v.error.main, 0.62)), J(v.Slider, "infoTrack", Ge(v.info.main, 0.62)), J(v.Slider, "successTrack", Ge(v.success.main, 0.62)), J(v.Slider, "warningTrack", Ge(v.warning.main, 0.62));
      const H = bu(v.background.default, 0.8);
      J(v.SnackbarContent, "bg", H), J(v.SnackbarContent, "color", jn(() => v.getContrastText(H))), J(v.SpeedDialAction, "fabHoverBg", bu(v.background.paper, 0.15)), J(v.StepConnector, "border", $("palette-grey-400")), J(v.StepContent, "border", $("palette-grey-400")), J(v.Switch, "defaultColor", $("palette-common-white")), J(v.Switch, "defaultDisabledColor", $("palette-grey-100")), J(v.Switch, "primaryDisabledColor", Ge(v.primary.main, 0.62)), J(v.Switch, "secondaryDisabledColor", Ge(v.secondary.main, 0.62)), J(v.Switch, "errorDisabledColor", Ge(v.error.main, 0.62)), J(v.Switch, "infoDisabledColor", Ge(v.info.main, 0.62)), J(v.Switch, "successDisabledColor", Ge(v.success.main, 0.62)), J(v.Switch, "warningDisabledColor", Ge(v.warning.main, 0.62)), J(v.TableCell, "border", Ge(vu(v.divider, 1), 0.88)), J(v.Tooltip, "bg", vu(v.grey[700], 0.92));
    }
    if (v.mode === "dark") {
      J(v.Alert, "errorColor", Ge(v.error.light, 0.6)), J(v.Alert, "infoColor", Ge(v.info.light, 0.6)), J(v.Alert, "successColor", Ge(v.success.light, 0.6)), J(v.Alert, "warningColor", Ge(v.warning.light, 0.6)), J(v.Alert, "errorFilledBg", $("palette-error-dark")), J(v.Alert, "infoFilledBg", $("palette-info-dark")), J(v.Alert, "successFilledBg", $("palette-success-dark")), J(v.Alert, "warningFilledBg", $("palette-warning-dark")), J(v.Alert, "errorFilledColor", jn(() => v.getContrastText(v.error.dark))), J(v.Alert, "infoFilledColor", jn(() => v.getContrastText(v.info.dark))), J(v.Alert, "successFilledColor", jn(() => v.getContrastText(v.success.dark))), J(v.Alert, "warningFilledColor", jn(() => v.getContrastText(v.warning.dark))), J(v.Alert, "errorStandardBg", Ve(v.error.light, 0.9)), J(v.Alert, "infoStandardBg", Ve(v.info.light, 0.9)), J(v.Alert, "successStandardBg", Ve(v.success.light, 0.9)), J(v.Alert, "warningStandardBg", Ve(v.warning.light, 0.9)), J(v.Alert, "errorIconColor", $("palette-error-main")), J(v.Alert, "infoIconColor", $("palette-info-main")), J(v.Alert, "successIconColor", $("palette-success-main")), J(v.Alert, "warningIconColor", $("palette-warning-main")), J(v.AppBar, "defaultBg", $("palette-grey-900")), J(v.AppBar, "darkBg", $("palette-background-paper")), J(v.AppBar, "darkColor", $("palette-text-primary")), J(v.Avatar, "defaultBg", $("palette-grey-600")), J(v.Button, "inheritContainedBg", $("palette-grey-800")), J(v.Button, "inheritContainedHoverBg", $("palette-grey-700")), J(v.Chip, "defaultBorder", $("palette-grey-700")), J(v.Chip, "defaultAvatarColor", $("palette-grey-300")), J(v.Chip, "defaultIconColor", $("palette-grey-300")), J(v.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"), J(v.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"), J(v.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"), J(v.LinearProgress, "primaryBg", Ve(v.primary.main, 0.5)), J(v.LinearProgress, "secondaryBg", Ve(v.secondary.main, 0.5)), J(v.LinearProgress, "errorBg", Ve(v.error.main, 0.5)), J(v.LinearProgress, "infoBg", Ve(v.info.main, 0.5)), J(v.LinearProgress, "successBg", Ve(v.success.main, 0.5)), J(v.LinearProgress, "warningBg", Ve(v.warning.main, 0.5)), J(v.Skeleton, "bg", `rgba(${$("palette-text-primaryChannel")} / 0.13)`), J(v.Slider, "primaryTrack", Ve(v.primary.main, 0.5)), J(v.Slider, "secondaryTrack", Ve(v.secondary.main, 0.5)), J(v.Slider, "errorTrack", Ve(v.error.main, 0.5)), J(v.Slider, "infoTrack", Ve(v.info.main, 0.5)), J(v.Slider, "successTrack", Ve(v.success.main, 0.5)), J(v.Slider, "warningTrack", Ve(v.warning.main, 0.5));
      const H = bu(v.background.default, 0.98);
      J(v.SnackbarContent, "bg", H), J(v.SnackbarContent, "color", jn(() => v.getContrastText(H))), J(v.SpeedDialAction, "fabHoverBg", bu(v.background.paper, 0.15)), J(v.StepConnector, "border", $("palette-grey-600")), J(v.StepContent, "border", $("palette-grey-600")), J(v.Switch, "defaultColor", $("palette-grey-300")), J(v.Switch, "defaultDisabledColor", $("palette-grey-600")), J(v.Switch, "primaryDisabledColor", Ve(v.primary.main, 0.55)), J(v.Switch, "secondaryDisabledColor", Ve(v.secondary.main, 0.55)), J(v.Switch, "errorDisabledColor", Ve(v.error.main, 0.55)), J(v.Switch, "infoDisabledColor", Ve(v.info.main, 0.55)), J(v.Switch, "successDisabledColor", Ve(v.success.main, 0.55)), J(v.Switch, "warningDisabledColor", Ve(v.warning.main, 0.55)), J(v.TableCell, "border", Ve(vu(v.divider, 1), 0.68)), J(v.Tooltip, "bg", vu(v.grey[700], 0.92));
    }
    ca(v.background, "default"), ca(v.background, "paper"), ca(v.common, "background"), ca(v.common, "onBackground"), ca(v, "divider"), Object.keys(v).forEach((H) => {
      const P = v[H];
      H !== "tonalOffset" && P && typeof P == "object" && (P.main && J(v[H], "mainChannel", Ai(Mi(P.main))), P.light && J(v[H], "lightChannel", Ai(Mi(P.light))), P.dark && J(v[H], "darkChannel", Ai(Mi(P.dark))), P.contrastText && J(v[H], "contrastTextChannel", Ai(Mi(P.contrastText))), H === "text" && (ca(v[H], "primary"), ca(v[H], "secondary")), H === "action" && (P.active && ca(v[H], "active"), P.selected && ca(v[H], "selected")));
    });
  }), B = l.reduce((ee, v) => kt(ee, v), B);
  const w = {
    prefix: f,
    disableCssColorScheme: s,
    shouldSkipGeneratingVar: d,
    getSelector: BC(B)
  }, {
    vars: G,
    generateThemeVars: Y,
    generateStyleSheets: W
  } = tC(B, w);
  return B.vars = G, Object.entries(B.colorSchemes[B.defaultColorScheme]).forEach(([ee, v]) => {
    B[ee] = v;
  }), B.generateThemeVars = Y, B.generateStyleSheets = W, B.generateSpacing = function() {
    return xd(g.spacing, Ku(this));
  }, B.getColorSchemeSelector = nC(p), B.spacing = B.generateSpacing(), B.shouldSkipGeneratingVar = d, B.unstable_sxConfig = {
    ...Zi,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, B.unstable_sx = function(v) {
    return Qa({
      sx: v,
      theme: this
    });
  }, B.toRuntimeSource = Z0, B;
}
function My(n, l, i) {
  n.colorSchemes && i && (n.colorSchemes[l] = {
    ...i !== !0 && i,
    palette: wd({
      ...i === !0 ? {} : i.palette,
      mode: l
    })
    // cast type to skip module augmentation test
  });
}
function Li(n = {}, ...l) {
  const {
    palette: i,
    cssVariables: o = !1,
    colorSchemes: s = i ? void 0 : {
      light: !0
    },
    defaultColorScheme: f = i == null ? void 0 : i.mode,
    ...d
  } = n, p = f || "light", h = s == null ? void 0 : s[p], g = {
    ...s,
    ...i ? {
      [p]: {
        ...typeof h != "boolean" && h,
        palette: i
      }
    } : void 0
  };
  if (o === !1) {
    if (!("colorSchemes" in n))
      return Wf(n, ...l);
    let y = i;
    "palette" in n || g[p] && (g[p] !== !0 ? y = g[p].palette : p === "dark" && (y = {
      mode: "dark"
    }));
    const b = Wf({
      ...n,
      palette: y
    }, ...l);
    return b.defaultColorScheme = p, b.colorSchemes = g, b.palette.mode === "light" && (b.colorSchemes.light = {
      ...g.light !== !0 && g.light,
      palette: b.palette
    }, My(b, "dark", g.dark)), b.palette.mode === "dark" && (b.colorSchemes.dark = {
      ...g.dark !== !0 && g.dark,
      palette: b.palette
    }, My(b, "light", g.light)), b;
  }
  return !i && !("light" in g) && p === "light" && (g.light = !0), UC({
    ...d,
    colorSchemes: g,
    defaultColorScheme: p,
    ...typeof o != "boolean" && o
  }, ...l);
}
const I0 = Li();
function ha() {
  const n = ts(I0);
  return n[Hn] || n;
}
function LC(n) {
  return n !== "ownerState" && n !== "theme" && n !== "sx" && n !== "as";
}
const ls = (n) => LC(n) && n !== "classes", xe = _0({
  themeId: Hn,
  defaultTheme: I0,
  rootShouldForwardProp: ls
});
function HC({
  theme: n,
  ...l
}) {
  const i = Hn in n ? n[Hn] : void 0;
  return /* @__PURE__ */ j.jsx(V0, {
    ...l,
    themeId: i ? Hn : void 0,
    theme: i || n
  });
}
const Su = {
  colorSchemeStorageKey: "mui-color-scheme",
  defaultLightColorScheme: "light",
  defaultDarkColorScheme: "dark",
  modeStorageKey: "mui-mode"
}, {
  CssVarsProvider: YC
} = I2({
  themeId: Hn,
  // @ts-ignore ignore module augmentation tests
  theme: () => Li({
    cssVariables: !0
  }),
  colorSchemeStorageKey: Su.colorSchemeStorageKey,
  modeStorageKey: Su.modeStorageKey,
  defaultColorScheme: {
    light: Su.defaultLightColorScheme,
    dark: Su.defaultDarkColorScheme
  },
  resolveTheme: (n) => {
    const l = {
      ...n,
      typography: K0(n.palette, n.typography)
    };
    return l.unstable_sx = function(o) {
      return Qa({
        sx: o,
        theme: this
      });
    }, l;
  }
}), qC = YC;
function VC({
  theme: n,
  ...l
}) {
  const i = x.useMemo(() => {
    if (typeof n == "function")
      return n;
    const o = Hn in n ? n[Hn] : n;
    return "colorSchemes" in o ? null : "vars" in o ? n : {
      ...n,
      vars: null
    };
  }, [n]);
  return i ? /* @__PURE__ */ j.jsx(HC, {
    theme: i,
    ...l
  }) : /* @__PURE__ */ j.jsx(qC, {
    theme: n,
    ...l
  });
}
function GC() {
  return Ed;
}
const mt = V2;
function vt(n) {
  return Y2(n);
}
function XC(n) {
  return gt("MuiSvgIcon", n);
}
yt("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const QC = (n) => {
  const {
    color: l,
    fontSize: i,
    classes: o
  } = n, s = {
    root: ["root", l !== "inherit" && `color${oe(l)}`, `fontSize${oe(i)}`]
  };
  return xt(s, XC, o);
}, KC = xe("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.color !== "inherit" && l[`color${oe(i.color)}`], l[`fontSize${oe(i.fontSize)}`]];
  }
})(mt(({
  theme: n
}) => {
  var l, i, o, s, f, d, p, h, g, y, b, E, R, T;
  return {
    userSelect: "none",
    width: "1em",
    height: "1em",
    display: "inline-block",
    flexShrink: 0,
    transition: (s = (l = n.transitions) == null ? void 0 : l.create) == null ? void 0 : s.call(l, "fill", {
      duration: (o = (i = (n.vars ?? n).transitions) == null ? void 0 : i.duration) == null ? void 0 : o.shorter
    }),
    variants: [
      {
        props: (C) => !C.hasSvgAsChild,
        style: {
          // the <svg> will define the property that has `currentColor`
          // for example heroicons uses fill="none" and stroke="currentColor"
          fill: "currentColor"
        }
      },
      {
        props: {
          fontSize: "inherit"
        },
        style: {
          fontSize: "inherit"
        }
      },
      {
        props: {
          fontSize: "small"
        },
        style: {
          fontSize: ((d = (f = n.typography) == null ? void 0 : f.pxToRem) == null ? void 0 : d.call(f, 20)) || "1.25rem"
        }
      },
      {
        props: {
          fontSize: "medium"
        },
        style: {
          fontSize: ((h = (p = n.typography) == null ? void 0 : p.pxToRem) == null ? void 0 : h.call(p, 24)) || "1.5rem"
        }
      },
      {
        props: {
          fontSize: "large"
        },
        style: {
          fontSize: ((y = (g = n.typography) == null ? void 0 : g.pxToRem) == null ? void 0 : y.call(g, 35)) || "2.1875rem"
        }
      },
      // TODO v5 deprecate color prop, v6 remove for sx
      ...Object.entries((n.vars ?? n).palette).filter(([, C]) => C && C.main).map(([C]) => {
        var M, _;
        return {
          props: {
            color: C
          },
          style: {
            color: (_ = (M = (n.vars ?? n).palette) == null ? void 0 : M[C]) == null ? void 0 : _.main
          }
        };
      }),
      {
        props: {
          color: "action"
        },
        style: {
          color: (E = (b = (n.vars ?? n).palette) == null ? void 0 : b.action) == null ? void 0 : E.active
        }
      },
      {
        props: {
          color: "disabled"
        },
        style: {
          color: (T = (R = (n.vars ?? n).palette) == null ? void 0 : R.action) == null ? void 0 : T.disabled
        }
      },
      {
        props: {
          color: "inherit"
        },
        style: {
          color: void 0
        }
      }
    ]
  };
})), td = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiSvgIcon"
  }), {
    children: s,
    className: f,
    color: d = "inherit",
    component: p = "svg",
    fontSize: h = "medium",
    htmlColor: g,
    inheritViewBox: y = !1,
    titleAccess: b,
    viewBox: E = "0 0 24 24",
    ...R
  } = o, T = /* @__PURE__ */ x.isValidElement(s) && s.type === "svg", C = {
    ...o,
    color: d,
    component: p,
    fontSize: h,
    instanceFontSize: l.fontSize,
    inheritViewBox: y,
    viewBox: E,
    hasSvgAsChild: T
  }, M = {};
  y || (M.viewBox = E);
  const _ = QC(C);
  return /* @__PURE__ */ j.jsxs(KC, {
    as: p,
    className: be(_.root, f),
    focusable: "false",
    color: g,
    "aria-hidden": b ? void 0 : !0,
    role: b ? "img" : void 0,
    ref: i,
    ...M,
    ...R,
    ...T && s.props,
    ownerState: C,
    children: [T ? s.props.children : s, b ? /* @__PURE__ */ j.jsx("title", {
      children: b
    }) : null]
  });
});
td.muiName = "SvgIcon";
function Vn(n, l) {
  function i(o, s) {
    return /* @__PURE__ */ j.jsx(td, {
      "data-testid": `${l}Icon`,
      ref: s,
      ...o,
      children: n
    });
  }
  return i.muiName = td.muiName, /* @__PURE__ */ x.memo(/* @__PURE__ */ x.forwardRef(i));
}
function ZC(n, l) {
  if (!n)
    return l;
  if (typeof n == "function" || typeof l == "function")
    return (s) => {
      const f = typeof l == "function" ? l(s) : l, d = typeof n == "function" ? n({
        ...s,
        ...f
      }) : n, p = be(s == null ? void 0 : s.className, f == null ? void 0 : f.className, d == null ? void 0 : d.className);
      return {
        ...f,
        ...d,
        ...!!p && {
          className: p
        },
        ...(f == null ? void 0 : f.style) && (d == null ? void 0 : d.style) && {
          style: {
            ...f.style,
            ...d.style
          }
        },
        ...(f == null ? void 0 : f.sx) && (d == null ? void 0 : d.sx) && {
          sx: [...Array.isArray(f.sx) ? f.sx : [f.sx], ...Array.isArray(d.sx) ? d.sx : [d.sx]]
        }
      };
    };
  const i = l, o = be(i == null ? void 0 : i.className, n == null ? void 0 : n.className);
  return {
    ...l,
    ...n,
    ...!!o && {
      className: o
    },
    ...(i == null ? void 0 : i.style) && (n == null ? void 0 : n.style) && {
      style: {
        ...i.style,
        ...n.style
      }
    },
    ...(i == null ? void 0 : i.sx) && (n == null ? void 0 : n.sx) && {
      sx: [...Array.isArray(i.sx) ? i.sx : [i.sx], ...Array.isArray(n.sx) ? n.sx : [n.sx]]
    }
  };
}
function F0(n, l) {
  if (n == null) return {};
  var i = {};
  for (var o in n) if ({}.hasOwnProperty.call(n, o)) {
    if (l.indexOf(o) !== -1) continue;
    i[o] = n[o];
  }
  return i;
}
function nd(n, l) {
  return nd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(i, o) {
    return i.__proto__ = o, i;
  }, nd(n, l);
}
function W0(n, l) {
  n.prototype = Object.create(l.prototype), n.prototype.constructor = n, nd(n, l);
}
var Bf = { exports: {} }, _t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oy;
function JC() {
  if (Oy) return _t;
  Oy = 1;
  var n = cd();
  function l(h) {
    var g = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var y = 2; y < arguments.length; y++)
        g += "&args[]=" + encodeURIComponent(arguments[y]);
    }
    return "Minified React error #" + h + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var o = {
    d: {
      f: i,
      r: function() {
        throw Error(l(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal");
  function f(h, g, y) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: b == null ? null : "" + b,
      children: h,
      containerInfo: g,
      implementation: y
    };
  }
  var d = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(h, g) {
    if (h === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, _t.createPortal = function(h, g) {
    var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(l(299));
    return f(h, g, null, y);
  }, _t.flushSync = function(h) {
    var g = d.T, y = o.p;
    try {
      if (d.T = null, o.p = 2, h) return h();
    } finally {
      d.T = g, o.p = y, o.d.f();
    }
  }, _t.preconnect = function(h, g) {
    typeof h == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(h, g));
  }, _t.prefetchDNS = function(h) {
    typeof h == "string" && o.d.D(h);
  }, _t.preinit = function(h, g) {
    if (typeof h == "string" && g && typeof g.as == "string") {
      var y = g.as, b = p(y, g.crossOrigin), E = typeof g.integrity == "string" ? g.integrity : void 0, R = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      y === "style" ? o.d.S(
        h,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: b,
          integrity: E,
          fetchPriority: R
        }
      ) : y === "script" && o.d.X(h, {
        crossOrigin: b,
        integrity: E,
        fetchPriority: R,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, _t.preinitModule = function(h, g) {
    if (typeof h == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var y = p(
            g.as,
            g.crossOrigin
          );
          o.d.M(h, {
            crossOrigin: y,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(h);
  }, _t.preload = function(h, g) {
    if (typeof h == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var y = g.as, b = p(y, g.crossOrigin);
      o.d.L(h, y, {
        crossOrigin: b,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, _t.preloadModule = function(h, g) {
    if (typeof h == "string")
      if (g) {
        var y = p(g.as, g.crossOrigin);
        o.d.m(h, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: y,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(h);
  }, _t.requestFormReset = function(h) {
    o.d.r(h);
  }, _t.unstable_batchedUpdates = function(h, g) {
    return h(g);
  }, _t.useFormState = function(h, g, y) {
    return d.H.useFormState(h, g, y);
  }, _t.useFormStatus = function() {
    return d.H.useHostTransitionStatus();
  }, _t.version = "19.2.8", _t;
}
var zy;
function ev() {
  if (zy) return Bf.exports;
  zy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), Bf.exports = JC(), Bf.exports;
}
var tv = ev();
const xu = /* @__PURE__ */ sd(tv), wy = {
  disabled: !1
}, ju = fe.createContext(null);
var PC = function(l) {
  return l.scrollTop;
}, Oi = "unmounted", yl = "exited", vl = "entering", hr = "entered", ad = "exiting", Gn = /* @__PURE__ */ (function(n) {
  W0(l, n);
  function l(o, s) {
    var f;
    f = n.call(this, o, s) || this;
    var d = s, p = d && !d.isMounting ? o.enter : o.appear, h;
    return f.appearStatus = null, o.in ? p ? (h = yl, f.appearStatus = vl) : h = hr : o.unmountOnExit || o.mountOnEnter ? h = Oi : h = yl, f.state = {
      status: h
    }, f.nextCallback = null, f;
  }
  l.getDerivedStateFromProps = function(s, f) {
    var d = s.in;
    return d && f.status === Oi ? {
      status: yl
    } : null;
  };
  var i = l.prototype;
  return i.componentDidMount = function() {
    this.updateStatus(!0, this.appearStatus);
  }, i.componentDidUpdate = function(s) {
    var f = null;
    if (s !== this.props) {
      var d = this.state.status;
      this.props.in ? d !== vl && d !== hr && (f = vl) : (d === vl || d === hr) && (f = ad);
    }
    this.updateStatus(!1, f);
  }, i.componentWillUnmount = function() {
    this.cancelNextCallback();
  }, i.getTimeouts = function() {
    var s = this.props.timeout, f, d, p;
    return f = d = p = s, s != null && typeof s != "number" && (f = s.exit, d = s.enter, p = s.appear !== void 0 ? s.appear : d), {
      exit: f,
      enter: d,
      appear: p
    };
  }, i.updateStatus = function(s, f) {
    if (s === void 0 && (s = !1), f !== null)
      if (this.cancelNextCallback(), f === vl) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var d = this.props.nodeRef ? this.props.nodeRef.current : xu.findDOMNode(this);
          d && PC(d);
        }
        this.performEnter(s);
      } else
        this.performExit();
    else this.props.unmountOnExit && this.state.status === yl && this.setState({
      status: Oi
    });
  }, i.performEnter = function(s) {
    var f = this, d = this.props.enter, p = this.context ? this.context.isMounting : s, h = this.props.nodeRef ? [p] : [xu.findDOMNode(this), p], g = h[0], y = h[1], b = this.getTimeouts(), E = p ? b.appear : b.enter;
    if (!s && !d || wy.disabled) {
      this.safeSetState({
        status: hr
      }, function() {
        f.props.onEntered(g);
      });
      return;
    }
    this.props.onEnter(g, y), this.safeSetState({
      status: vl
    }, function() {
      f.props.onEntering(g, y), f.onTransitionEnd(E, function() {
        f.safeSetState({
          status: hr
        }, function() {
          f.props.onEntered(g, y);
        });
      });
    });
  }, i.performExit = function() {
    var s = this, f = this.props.exit, d = this.getTimeouts(), p = this.props.nodeRef ? void 0 : xu.findDOMNode(this);
    if (!f || wy.disabled) {
      this.safeSetState({
        status: yl
      }, function() {
        s.props.onExited(p);
      });
      return;
    }
    this.props.onExit(p), this.safeSetState({
      status: ad
    }, function() {
      s.props.onExiting(p), s.onTransitionEnd(d.exit, function() {
        s.safeSetState({
          status: yl
        }, function() {
          s.props.onExited(p);
        });
      });
    });
  }, i.cancelNextCallback = function() {
    this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
  }, i.safeSetState = function(s, f) {
    f = this.setNextCallback(f), this.setState(s, f);
  }, i.setNextCallback = function(s) {
    var f = this, d = !0;
    return this.nextCallback = function(p) {
      d && (d = !1, f.nextCallback = null, s(p));
    }, this.nextCallback.cancel = function() {
      d = !1;
    }, this.nextCallback;
  }, i.onTransitionEnd = function(s, f) {
    this.setNextCallback(f);
    var d = this.props.nodeRef ? this.props.nodeRef.current : xu.findDOMNode(this), p = s == null && !this.props.addEndListener;
    if (!d || p) {
      setTimeout(this.nextCallback, 0);
      return;
    }
    if (this.props.addEndListener) {
      var h = this.props.nodeRef ? [this.nextCallback] : [d, this.nextCallback], g = h[0], y = h[1];
      this.props.addEndListener(g, y);
    }
    s != null && setTimeout(this.nextCallback, s);
  }, i.render = function() {
    var s = this.state.status;
    if (s === Oi)
      return null;
    var f = this.props, d = f.children;
    f.in, f.mountOnEnter, f.unmountOnExit, f.appear, f.enter, f.exit, f.timeout, f.addEndListener, f.onEnter, f.onEntering, f.onEntered, f.onExit, f.onExiting, f.onExited, f.nodeRef;
    var p = F0(f, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
    return (
      // allows for nested Transitions
      /* @__PURE__ */ fe.createElement(ju.Provider, {
        value: null
      }, typeof d == "function" ? d(s, p) : fe.cloneElement(fe.Children.only(d), p))
    );
  }, l;
})(fe.Component);
Gn.contextType = ju;
Gn.propTypes = {};
function pr() {
}
Gn.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: pr,
  onEntering: pr,
  onEntered: pr,
  onExit: pr,
  onExiting: pr,
  onExited: pr
};
Gn.UNMOUNTED = Oi;
Gn.EXITED = yl;
Gn.ENTERING = vl;
Gn.ENTERED = hr;
Gn.EXITING = ad;
function IC(n) {
  if (n === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return n;
}
function Dd(n, l) {
  var i = function(f) {
    return l && x.isValidElement(f) ? l(f) : f;
  }, o = /* @__PURE__ */ Object.create(null);
  return n && x.Children.map(n, function(s) {
    return s;
  }).forEach(function(s) {
    o[s.key] = i(s);
  }), o;
}
function FC(n, l) {
  n = n || {}, l = l || {};
  function i(y) {
    return y in l ? l[y] : n[y];
  }
  var o = /* @__PURE__ */ Object.create(null), s = [];
  for (var f in n)
    f in l ? s.length && (o[f] = s, s = []) : s.push(f);
  var d, p = {};
  for (var h in l) {
    if (o[h])
      for (d = 0; d < o[h].length; d++) {
        var g = o[h][d];
        p[o[h][d]] = i(g);
      }
    p[h] = i(h);
  }
  for (d = 0; d < s.length; d++)
    p[s[d]] = i(s[d]);
  return p;
}
function Sl(n, l, i) {
  return i[l] != null ? i[l] : n.props[l];
}
function WC(n, l) {
  return Dd(n.children, function(i) {
    return x.cloneElement(i, {
      onExited: l.bind(null, i),
      in: !0,
      appear: Sl(i, "appear", n),
      enter: Sl(i, "enter", n),
      exit: Sl(i, "exit", n)
    });
  });
}
function eE(n, l, i) {
  var o = Dd(n.children), s = FC(l, o);
  return Object.keys(s).forEach(function(f) {
    var d = s[f];
    if (x.isValidElement(d)) {
      var p = f in l, h = f in o, g = l[f], y = x.isValidElement(g) && !g.props.in;
      h && (!p || y) ? s[f] = x.cloneElement(d, {
        onExited: i.bind(null, d),
        in: !0,
        exit: Sl(d, "exit", n),
        enter: Sl(d, "enter", n)
      }) : !h && p && !y ? s[f] = x.cloneElement(d, {
        in: !1
      }) : h && p && x.isValidElement(g) && (s[f] = x.cloneElement(d, {
        onExited: i.bind(null, d),
        in: g.props.in,
        exit: Sl(d, "exit", n),
        enter: Sl(d, "enter", n)
      }));
    }
  }), s;
}
var tE = Object.values || function(n) {
  return Object.keys(n).map(function(l) {
    return n[l];
  });
}, nE = {
  component: "div",
  childFactory: function(l) {
    return l;
  }
}, _d = /* @__PURE__ */ (function(n) {
  W0(l, n);
  function l(o, s) {
    var f;
    f = n.call(this, o, s) || this;
    var d = f.handleExited.bind(IC(f));
    return f.state = {
      contextValue: {
        isMounting: !0
      },
      handleExited: d,
      firstRender: !0
    }, f;
  }
  var i = l.prototype;
  return i.componentDidMount = function() {
    this.mounted = !0, this.setState({
      contextValue: {
        isMounting: !1
      }
    });
  }, i.componentWillUnmount = function() {
    this.mounted = !1;
  }, l.getDerivedStateFromProps = function(s, f) {
    var d = f.children, p = f.handleExited, h = f.firstRender;
    return {
      children: h ? WC(s, p) : eE(s, d, p),
      firstRender: !1
    };
  }, i.handleExited = function(s, f) {
    var d = Dd(this.props.children);
    s.key in d || (s.props.onExited && s.props.onExited(f), this.mounted && this.setState(function(p) {
      var h = Nu({}, p.children);
      return delete h[s.key], {
        children: h
      };
    }));
  }, i.render = function() {
    var s = this.props, f = s.component, d = s.childFactory, p = F0(s, ["component", "childFactory"]), h = this.state.contextValue, g = tE(this.state.children).map(d);
    return delete p.appear, delete p.enter, delete p.exit, f === null ? /* @__PURE__ */ fe.createElement(ju.Provider, {
      value: h
    }, g) : /* @__PURE__ */ fe.createElement(ju.Provider, {
      value: h
    }, /* @__PURE__ */ fe.createElement(f, p, g));
  }, l;
})(fe.Component);
_d.propTypes = {};
_d.defaultProps = nE;
const nv = (n) => n.scrollTop;
function ku(n, l) {
  const {
    timeout: i,
    easing: o,
    style: s = {}
  } = n;
  return {
    duration: s.transitionDuration ?? (typeof i == "number" ? i : i[l.mode] || 0),
    easing: s.transitionTimingFunction ?? (typeof o == "object" ? o[l.mode] : o),
    delay: s.transitionDelay
  };
}
function aE(n) {
  return gt("MuiPaper", n);
}
yt("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const lE = (n) => {
  const {
    square: l,
    elevation: i,
    variant: o,
    classes: s
  } = n, f = {
    root: ["root", o, !l && "rounded", o === "elevation" && `elevation${i}`]
  };
  return xt(f, aE, s);
}, rE = xe("div", {
  name: "MuiPaper",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], !i.square && l.rounded, i.variant === "elevation" && l[`elevation${i.elevation}`]];
  }
})(mt(({
  theme: n
}) => ({
  backgroundColor: (n.vars || n).palette.background.paper,
  color: (n.vars || n).palette.text.primary,
  transition: n.transitions.create("box-shadow"),
  variants: [{
    props: ({
      ownerState: l
    }) => !l.square,
    style: {
      borderRadius: n.shape.borderRadius
    }
  }, {
    props: {
      variant: "outlined"
    },
    style: {
      border: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: {
      variant: "elevation"
    },
    style: {
      boxShadow: "var(--Paper-shadow)",
      backgroundImage: "var(--Paper-overlay)"
    }
  }]
}))), Nd = /* @__PURE__ */ x.forwardRef(function(l, i) {
  var R;
  const o = vt({
    props: l,
    name: "MuiPaper"
  }), s = ha(), {
    className: f,
    component: d = "div",
    elevation: p = 1,
    square: h = !1,
    variant: g = "elevation",
    ...y
  } = o, b = {
    ...o,
    component: d,
    elevation: p,
    square: h,
    variant: g
  }, E = lE(b);
  return /* @__PURE__ */ j.jsx(rE, {
    as: d,
    ownerState: b,
    className: be(E.root, f),
    ref: i,
    ...y,
    style: {
      ...g === "elevation" && {
        "--Paper-shadow": (s.vars || s).shadows[p],
        ...s.vars && {
          "--Paper-overlay": (R = s.vars.overlays) == null ? void 0 : R[p]
        },
        ...!s.vars && s.palette.mode === "dark" && {
          "--Paper-overlay": `linear-gradient(${rt("#fff", ed(p))}, ${rt("#fff", ed(p))})`
        }
      },
      ...y.style
    }
  });
});
function Bt(n, l) {
  const {
    className: i,
    elementType: o,
    ownerState: s,
    externalForwardedProps: f,
    internalForwardedProps: d,
    shouldForwardComponentProp: p = !1,
    ...h
  } = l, {
    component: g,
    slots: y = {
      [n]: void 0
    },
    slotProps: b = {
      [n]: void 0
    },
    ...E
  } = f, R = y[n] || o, T = _2(b[n], s), {
    props: {
      component: C,
      ...M
    },
    internalRef: _
  } = D2({
    className: i,
    ...h,
    externalForwardedProps: n === "root" ? E : void 0,
    externalSlotProps: T
  }), V = da(_, T == null ? void 0 : T.ref, l.ref), N = n === "root" ? C || g : C, B = w2(R, {
    ...n === "root" && !g && !y[n] && d,
    ...n !== "root" && !y[n] && d,
    ...M,
    ...N && !p && {
      as: N
    },
    ...N && p && {
      component: N
    },
    ref: V
  }, s);
  return [R, B];
}
class Uu {
  constructor() {
    Si(this, "mountEffect", () => {
      this.shouldMount && !this.didMount && this.ref.current !== null && (this.didMount = !0, this.mounted.resolve());
    });
    this.ref = {
      current: null
    }, this.mounted = null, this.didMount = !1, this.shouldMount = !1, this.setShouldMount = null;
  }
  /** React ref to the ripple instance */
  /** If the ripple component should be mounted */
  /** Promise that resolves when the ripple component is mounted */
  /** If the ripple component has been mounted */
  /** React state hook setter */
  static create() {
    return new Uu();
  }
  static use() {
    const l = k0(Uu.create).current, [i, o] = x.useState(!1);
    return l.shouldMount = i, l.setShouldMount = o, x.useEffect(l.mountEffect, [i]), l;
  }
  mount() {
    return this.mounted || (this.mounted = oE(), this.shouldMount = !0, this.setShouldMount(this.shouldMount)), this.mounted;
  }
  /* Ripple API */
  start(...l) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.start(...l);
    });
  }
  stop(...l) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.stop(...l);
    });
  }
  pulsate(...l) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.pulsate(...l);
    });
  }
}
function iE() {
  return Uu.use();
}
function oE() {
  let n, l;
  const i = new Promise((o, s) => {
    n = o, l = s;
  });
  return i.resolve = n, i.reject = l, i;
}
function uE(n) {
  const {
    className: l,
    classes: i,
    pulsate: o = !1,
    rippleX: s,
    rippleY: f,
    rippleSize: d,
    in: p,
    onExited: h,
    timeout: g
  } = n, [y, b] = x.useState(!1), E = be(l, i.ripple, i.rippleVisible, o && i.ripplePulsate), R = {
    width: d,
    height: d,
    top: -(d / 2) + f,
    left: -(d / 2) + s
  }, T = be(i.child, y && i.childLeaving, o && i.childPulsate);
  return !p && !y && b(!0), x.useEffect(() => {
    if (!p && h != null) {
      const C = setTimeout(h, g);
      return () => {
        clearTimeout(C);
      };
    }
  }, [h, p, g]), /* @__PURE__ */ j.jsx("span", {
    className: E,
    style: R,
    children: /* @__PURE__ */ j.jsx("span", {
      className: T
    })
  });
}
const bn = yt("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]), ld = 550, sE = 80, cE = Qi`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`, fE = Qi`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`, dE = Qi`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`, pE = xe("span", {
  name: "MuiTouchRipple",
  slot: "Root"
})({
  overflow: "hidden",
  pointerEvents: "none",
  position: "absolute",
  zIndex: 0,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  borderRadius: "inherit"
}), hE = xe(uE, {
  name: "MuiTouchRipple",
  slot: "Ripple"
})`
  opacity: 0;
  position: absolute;

  &.${bn.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${cE};
    animation-duration: ${ld}ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
  }

  &.${bn.ripplePulsate} {
    animation-duration: ${({
  theme: n
}) => n.transitions.duration.shorter}ms;
  }

  & .${bn.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${bn.childLeaving} {
    opacity: 0;
    animation-name: ${fE};
    animation-duration: ${ld}ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
  }

  & .${bn.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${dE};
    animation-duration: 2500ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`, mE = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiTouchRipple"
  }), {
    center: s = !1,
    classes: f = {},
    className: d,
    ...p
  } = o, [h, g] = x.useState([]), y = x.useRef(0), b = x.useRef(null);
  x.useEffect(() => {
    b.current && (b.current(), b.current = null);
  }, [h]);
  const E = x.useRef(!1), R = M2(), T = x.useRef(null), C = x.useRef(null), M = x.useCallback((B) => {
    const {
      pulsate: w,
      rippleX: G,
      rippleY: Y,
      rippleSize: W,
      cb: ee
    } = B;
    g((v) => [...v, /* @__PURE__ */ j.jsx(hE, {
      classes: {
        ripple: be(f.ripple, bn.ripple),
        rippleVisible: be(f.rippleVisible, bn.rippleVisible),
        ripplePulsate: be(f.ripplePulsate, bn.ripplePulsate),
        child: be(f.child, bn.child),
        childLeaving: be(f.childLeaving, bn.childLeaving),
        childPulsate: be(f.childPulsate, bn.childPulsate)
      },
      timeout: ld,
      pulsate: w,
      rippleX: G,
      rippleY: Y,
      rippleSize: W
    }, y.current)]), y.current += 1, b.current = ee;
  }, [f]), _ = x.useCallback((B = {}, w = {}, G = () => {
  }) => {
    const {
      pulsate: Y = !1,
      center: W = s || w.pulsate,
      fakeElement: ee = !1
      // For test purposes
    } = w;
    if ((B == null ? void 0 : B.type) === "mousedown" && E.current) {
      E.current = !1;
      return;
    }
    (B == null ? void 0 : B.type) === "touchstart" && (E.current = !0);
    const v = ee ? null : C.current, $ = v ? v.getBoundingClientRect() : {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    };
    let H, P, ae;
    if (W || B === void 0 || B.clientX === 0 && B.clientY === 0 || !B.clientX && !B.touches)
      H = Math.round($.width / 2), P = Math.round($.height / 2);
    else {
      const {
        clientX: te,
        clientY: z
      } = B.touches && B.touches.length > 0 ? B.touches[0] : B;
      H = Math.round(te - $.left), P = Math.round(z - $.top);
    }
    if (W)
      ae = Math.sqrt((2 * $.width ** 2 + $.height ** 2) / 3), ae % 2 === 0 && (ae += 1);
    else {
      const te = Math.max(Math.abs((v ? v.clientWidth : 0) - H), H) * 2 + 2, z = Math.max(Math.abs((v ? v.clientHeight : 0) - P), P) * 2 + 2;
      ae = Math.sqrt(te ** 2 + z ** 2);
    }
    B != null && B.touches ? T.current === null && (T.current = () => {
      M({
        pulsate: Y,
        rippleX: H,
        rippleY: P,
        rippleSize: ae,
        cb: G
      });
    }, R.start(sE, () => {
      T.current && (T.current(), T.current = null);
    })) : M({
      pulsate: Y,
      rippleX: H,
      rippleY: P,
      rippleSize: ae,
      cb: G
    });
  }, [s, M, R]), V = x.useCallback(() => {
    _({}, {
      pulsate: !0
    });
  }, [_]), N = x.useCallback((B, w) => {
    if (R.clear(), (B == null ? void 0 : B.type) === "touchend" && T.current) {
      T.current(), T.current = null, R.start(0, () => {
        N(B, w);
      });
      return;
    }
    T.current = null, g((G) => G.length > 0 ? G.slice(1) : G), b.current = w;
  }, [R]);
  return x.useImperativeHandle(i, () => ({
    pulsate: V,
    start: _,
    stop: N
  }), [V, _, N]), /* @__PURE__ */ j.jsx(pE, {
    className: be(bn.root, f.root, d),
    ref: C,
    ...p,
    children: /* @__PURE__ */ j.jsx(_d, {
      component: null,
      exit: !0,
      children: h
    })
  });
});
function gE(n) {
  return gt("MuiButtonBase", n);
}
const yE = yt("MuiButtonBase", ["root", "disabled", "focusVisible"]), vE = (n) => {
  const {
    disabled: l,
    focusVisible: i,
    focusVisibleClassName: o,
    classes: s
  } = n, d = xt({
    root: ["root", l && "disabled", i && "focusVisible"]
  }, gE, s);
  return i && o && (d.root += ` ${o}`), d;
}, bE = xe("button", {
  name: "MuiButtonBase",
  slot: "Root",
  overridesResolver: (n, l) => l.root
})({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxSizing: "border-box",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "transparent",
  // Reset default value
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0,
  border: 0,
  margin: 0,
  // Remove the margin in Safari
  borderRadius: 0,
  padding: 0,
  // Remove the padding in Firefox
  cursor: "pointer",
  userSelect: "none",
  verticalAlign: "middle",
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  textDecoration: "none",
  // So we take precedent over the style of a native <a /> element.
  color: "inherit",
  "&::-moz-focus-inner": {
    borderStyle: "none"
    // Remove Firefox dotted outline.
  },
  [`&.${yE.disabled}`]: {
    pointerEvents: "none",
    // Disable link interactions
    cursor: "default"
  },
  "@media print": {
    colorAdjust: "exact"
  }
}), Hi = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiButtonBase"
  }), {
    action: s,
    centerRipple: f = !1,
    children: d,
    className: p,
    component: h = "button",
    disabled: g = !1,
    disableRipple: y = !1,
    disableTouchRipple: b = !1,
    focusRipple: E = !1,
    focusVisibleClassName: R,
    LinkComponent: T = "a",
    onBlur: C,
    onClick: M,
    onContextMenu: _,
    onDragLeave: V,
    onFocus: N,
    onFocusVisible: B,
    onKeyDown: w,
    onKeyUp: G,
    onMouseDown: Y,
    onMouseLeave: W,
    onMouseUp: ee,
    onTouchEnd: v,
    onTouchMove: $,
    onTouchStart: H,
    tabIndex: P = 0,
    TouchRippleProps: ae,
    touchRippleRef: te,
    type: z,
    ...K
  } = o, ne = x.useRef(null), le = iE(), me = da(le.ref, te), [O, Q] = x.useState(!1);
  g && O && Q(!1), x.useImperativeHandle(s, () => ({
    focusVisible: () => {
      Q(!0), ne.current.focus();
    }
  }), []);
  const re = le.shouldMount && !y && !g;
  x.useEffect(() => {
    O && E && !y && le.pulsate();
  }, [y, E, O, le]);
  const ie = fa(le, "start", Y, b), de = fa(le, "stop", _, b), he = fa(le, "stop", V, b), Ce = fa(le, "stop", ee, b), Ie = fa(le, "stop", (ge) => {
    O && ge.preventDefault(), W && W(ge);
  }, b), Ye = fa(le, "start", H, b), En = fa(le, "stop", v, b), Ct = fa(le, "stop", $, b), Zt = fa(le, "stop", (ge) => {
    hy(ge.target) || Q(!1), C && C(ge);
  }, !1), Za = br((ge) => {
    ne.current || (ne.current = ge.currentTarget), hy(ge.target) && (Q(!0), B && B(ge)), N && N(ge);
  }), Ut = () => {
    const ge = ne.current;
    return h && h !== "button" && !(ge.tagName === "A" && ge.href);
  }, Ja = br((ge) => {
    E && !ge.repeat && O && ge.key === " " && le.stop(ge, () => {
      le.start(ge);
    }), ge.target === ge.currentTarget && Ut() && ge.key === " " && ge.preventDefault(), w && w(ge), ge.target === ge.currentTarget && Ut() && ge.key === "Enter" && !g && (ge.preventDefault(), M && M(ge));
  }), ga = br((ge) => {
    E && ge.key === " " && O && !ge.defaultPrevented && le.stop(ge, () => {
      le.pulsate(ge);
    }), G && G(ge), M && ge.target === ge.currentTarget && Ut() && ge.key === " " && !ge.defaultPrevented && M(ge);
  });
  let Dn = h;
  Dn === "button" && (K.href || K.to) && (Dn = T);
  const nt = {};
  Dn === "button" ? (nt.type = z === void 0 ? "button" : z, nt.disabled = g) : (!K.href && !K.to && (nt.role = "button"), g && (nt["aria-disabled"] = g));
  const Tn = da(i, ne), un = {
    ...o,
    centerRipple: f,
    component: h,
    disabled: g,
    disableRipple: y,
    disableTouchRipple: b,
    focusRipple: E,
    tabIndex: P,
    focusVisible: O
  }, Pa = vE(un);
  return /* @__PURE__ */ j.jsxs(bE, {
    as: Dn,
    className: be(Pa.root, p),
    ownerState: un,
    onBlur: Zt,
    onClick: M,
    onContextMenu: de,
    onFocus: Za,
    onKeyDown: Ja,
    onKeyUp: ga,
    onMouseDown: ie,
    onMouseLeave: Ie,
    onMouseUp: Ce,
    onDragLeave: he,
    onTouchEnd: En,
    onTouchMove: Ct,
    onTouchStart: Ye,
    ref: Tn,
    tabIndex: g ? -1 : P,
    type: z,
    ...nt,
    ...K,
    children: [d, re ? /* @__PURE__ */ j.jsx(mE, {
      ref: me,
      center: f,
      ...ae
    }) : null]
  });
});
function fa(n, l, i, o = !1) {
  return br((s) => (i && i(s), o || n[l](s), !0));
}
function SE(n) {
  return typeof n.main == "string";
}
function xE(n, l = []) {
  if (!SE(n))
    return !1;
  for (const i of l)
    if (!n.hasOwnProperty(i) || typeof n[i] != "string")
      return !1;
  return !0;
}
function Qt(n = []) {
  return ([, l]) => l && xE(l, n);
}
function CE(n) {
  return gt("MuiAlert", n);
}
const Dy = yt("MuiAlert", ["root", "action", "icon", "message", "filled", "colorSuccess", "colorInfo", "colorWarning", "colorError", "filledSuccess", "filledInfo", "filledWarning", "filledError", "outlined", "outlinedSuccess", "outlinedInfo", "outlinedWarning", "outlinedError", "standard", "standardSuccess", "standardInfo", "standardWarning", "standardError"]);
function EE(n) {
  return gt("MuiCircularProgress", n);
}
yt("MuiCircularProgress", ["root", "determinate", "indeterminate", "colorPrimary", "colorSecondary", "svg", "circle", "circleDeterminate", "circleIndeterminate", "circleDisableShrink"]);
const qa = 44, rd = Qi`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`, id = Qi`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`, TE = typeof rd != "string" ? vd`
        animation: ${rd} 1.4s linear infinite;
      ` : null, RE = typeof id != "string" ? vd`
        animation: ${id} 1.4s ease-in-out infinite;
      ` : null, AE = (n) => {
  const {
    classes: l,
    variant: i,
    color: o,
    disableShrink: s
  } = n, f = {
    root: ["root", i, `color${oe(o)}`],
    svg: ["svg"],
    circle: ["circle", `circle${oe(i)}`, s && "circleDisableShrink"]
  };
  return xt(f, EE, l);
}, ME = xe("span", {
  name: "MuiCircularProgress",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`color${oe(i.color)}`]];
  }
})(mt(({
  theme: n
}) => ({
  display: "inline-block",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: n.transitions.create("transform")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: TE || {
      animation: `${rd} 1.4s linear infinite`
    }
  }, ...Object.entries(n.palette).filter(Qt()).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      color: (n.vars || n).palette[l].main
    }
  }))]
}))), OE = xe("svg", {
  name: "MuiCircularProgress",
  slot: "Svg",
  overridesResolver: (n, l) => l.svg
})({
  display: "block"
  // Keeps the progress centered
}), zE = xe("circle", {
  name: "MuiCircularProgress",
  slot: "Circle",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.circle, l[`circle${oe(i.variant)}`], i.disableShrink && l.circleDisableShrink];
  }
})(mt(({
  theme: n
}) => ({
  stroke: "currentColor",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: n.transitions.create("stroke-dashoffset")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: {
      // Some default value that looks fine waiting for the animation to kicks in.
      strokeDasharray: "80px, 200px",
      strokeDashoffset: 0
      // Add the unit to fix a Edge 16 and below bug.
    }
  }, {
    props: ({
      ownerState: l
    }) => l.variant === "indeterminate" && !l.disableShrink,
    style: RE || {
      // At runtime for Pigment CSS, `bufferAnimation` will be null and the generated keyframe will be used.
      animation: `${id} 1.4s ease-in-out infinite`
    }
  }]
}))), Bd = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiCircularProgress"
  }), {
    className: s,
    color: f = "primary",
    disableShrink: d = !1,
    size: p = 40,
    style: h,
    thickness: g = 3.6,
    value: y = 0,
    variant: b = "indeterminate",
    ...E
  } = o, R = {
    ...o,
    color: f,
    disableShrink: d,
    size: p,
    thickness: g,
    value: y,
    variant: b
  }, T = AE(R), C = {}, M = {}, _ = {};
  if (b === "determinate") {
    const V = 2 * Math.PI * ((qa - g) / 2);
    C.strokeDasharray = V.toFixed(3), _["aria-valuenow"] = Math.round(y), C.strokeDashoffset = `${((100 - y) / 100 * V).toFixed(3)}px`, M.transform = "rotate(-90deg)";
  }
  return /* @__PURE__ */ j.jsx(ME, {
    className: be(T.root, s),
    style: {
      width: p,
      height: p,
      ...M,
      ...h
    },
    ownerState: R,
    ref: i,
    role: "progressbar",
    ..._,
    ...E,
    children: /* @__PURE__ */ j.jsx(OE, {
      className: T.svg,
      ownerState: R,
      viewBox: `${qa / 2} ${qa / 2} ${qa} ${qa}`,
      children: /* @__PURE__ */ j.jsx(zE, {
        className: T.circle,
        style: C,
        ownerState: R,
        cx: qa,
        cy: qa,
        r: (qa - g) / 2,
        fill: "none",
        strokeWidth: g
      })
    })
  });
});
function wE(n) {
  return gt("MuiIconButton", n);
}
const _y = yt("MuiIconButton", ["root", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorError", "colorInfo", "colorSuccess", "colorWarning", "edgeStart", "edgeEnd", "sizeSmall", "sizeMedium", "sizeLarge", "loading", "loadingIndicator", "loadingWrapper"]), DE = (n) => {
  const {
    classes: l,
    disabled: i,
    color: o,
    edge: s,
    size: f,
    loading: d
  } = n, p = {
    root: ["root", d && "loading", i && "disabled", o !== "default" && `color${oe(o)}`, s && `edge${oe(s)}`, `size${oe(f)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  };
  return xt(p, wE, l);
}, _E = xe(Hi, {
  name: "MuiIconButton",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.loading && l.loading, i.color !== "default" && l[`color${oe(i.color)}`], i.edge && l[`edge${oe(i.edge)}`], l[`size${oe(i.size)}`]];
  }
})(mt(({
  theme: n
}) => ({
  textAlign: "center",
  flex: "0 0 auto",
  fontSize: n.typography.pxToRem(24),
  padding: 8,
  borderRadius: "50%",
  color: (n.vars || n).palette.action.active,
  transition: n.transitions.create("background-color", {
    duration: n.transitions.duration.shortest
  }),
  variants: [{
    props: (l) => !l.disableRipple,
    style: {
      "--IconButton-hoverBg": n.vars ? `rgba(${n.vars.palette.action.activeChannel} / ${n.vars.palette.action.hoverOpacity})` : rt(n.palette.action.active, n.palette.action.hoverOpacity),
      "&:hover": {
        backgroundColor: "var(--IconButton-hoverBg)",
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }
    }
  }, {
    props: {
      edge: "start"
    },
    style: {
      marginLeft: -12
    }
  }, {
    props: {
      edge: "start",
      size: "small"
    },
    style: {
      marginLeft: -3
    }
  }, {
    props: {
      edge: "end"
    },
    style: {
      marginRight: -12
    }
  }, {
    props: {
      edge: "end",
      size: "small"
    },
    style: {
      marginRight: -3
    }
  }]
})), mt(({
  theme: n
}) => ({
  variants: [{
    props: {
      color: "inherit"
    },
    style: {
      color: "inherit"
    }
  }, ...Object.entries(n.palette).filter(Qt()).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      color: (n.vars || n).palette[l].main
    }
  })), ...Object.entries(n.palette).filter(Qt()).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      "--IconButton-hoverBg": n.vars ? `rgba(${(n.vars || n).palette[l].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : rt((n.vars || n).palette[l].main, n.palette.action.hoverOpacity)
    }
  })), {
    props: {
      size: "small"
    },
    style: {
      padding: 5,
      fontSize: n.typography.pxToRem(18)
    }
  }, {
    props: {
      size: "large"
    },
    style: {
      padding: 12,
      fontSize: n.typography.pxToRem(28)
    }
  }],
  [`&.${_y.disabled}`]: {
    backgroundColor: "transparent",
    color: (n.vars || n).palette.action.disabled
  },
  [`&.${_y.loading}`]: {
    color: "transparent"
  }
}))), NE = xe("span", {
  name: "MuiIconButton",
  slot: "LoadingIndicator",
  overridesResolver: (n, l) => l.loadingIndicator
})(({
  theme: n
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  color: (n.vars || n).palette.action.disabled,
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }]
})), av = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiIconButton"
  }), {
    edge: s = !1,
    children: f,
    className: d,
    color: p = "default",
    disabled: h = !1,
    disableFocusRipple: g = !1,
    size: y = "medium",
    id: b,
    loading: E = null,
    loadingIndicator: R,
    ...T
  } = o, C = Rd(b), M = R ?? /* @__PURE__ */ j.jsx(Bd, {
    "aria-labelledby": C,
    color: "inherit",
    size: 16
  }), _ = {
    ...o,
    edge: s,
    color: p,
    disabled: h,
    disableFocusRipple: g,
    loading: E,
    loadingIndicator: M,
    size: y
  }, V = DE(_);
  return /* @__PURE__ */ j.jsxs(_E, {
    id: E ? C : b,
    className: be(V.root, d),
    centerRipple: !0,
    focusRipple: !g,
    disabled: h || E,
    ref: i,
    ...T,
    ownerState: _,
    children: [typeof E == "boolean" && // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ j.jsx("span", {
      className: V.loadingWrapper,
      style: {
        display: "contents"
      },
      children: /* @__PURE__ */ j.jsx(NE, {
        className: V.loadingIndicator,
        ownerState: _,
        children: E && M
      })
    }), f]
  });
}), BE = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"
}), "SuccessOutlined"), $E = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"
}), "ReportProblemOutlined"), jE = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
}), "ErrorOutline"), kE = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"
}), "InfoOutlined"), UE = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), "Close"), LE = (n) => {
  const {
    variant: l,
    color: i,
    severity: o,
    classes: s
  } = n, f = {
    root: ["root", `color${oe(i || o)}`, `${l}${oe(i || o)}`, `${l}`],
    icon: ["icon"],
    message: ["message"],
    action: ["action"]
  };
  return xt(f, CE, s);
}, HE = xe(Nd, {
  name: "MuiAlert",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`${i.variant}${oe(i.color || i.severity)}`]];
  }
})(mt(({
  theme: n
}) => {
  const l = n.palette.mode === "light" ? ki : Ui, i = n.palette.mode === "light" ? Ui : ki;
  return {
    ...n.typography.body2,
    backgroundColor: "transparent",
    display: "flex",
    padding: "6px 16px",
    variants: [...Object.entries(n.palette).filter(Qt(["light"])).map(([o]) => ({
      props: {
        colorSeverity: o,
        variant: "standard"
      },
      style: {
        color: n.vars ? n.vars.palette.Alert[`${o}Color`] : l(n.palette[o].light, 0.6),
        backgroundColor: n.vars ? n.vars.palette.Alert[`${o}StandardBg`] : i(n.palette[o].light, 0.9),
        [`& .${Dy.icon}`]: n.vars ? {
          color: n.vars.palette.Alert[`${o}IconColor`]
        } : {
          color: n.palette[o].main
        }
      }
    })), ...Object.entries(n.palette).filter(Qt(["light"])).map(([o]) => ({
      props: {
        colorSeverity: o,
        variant: "outlined"
      },
      style: {
        color: n.vars ? n.vars.palette.Alert[`${o}Color`] : l(n.palette[o].light, 0.6),
        border: `1px solid ${(n.vars || n).palette[o].light}`,
        [`& .${Dy.icon}`]: n.vars ? {
          color: n.vars.palette.Alert[`${o}IconColor`]
        } : {
          color: n.palette[o].main
        }
      }
    })), ...Object.entries(n.palette).filter(Qt(["dark"])).map(([o]) => ({
      props: {
        colorSeverity: o,
        variant: "filled"
      },
      style: {
        fontWeight: n.typography.fontWeightMedium,
        ...n.vars ? {
          color: n.vars.palette.Alert[`${o}FilledColor`],
          backgroundColor: n.vars.palette.Alert[`${o}FilledBg`]
        } : {
          backgroundColor: n.palette.mode === "dark" ? n.palette[o].dark : n.palette[o].main,
          color: n.palette.getContrastText(n.palette[o].main)
        }
      }
    }))]
  };
})), YE = xe("div", {
  name: "MuiAlert",
  slot: "Icon",
  overridesResolver: (n, l) => l.icon
})({
  marginRight: 12,
  padding: "7px 0",
  display: "flex",
  fontSize: 22,
  opacity: 0.9
}), qE = xe("div", {
  name: "MuiAlert",
  slot: "Message",
  overridesResolver: (n, l) => l.message
})({
  padding: "8px 0",
  minWidth: 0,
  overflow: "auto"
}), VE = xe("div", {
  name: "MuiAlert",
  slot: "Action",
  overridesResolver: (n, l) => l.action
})({
  display: "flex",
  alignItems: "flex-start",
  padding: "4px 0 0 16px",
  marginLeft: "auto",
  marginRight: -8
}), Ny = {
  success: /* @__PURE__ */ j.jsx(BE, {
    fontSize: "inherit"
  }),
  warning: /* @__PURE__ */ j.jsx($E, {
    fontSize: "inherit"
  }),
  error: /* @__PURE__ */ j.jsx(jE, {
    fontSize: "inherit"
  }),
  info: /* @__PURE__ */ j.jsx(kE, {
    fontSize: "inherit"
  })
}, GE = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiAlert"
  }), {
    action: s,
    children: f,
    className: d,
    closeText: p = "Close",
    color: h,
    components: g = {},
    componentsProps: y = {},
    icon: b,
    iconMapping: E = Ny,
    onClose: R,
    role: T = "alert",
    severity: C = "success",
    slotProps: M = {},
    slots: _ = {},
    variant: V = "standard",
    ...N
  } = o, B = {
    ...o,
    color: h,
    severity: C,
    variant: V,
    colorSeverity: h || C
  }, w = LE(B), G = {
    slots: {
      closeButton: g.CloseButton,
      closeIcon: g.CloseIcon,
      ..._
    },
    slotProps: {
      ...y,
      ...M
    }
  }, [Y, W] = Bt("root", {
    ref: i,
    shouldForwardComponentProp: !0,
    className: be(w.root, d),
    elementType: HE,
    externalForwardedProps: {
      ...G,
      ...N
    },
    ownerState: B,
    additionalProps: {
      role: T,
      elevation: 0
    }
  }), [ee, v] = Bt("icon", {
    className: w.icon,
    elementType: YE,
    externalForwardedProps: G,
    ownerState: B
  }), [$, H] = Bt("message", {
    className: w.message,
    elementType: qE,
    externalForwardedProps: G,
    ownerState: B
  }), [P, ae] = Bt("action", {
    className: w.action,
    elementType: VE,
    externalForwardedProps: G,
    ownerState: B
  }), [te, z] = Bt("closeButton", {
    elementType: av,
    externalForwardedProps: G,
    ownerState: B
  }), [K, ne] = Bt("closeIcon", {
    elementType: UE,
    externalForwardedProps: G,
    ownerState: B
  });
  return /* @__PURE__ */ j.jsxs(Y, {
    ...W,
    children: [b !== !1 ? /* @__PURE__ */ j.jsx(ee, {
      ...v,
      children: b || E[C] || Ny[C]
    }) : null, /* @__PURE__ */ j.jsx($, {
      ...H,
      children: f
    }), s != null ? /* @__PURE__ */ j.jsx(P, {
      ...ae,
      children: s
    }) : null, s == null && R ? /* @__PURE__ */ j.jsx(P, {
      ...ae,
      children: /* @__PURE__ */ j.jsx(te, {
        size: "small",
        "aria-label": p,
        title: p,
        color: "inherit",
        onClick: R,
        ...z,
        children: /* @__PURE__ */ j.jsx(K, {
          fontSize: "small",
          ...ne
        })
      })
    }) : null]
  });
});
function XE(n) {
  return gt("MuiTypography", n);
}
yt("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
const QE = {
  primary: !0,
  secondary: !0,
  error: !0,
  info: !0,
  success: !0,
  warning: !0,
  textPrimary: !0,
  textSecondary: !0,
  textDisabled: !0
}, KE = GC(), ZE = (n) => {
  const {
    align: l,
    gutterBottom: i,
    noWrap: o,
    paragraph: s,
    variant: f,
    classes: d
  } = n, p = {
    root: ["root", f, n.align !== "inherit" && `align${oe(l)}`, i && "gutterBottom", o && "noWrap", s && "paragraph"]
  };
  return xt(p, XE, d);
}, JE = xe("span", {
  name: "MuiTypography",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.variant && l[i.variant], i.align !== "inherit" && l[`align${oe(i.align)}`], i.noWrap && l.noWrap, i.gutterBottom && l.gutterBottom, i.paragraph && l.paragraph];
  }
})(mt(({
  theme: n
}) => {
  var l;
  return {
    margin: 0,
    variants: [{
      props: {
        variant: "inherit"
      },
      style: {
        // Some elements, like <button> on Chrome have default font that doesn't inherit, reset this.
        font: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    }, ...Object.entries(n.typography).filter(([i, o]) => i !== "inherit" && o && typeof o == "object").map(([i, o]) => ({
      props: {
        variant: i
      },
      style: o
    })), ...Object.entries(n.palette).filter(Qt()).map(([i]) => ({
      props: {
        color: i
      },
      style: {
        color: (n.vars || n).palette[i].main
      }
    })), ...Object.entries(((l = n.palette) == null ? void 0 : l.text) || {}).filter(([, i]) => typeof i == "string").map(([i]) => ({
      props: {
        color: `text${oe(i)}`
      },
      style: {
        color: (n.vars || n).palette.text[i]
      }
    })), {
      props: ({
        ownerState: i
      }) => i.align !== "inherit",
      style: {
        textAlign: "var(--Typography-textAlign)"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.noWrap,
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.gutterBottom,
      style: {
        marginBottom: "0.35em"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.paragraph,
      style: {
        marginBottom: 16
      }
    }]
  };
})), By = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  inherit: "p"
}, Ke = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const {
    color: o,
    ...s
  } = vt({
    props: l,
    name: "MuiTypography"
  }), f = !QE[o], d = KE({
    ...s,
    ...f && {
      color: o
    }
  }), {
    align: p = "inherit",
    className: h,
    component: g,
    gutterBottom: y = !1,
    noWrap: b = !1,
    paragraph: E = !1,
    variant: R = "body1",
    variantMapping: T = By,
    ...C
  } = d, M = {
    ...d,
    align: p,
    color: o,
    className: h,
    component: g,
    gutterBottom: y,
    noWrap: b,
    paragraph: E,
    variant: R,
    variantMapping: T
  }, _ = g || (E ? "p" : T[R] || By[R]) || "span", V = ZE(M);
  return /* @__PURE__ */ j.jsx(JE, {
    as: _,
    ref: i,
    className: be(V.root, h),
    ...C,
    ownerState: M,
    style: {
      ...p !== "inherit" && {
        "--Typography-textAlign": p
      },
      ...C.style
    }
  });
});
function PE(n) {
  return typeof n == "function" ? n() : n;
}
const IE = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const {
    children: o,
    container: s,
    disablePortal: f = !1
  } = l, [d, p] = x.useState(null), h = da(/* @__PURE__ */ x.isValidElement(o) ? as(o) : null, i);
  if (Cr(() => {
    f || p(PE(s) || document.body);
  }, [s, f]), Cr(() => {
    if (d && !f)
      return cy(i, d), () => {
        cy(i, null);
      };
  }, [i, d, f]), f) {
    if (/* @__PURE__ */ x.isValidElement(o)) {
      const g = {
        ref: h
      };
      return /* @__PURE__ */ x.cloneElement(o, g);
    }
    return o;
  }
  return d && /* @__PURE__ */ tv.createPortal(o, d);
}), FE = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"
}), "Cancel");
function WE(n) {
  return gt("MuiChip", n);
}
const Re = yt("MuiChip", ["root", "sizeSmall", "sizeMedium", "colorDefault", "colorError", "colorInfo", "colorPrimary", "colorSecondary", "colorSuccess", "colorWarning", "disabled", "clickable", "clickableColorPrimary", "clickableColorSecondary", "deletable", "deletableColorPrimary", "deletableColorSecondary", "outlined", "filled", "outlinedPrimary", "outlinedSecondary", "filledPrimary", "filledSecondary", "avatar", "avatarSmall", "avatarMedium", "avatarColorPrimary", "avatarColorSecondary", "icon", "iconSmall", "iconMedium", "iconColorPrimary", "iconColorSecondary", "label", "labelSmall", "labelMedium", "deleteIcon", "deleteIconSmall", "deleteIconMedium", "deleteIconColorPrimary", "deleteIconColorSecondary", "deleteIconOutlinedColorPrimary", "deleteIconOutlinedColorSecondary", "deleteIconFilledColorPrimary", "deleteIconFilledColorSecondary", "focusVisible"]), eT = (n) => {
  const {
    classes: l,
    disabled: i,
    size: o,
    color: s,
    iconColor: f,
    onDelete: d,
    clickable: p,
    variant: h
  } = n, g = {
    root: ["root", h, i && "disabled", `size${oe(o)}`, `color${oe(s)}`, p && "clickable", p && `clickableColor${oe(s)}`, d && "deletable", d && `deletableColor${oe(s)}`, `${h}${oe(s)}`],
    label: ["label", `label${oe(o)}`],
    avatar: ["avatar", `avatar${oe(o)}`, `avatarColor${oe(s)}`],
    icon: ["icon", `icon${oe(o)}`, `iconColor${oe(f)}`],
    deleteIcon: ["deleteIcon", `deleteIcon${oe(o)}`, `deleteIconColor${oe(s)}`, `deleteIcon${oe(h)}Color${oe(s)}`]
  };
  return xt(g, WE, l);
}, tT = xe("div", {
  name: "MuiChip",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n, {
      color: o,
      iconColor: s,
      clickable: f,
      onDelete: d,
      size: p,
      variant: h
    } = i;
    return [{
      [`& .${Re.avatar}`]: l.avatar
    }, {
      [`& .${Re.avatar}`]: l[`avatar${oe(p)}`]
    }, {
      [`& .${Re.avatar}`]: l[`avatarColor${oe(o)}`]
    }, {
      [`& .${Re.icon}`]: l.icon
    }, {
      [`& .${Re.icon}`]: l[`icon${oe(p)}`]
    }, {
      [`& .${Re.icon}`]: l[`iconColor${oe(s)}`]
    }, {
      [`& .${Re.deleteIcon}`]: l.deleteIcon
    }, {
      [`& .${Re.deleteIcon}`]: l[`deleteIcon${oe(p)}`]
    }, {
      [`& .${Re.deleteIcon}`]: l[`deleteIconColor${oe(o)}`]
    }, {
      [`& .${Re.deleteIcon}`]: l[`deleteIcon${oe(h)}Color${oe(o)}`]
    }, l.root, l[`size${oe(p)}`], l[`color${oe(o)}`], f && l.clickable, f && o !== "default" && l[`clickableColor${oe(o)})`], d && l.deletable, d && o !== "default" && l[`deletableColor${oe(o)}`], l[h], l[`${h}${oe(o)}`]];
  }
})(mt(({
  theme: n
}) => {
  const l = n.palette.mode === "light" ? n.palette.grey[700] : n.palette.grey[300];
  return {
    maxWidth: "100%",
    fontFamily: n.typography.fontFamily,
    fontSize: n.typography.pxToRem(13),
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 32,
    color: (n.vars || n).palette.text.primary,
    backgroundColor: (n.vars || n).palette.action.selected,
    borderRadius: 32 / 2,
    whiteSpace: "nowrap",
    transition: n.transitions.create(["background-color", "box-shadow"]),
    // reset cursor explicitly in case ButtonBase is used
    cursor: "unset",
    // We disable the focus ring for mouse, touch and keyboard users.
    outline: 0,
    textDecoration: "none",
    border: 0,
    // Remove `button` border
    padding: 0,
    // Remove `button` padding
    verticalAlign: "middle",
    boxSizing: "border-box",
    [`&.${Re.disabled}`]: {
      opacity: (n.vars || n).palette.action.disabledOpacity,
      pointerEvents: "none"
    },
    [`& .${Re.avatar}`]: {
      marginLeft: 5,
      marginRight: -6,
      width: 24,
      height: 24,
      color: n.vars ? n.vars.palette.Chip.defaultAvatarColor : l,
      fontSize: n.typography.pxToRem(12)
    },
    [`& .${Re.avatarColorPrimary}`]: {
      color: (n.vars || n).palette.primary.contrastText,
      backgroundColor: (n.vars || n).palette.primary.dark
    },
    [`& .${Re.avatarColorSecondary}`]: {
      color: (n.vars || n).palette.secondary.contrastText,
      backgroundColor: (n.vars || n).palette.secondary.dark
    },
    [`& .${Re.avatarSmall}`]: {
      marginLeft: 4,
      marginRight: -4,
      width: 18,
      height: 18,
      fontSize: n.typography.pxToRem(10)
    },
    [`& .${Re.icon}`]: {
      marginLeft: 5,
      marginRight: -6
    },
    [`& .${Re.deleteIcon}`]: {
      WebkitTapHighlightColor: "transparent",
      color: n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / 0.26)` : rt(n.palette.text.primary, 0.26),
      fontSize: 22,
      cursor: "pointer",
      margin: "0 5px 0 -6px",
      "&:hover": {
        color: n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / 0.4)` : rt(n.palette.text.primary, 0.4)
      }
    },
    variants: [{
      props: {
        size: "small"
      },
      style: {
        height: 24,
        [`& .${Re.icon}`]: {
          fontSize: 18,
          marginLeft: 4,
          marginRight: -4
        },
        [`& .${Re.deleteIcon}`]: {
          fontSize: 16,
          marginRight: 4,
          marginLeft: -4
        }
      }
    }, ...Object.entries(n.palette).filter(Qt(["contrastText"])).map(([i]) => ({
      props: {
        color: i
      },
      style: {
        backgroundColor: (n.vars || n).palette[i].main,
        color: (n.vars || n).palette[i].contrastText,
        [`& .${Re.deleteIcon}`]: {
          color: n.vars ? `rgba(${n.vars.palette[i].contrastTextChannel} / 0.7)` : rt(n.palette[i].contrastText, 0.7),
          "&:hover, &:active": {
            color: (n.vars || n).palette[i].contrastText
          }
        }
      }
    })), {
      props: (i) => i.iconColor === i.color,
      style: {
        [`& .${Re.icon}`]: {
          color: n.vars ? n.vars.palette.Chip.defaultIconColor : l
        }
      }
    }, {
      props: (i) => i.iconColor === i.color && i.color !== "default",
      style: {
        [`& .${Re.icon}`]: {
          color: "inherit"
        }
      }
    }, {
      props: {
        onDelete: !0
      },
      style: {
        [`&.${Re.focusVisible}`]: {
          backgroundColor: n.vars ? `rgba(${n.vars.palette.action.selectedChannel} / calc(${n.vars.palette.action.selectedOpacity} + ${n.vars.palette.action.focusOpacity}))` : rt(n.palette.action.selected, n.palette.action.selectedOpacity + n.palette.action.focusOpacity)
        }
      }
    }, ...Object.entries(n.palette).filter(Qt(["dark"])).map(([i]) => ({
      props: {
        color: i,
        onDelete: !0
      },
      style: {
        [`&.${Re.focusVisible}`]: {
          background: (n.vars || n).palette[i].dark
        }
      }
    })), {
      props: {
        clickable: !0
      },
      style: {
        userSelect: "none",
        WebkitTapHighlightColor: "transparent",
        cursor: "pointer",
        "&:hover": {
          backgroundColor: n.vars ? `rgba(${n.vars.palette.action.selectedChannel} / calc(${n.vars.palette.action.selectedOpacity} + ${n.vars.palette.action.hoverOpacity}))` : rt(n.palette.action.selected, n.palette.action.selectedOpacity + n.palette.action.hoverOpacity)
        },
        [`&.${Re.focusVisible}`]: {
          backgroundColor: n.vars ? `rgba(${n.vars.palette.action.selectedChannel} / calc(${n.vars.palette.action.selectedOpacity} + ${n.vars.palette.action.focusOpacity}))` : rt(n.palette.action.selected, n.palette.action.selectedOpacity + n.palette.action.focusOpacity)
        },
        "&:active": {
          boxShadow: (n.vars || n).shadows[1]
        }
      }
    }, ...Object.entries(n.palette).filter(Qt(["dark"])).map(([i]) => ({
      props: {
        color: i,
        clickable: !0
      },
      style: {
        [`&:hover, &.${Re.focusVisible}`]: {
          backgroundColor: (n.vars || n).palette[i].dark
        }
      }
    })), {
      props: {
        variant: "outlined"
      },
      style: {
        backgroundColor: "transparent",
        border: n.vars ? `1px solid ${n.vars.palette.Chip.defaultBorder}` : `1px solid ${n.palette.mode === "light" ? n.palette.grey[400] : n.palette.grey[700]}`,
        [`&.${Re.clickable}:hover`]: {
          backgroundColor: (n.vars || n).palette.action.hover
        },
        [`&.${Re.focusVisible}`]: {
          backgroundColor: (n.vars || n).palette.action.focus
        },
        [`& .${Re.avatar}`]: {
          marginLeft: 4
        },
        [`& .${Re.avatarSmall}`]: {
          marginLeft: 2
        },
        [`& .${Re.icon}`]: {
          marginLeft: 4
        },
        [`& .${Re.iconSmall}`]: {
          marginLeft: 2
        },
        [`& .${Re.deleteIcon}`]: {
          marginRight: 5
        },
        [`& .${Re.deleteIconSmall}`]: {
          marginRight: 3
        }
      }
    }, ...Object.entries(n.palette).filter(Qt()).map(([i]) => ({
      props: {
        variant: "outlined",
        color: i
      },
      style: {
        color: (n.vars || n).palette[i].main,
        border: `1px solid ${n.vars ? `rgba(${n.vars.palette[i].mainChannel} / 0.7)` : rt(n.palette[i].main, 0.7)}`,
        [`&.${Re.clickable}:hover`]: {
          backgroundColor: n.vars ? `rgba(${n.vars.palette[i].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : rt(n.palette[i].main, n.palette.action.hoverOpacity)
        },
        [`&.${Re.focusVisible}`]: {
          backgroundColor: n.vars ? `rgba(${n.vars.palette[i].mainChannel} / ${n.vars.palette.action.focusOpacity})` : rt(n.palette[i].main, n.palette.action.focusOpacity)
        },
        [`& .${Re.deleteIcon}`]: {
          color: n.vars ? `rgba(${n.vars.palette[i].mainChannel} / 0.7)` : rt(n.palette[i].main, 0.7),
          "&:hover, &:active": {
            color: (n.vars || n).palette[i].main
          }
        }
      }
    }))]
  };
})), nT = xe("span", {
  name: "MuiChip",
  slot: "Label",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n, {
      size: o
    } = i;
    return [l.label, l[`label${oe(o)}`]];
  }
})({
  overflow: "hidden",
  textOverflow: "ellipsis",
  paddingLeft: 12,
  paddingRight: 12,
  whiteSpace: "nowrap",
  variants: [{
    props: {
      variant: "outlined"
    },
    style: {
      paddingLeft: 11,
      paddingRight: 11
    }
  }, {
    props: {
      size: "small"
    },
    style: {
      paddingLeft: 8,
      paddingRight: 8
    }
  }, {
    props: {
      size: "small",
      variant: "outlined"
    },
    style: {
      paddingLeft: 7,
      paddingRight: 7
    }
  }]
});
function $y(n) {
  return n.key === "Backspace" || n.key === "Delete";
}
const wi = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiChip"
  }), {
    avatar: s,
    className: f,
    clickable: d,
    color: p = "default",
    component: h,
    deleteIcon: g,
    disabled: y = !1,
    icon: b,
    label: E,
    onClick: R,
    onDelete: T,
    onKeyDown: C,
    onKeyUp: M,
    size: _ = "medium",
    variant: V = "filled",
    tabIndex: N,
    skipFocusWhenDisabled: B = !1,
    // TODO v6: Rename to `focusableWhenDisabled`.
    ...w
  } = o, G = x.useRef(null), Y = da(G, i), W = (le) => {
    le.stopPropagation(), T && T(le);
  }, ee = (le) => {
    le.currentTarget === le.target && $y(le) && le.preventDefault(), C && C(le);
  }, v = (le) => {
    le.currentTarget === le.target && T && $y(le) && T(le), M && M(le);
  }, $ = d !== !1 && R ? !0 : d, H = $ || T ? Hi : h || "div", P = {
    ...o,
    component: H,
    disabled: y,
    size: _,
    color: p,
    iconColor: /* @__PURE__ */ x.isValidElement(b) && b.props.color || p,
    onDelete: !!T,
    clickable: $,
    variant: V
  }, ae = eT(P), te = H === Hi ? {
    component: h || "div",
    focusVisibleClassName: ae.focusVisible,
    ...T && {
      disableRipple: !0
    }
  } : {};
  let z = null;
  T && (z = g && /* @__PURE__ */ x.isValidElement(g) ? /* @__PURE__ */ x.cloneElement(g, {
    className: be(g.props.className, ae.deleteIcon),
    onClick: W
  }) : /* @__PURE__ */ j.jsx(FE, {
    className: be(ae.deleteIcon),
    onClick: W
  }));
  let K = null;
  s && /* @__PURE__ */ x.isValidElement(s) && (K = /* @__PURE__ */ x.cloneElement(s, {
    className: be(ae.avatar, s.props.className)
  }));
  let ne = null;
  return b && /* @__PURE__ */ x.isValidElement(b) && (ne = /* @__PURE__ */ x.cloneElement(b, {
    className: be(ae.icon, b.props.className)
  })), /* @__PURE__ */ j.jsxs(tT, {
    as: H,
    className: be(ae.root, f),
    disabled: $ && y ? !0 : void 0,
    onClick: R,
    onKeyDown: ee,
    onKeyUp: v,
    ref: Y,
    tabIndex: B && y ? -1 : N,
    ownerState: P,
    ...te,
    ...w,
    children: [K || ne, /* @__PURE__ */ j.jsx(nT, {
      className: be(ae.label),
      ownerState: P,
      children: E
    }), z]
  });
}), aT = {
  entering: {
    opacity: 1
  },
  entered: {
    opacity: 1
  }
}, lT = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = ha(), s = {
    enter: o.transitions.duration.enteringScreen,
    exit: o.transitions.duration.leavingScreen
  }, {
    addEndListener: f,
    appear: d = !0,
    children: p,
    easing: h,
    in: g,
    onEnter: y,
    onEntered: b,
    onEntering: E,
    onExit: R,
    onExited: T,
    onExiting: C,
    style: M,
    timeout: _ = s,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: V = Gn,
    ...N
  } = l, B = x.useRef(null), w = da(B, as(p), i), G = (ae) => (te) => {
    if (ae) {
      const z = B.current;
      te === void 0 ? ae(z) : ae(z, te);
    }
  }, Y = G(E), W = G((ae, te) => {
    nv(ae);
    const z = ku({
      style: M,
      timeout: _,
      easing: h
    }, {
      mode: "enter"
    });
    ae.style.webkitTransition = o.transitions.create("opacity", z), ae.style.transition = o.transitions.create("opacity", z), y && y(ae, te);
  }), ee = G(b), v = G(C), $ = G((ae) => {
    const te = ku({
      style: M,
      timeout: _,
      easing: h
    }, {
      mode: "exit"
    });
    ae.style.webkitTransition = o.transitions.create("opacity", te), ae.style.transition = o.transitions.create("opacity", te), R && R(ae);
  }), H = G(T), P = (ae) => {
    f && f(B.current, ae);
  };
  return /* @__PURE__ */ j.jsx(V, {
    appear: d,
    in: g,
    nodeRef: B,
    onEnter: W,
    onEntered: ee,
    onEntering: Y,
    onExit: $,
    onExited: H,
    onExiting: v,
    addEndListener: P,
    timeout: _,
    ...N,
    children: (ae, {
      ownerState: te,
      ...z
    }) => /* @__PURE__ */ x.cloneElement(p, {
      style: {
        opacity: 0,
        visibility: ae === "exited" && !g ? "hidden" : void 0,
        ...aT[ae],
        ...M,
        ...p.props.style
      },
      ref: w,
      ...z
    })
  });
});
function rT(n) {
  return gt("MuiBackdrop", n);
}
yt("MuiBackdrop", ["root", "invisible"]);
const iT = (n) => {
  const {
    classes: l,
    invisible: i
  } = n;
  return xt({
    root: ["root", i && "invisible"]
  }, rT, l);
}, oT = xe("div", {
  name: "MuiBackdrop",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.invisible && l.invisible];
  }
})({
  position: "fixed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  WebkitTapHighlightColor: "transparent",
  variants: [{
    props: {
      invisible: !0
    },
    style: {
      backgroundColor: "transparent"
    }
  }]
}), uT = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiBackdrop"
  }), {
    children: s,
    className: f,
    component: d = "div",
    invisible: p = !1,
    open: h,
    components: g = {},
    componentsProps: y = {},
    slotProps: b = {},
    slots: E = {},
    TransitionComponent: R,
    transitionDuration: T,
    ...C
  } = o, M = {
    ...o,
    component: d,
    invisible: p
  }, _ = iT(M), V = {
    transition: R,
    root: g.Root,
    ...E
  }, N = {
    ...y,
    ...b
  }, B = {
    slots: V,
    slotProps: N
  }, [w, G] = Bt("root", {
    elementType: oT,
    externalForwardedProps: B,
    className: be(_.root, f),
    ownerState: M
  }), [Y, W] = Bt("transition", {
    elementType: lT,
    externalForwardedProps: B,
    ownerState: M
  });
  return /* @__PURE__ */ j.jsx(Y, {
    in: h,
    timeout: T,
    ...C,
    ...W,
    children: /* @__PURE__ */ j.jsx(w, {
      "aria-hidden": !0,
      ...G,
      classes: _,
      ref: i,
      children: s
    })
  });
});
function sT(n) {
  const {
    badgeContent: l,
    invisible: i = !1,
    max: o = 99,
    showZero: s = !1
  } = n, f = U0({
    badgeContent: l,
    max: o
  });
  let d = i;
  i === !1 && l === 0 && !s && (d = !0);
  const {
    badgeContent: p,
    max: h = o
  } = d ? f : n, g = p && Number(p) > h ? `${h}+` : p;
  return {
    badgeContent: p,
    invisible: d,
    max: h,
    displayValue: g
  };
}
function cT(n) {
  return gt("MuiBadge", n);
}
const Va = yt("MuiBadge", [
  "root",
  "badge",
  "dot",
  "standard",
  "anchorOriginTopRight",
  "anchorOriginBottomRight",
  "anchorOriginTopLeft",
  "anchorOriginBottomLeft",
  "invisible",
  "colorError",
  "colorInfo",
  "colorPrimary",
  "colorSecondary",
  "colorSuccess",
  "colorWarning",
  "overlapRectangular",
  "overlapCircular",
  // TODO: v6 remove the overlap value from these class keys
  "anchorOriginTopLeftCircular",
  "anchorOriginTopLeftRectangular",
  "anchorOriginTopRightCircular",
  "anchorOriginTopRightRectangular",
  "anchorOriginBottomLeftCircular",
  "anchorOriginBottomLeftRectangular",
  "anchorOriginBottomRightCircular",
  "anchorOriginBottomRightRectangular"
]), $f = 10, jf = 4, fT = (n) => {
  const {
    color: l,
    anchorOrigin: i,
    invisible: o,
    overlap: s,
    variant: f,
    classes: d = {}
  } = n, p = {
    root: ["root"],
    badge: ["badge", f, o && "invisible", `anchorOrigin${oe(i.vertical)}${oe(i.horizontal)}`, `anchorOrigin${oe(i.vertical)}${oe(i.horizontal)}${oe(s)}`, `overlap${oe(s)}`, l !== "default" && `color${oe(l)}`]
  };
  return xt(p, cT, d);
}, dT = xe("span", {
  name: "MuiBadge",
  slot: "Root",
  overridesResolver: (n, l) => l.root
})({
  position: "relative",
  display: "inline-flex",
  // For correct alignment with the text.
  verticalAlign: "middle",
  flexShrink: 0
}), pT = xe("span", {
  name: "MuiBadge",
  slot: "Badge",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.badge, l[i.variant], l[`anchorOrigin${oe(i.anchorOrigin.vertical)}${oe(i.anchorOrigin.horizontal)}${oe(i.overlap)}`], i.color !== "default" && l[`color${oe(i.color)}`], i.invisible && l.invisible];
  }
})(mt(({
  theme: n
}) => ({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
  position: "absolute",
  boxSizing: "border-box",
  fontFamily: n.typography.fontFamily,
  fontWeight: n.typography.fontWeightMedium,
  fontSize: n.typography.pxToRem(12),
  minWidth: $f * 2,
  lineHeight: 1,
  padding: "0 6px",
  height: $f * 2,
  borderRadius: $f,
  zIndex: 1,
  // Render the badge on top of potential ripples.
  transition: n.transitions.create("transform", {
    easing: n.transitions.easing.easeInOut,
    duration: n.transitions.duration.enteringScreen
  }),
  variants: [...Object.entries(n.palette).filter(Qt(["contrastText"])).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      backgroundColor: (n.vars || n).palette[l].main,
      color: (n.vars || n).palette[l].contrastText
    }
  })), {
    props: {
      variant: "dot"
    },
    style: {
      borderRadius: jf,
      height: jf * 2,
      minWidth: jf * 2,
      padding: 0
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "right" && l.overlap === "rectangular",
    style: {
      top: 0,
      right: 0,
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "right" && l.overlap === "rectangular",
    style: {
      bottom: 0,
      right: 0,
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "left" && l.overlap === "rectangular",
    style: {
      top: 0,
      left: 0,
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "left" && l.overlap === "rectangular",
    style: {
      bottom: 0,
      left: 0,
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "right" && l.overlap === "circular",
    style: {
      top: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "right" && l.overlap === "circular",
    style: {
      bottom: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "left" && l.overlap === "circular",
    style: {
      top: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "left" && l.overlap === "circular",
    style: {
      bottom: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${Va.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: {
      invisible: !0
    },
    style: {
      transition: n.transitions.create("transform", {
        easing: n.transitions.easing.easeInOut,
        duration: n.transitions.duration.leavingScreen
      })
    }
  }]
})));
function jy(n) {
  return {
    vertical: (n == null ? void 0 : n.vertical) ?? "top",
    horizontal: (n == null ? void 0 : n.horizontal) ?? "right"
  };
}
const hT = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiBadge"
  }), {
    anchorOrigin: s,
    className: f,
    classes: d,
    component: p,
    components: h = {},
    componentsProps: g = {},
    children: y,
    overlap: b = "rectangular",
    color: E = "default",
    invisible: R = !1,
    max: T = 99,
    badgeContent: C,
    slots: M,
    slotProps: _,
    showZero: V = !1,
    variant: N = "standard",
    ...B
  } = o, {
    badgeContent: w,
    invisible: G,
    max: Y,
    displayValue: W
  } = sT({
    max: T,
    invisible: R,
    badgeContent: C,
    showZero: V
  }), ee = U0({
    anchorOrigin: jy(s),
    color: E,
    overlap: b,
    variant: N,
    badgeContent: C
  }), v = G || w == null && N !== "dot", {
    color: $ = E,
    overlap: H = b,
    anchorOrigin: P,
    variant: ae = N
  } = v ? ee : o, te = jy(P), z = ae !== "dot" ? W : void 0, K = {
    ...o,
    badgeContent: w,
    invisible: v,
    max: Y,
    displayValue: z,
    showZero: V,
    anchorOrigin: te,
    color: $,
    overlap: H,
    variant: ae
  }, ne = fT(K), le = {
    slots: {
      root: (M == null ? void 0 : M.root) ?? h.Root,
      badge: (M == null ? void 0 : M.badge) ?? h.Badge
    },
    slotProps: {
      root: (_ == null ? void 0 : _.root) ?? g.root,
      badge: (_ == null ? void 0 : _.badge) ?? g.badge
    }
  }, [me, O] = Bt("root", {
    elementType: dT,
    externalForwardedProps: {
      ...le,
      ...B
    },
    ownerState: K,
    className: be(ne.root, f),
    ref: i,
    additionalProps: {
      as: p
    }
  }), [Q, re] = Bt("badge", {
    elementType: pT,
    externalForwardedProps: le,
    ownerState: K,
    className: ne.badge
  });
  return /* @__PURE__ */ j.jsxs(me, {
    ...O,
    children: [y, /* @__PURE__ */ j.jsx(Q, {
      ...re,
      children: z
    })]
  });
}), mT = yt("MuiBox", ["root"]), gT = Li(), ht = a2({
  themeId: Hn,
  defaultTheme: gT,
  defaultClassName: mT.root,
  generateClassName: O0.generate
});
function yT(n) {
  return gt("MuiButton", n);
}
const gl = yt("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "loading", "loadingWrapper", "loadingIconPlaceholder", "loadingIndicator", "loadingPositionCenter", "loadingPositionStart", "loadingPositionEnd"]), vT = /* @__PURE__ */ x.createContext({}), bT = /* @__PURE__ */ x.createContext(void 0), ST = (n) => {
  const {
    color: l,
    disableElevation: i,
    fullWidth: o,
    size: s,
    variant: f,
    loading: d,
    loadingPosition: p,
    classes: h
  } = n, g = {
    root: ["root", d && "loading", f, `${f}${oe(l)}`, `size${oe(s)}`, `${f}Size${oe(s)}`, `color${oe(l)}`, i && "disableElevation", o && "fullWidth", d && `loadingPosition${oe(p)}`],
    startIcon: ["icon", "startIcon", `iconSize${oe(s)}`],
    endIcon: ["icon", "endIcon", `iconSize${oe(s)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  }, y = xt(g, yT, h);
  return {
    ...h,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...y
  };
}, lv = [{
  props: {
    size: "small"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }
}, {
  props: {
    size: "medium"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }
}, {
  props: {
    size: "large"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }
}], xT = xe(Hi, {
  shouldForwardProp: (n) => ls(n) || n === "classes",
  name: "MuiButton",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`${i.variant}${oe(i.color)}`], l[`size${oe(i.size)}`], l[`${i.variant}Size${oe(i.size)}`], i.color === "inherit" && l.colorInherit, i.disableElevation && l.disableElevation, i.fullWidth && l.fullWidth, i.loading && l.loading];
  }
})(mt(({
  theme: n
}) => {
  const l = n.palette.mode === "light" ? n.palette.grey[300] : n.palette.grey[800], i = n.palette.mode === "light" ? n.palette.grey.A100 : n.palette.grey[700];
  return {
    ...n.typography.button,
    minWidth: 64,
    padding: "6px 16px",
    border: 0,
    borderRadius: (n.vars || n).shape.borderRadius,
    transition: n.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
      duration: n.transitions.duration.short
    }),
    "&:hover": {
      textDecoration: "none"
    },
    [`&.${gl.disabled}`]: {
      color: (n.vars || n).palette.action.disabled
    },
    variants: [{
      props: {
        variant: "contained"
      },
      style: {
        color: "var(--variant-containedColor)",
        backgroundColor: "var(--variant-containedBg)",
        boxShadow: (n.vars || n).shadows[2],
        "&:hover": {
          boxShadow: (n.vars || n).shadows[4],
          // Reset on touch devices, it doesn't add specificity
          "@media (hover: none)": {
            boxShadow: (n.vars || n).shadows[2]
          }
        },
        "&:active": {
          boxShadow: (n.vars || n).shadows[8]
        },
        [`&.${gl.focusVisible}`]: {
          boxShadow: (n.vars || n).shadows[6]
        },
        [`&.${gl.disabled}`]: {
          color: (n.vars || n).palette.action.disabled,
          boxShadow: (n.vars || n).shadows[0],
          backgroundColor: (n.vars || n).palette.action.disabledBackground
        }
      }
    }, {
      props: {
        variant: "outlined"
      },
      style: {
        padding: "5px 15px",
        border: "1px solid currentColor",
        borderColor: "var(--variant-outlinedBorder, currentColor)",
        backgroundColor: "var(--variant-outlinedBg)",
        color: "var(--variant-outlinedColor)",
        [`&.${gl.disabled}`]: {
          border: `1px solid ${(n.vars || n).palette.action.disabledBackground}`
        }
      }
    }, {
      props: {
        variant: "text"
      },
      style: {
        padding: "6px 8px",
        color: "var(--variant-textColor)",
        backgroundColor: "var(--variant-textBg)"
      }
    }, ...Object.entries(n.palette).filter(Qt()).map(([o]) => ({
      props: {
        color: o
      },
      style: {
        "--variant-textColor": (n.vars || n).palette[o].main,
        "--variant-outlinedColor": (n.vars || n).palette[o].main,
        "--variant-outlinedBorder": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / 0.5)` : rt(n.palette[o].main, 0.5),
        "--variant-containedColor": (n.vars || n).palette[o].contrastText,
        "--variant-containedBg": (n.vars || n).palette[o].main,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": (n.vars || n).palette[o].dark,
            "--variant-textBg": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : rt(n.palette[o].main, n.palette.action.hoverOpacity),
            "--variant-outlinedBorder": (n.vars || n).palette[o].main,
            "--variant-outlinedBg": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : rt(n.palette[o].main, n.palette.action.hoverOpacity)
          }
        }
      }
    })), {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit",
        borderColor: "currentColor",
        "--variant-containedBg": n.vars ? n.vars.palette.Button.inheritContainedBg : l,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": n.vars ? n.vars.palette.Button.inheritContainedHoverBg : i,
            "--variant-textBg": n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / ${n.vars.palette.action.hoverOpacity})` : rt(n.palette.text.primary, n.palette.action.hoverOpacity),
            "--variant-outlinedBg": n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / ${n.vars.palette.action.hoverOpacity})` : rt(n.palette.text.primary, n.palette.action.hoverOpacity)
          }
        }
      }
    }, {
      props: {
        size: "small",
        variant: "text"
      },
      style: {
        padding: "4px 5px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "text"
      },
      style: {
        padding: "8px 11px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "outlined"
      },
      style: {
        padding: "3px 9px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "outlined"
      },
      style: {
        padding: "7px 21px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "contained"
      },
      style: {
        padding: "4px 10px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "contained"
      },
      style: {
        padding: "8px 22px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        disableElevation: !0
      },
      style: {
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none"
        },
        [`&.${gl.focusVisible}`]: {
          boxShadow: "none"
        },
        "&:active": {
          boxShadow: "none"
        },
        [`&.${gl.disabled}`]: {
          boxShadow: "none"
        }
      }
    }, {
      props: {
        fullWidth: !0
      },
      style: {
        width: "100%"
      }
    }, {
      props: {
        loadingPosition: "center"
      },
      style: {
        transition: n.transitions.create(["background-color", "box-shadow", "border-color"], {
          duration: n.transitions.duration.short
        }),
        [`&.${gl.loading}`]: {
          color: "transparent"
        }
      }
    }]
  };
})), CT = xe("span", {
  name: "MuiButton",
  slot: "StartIcon",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.startIcon, i.loading && l.startIconLoadingStart, l[`iconSize${oe(i.size)}`]];
  }
})(({
  theme: n
}) => ({
  display: "inherit",
  marginRight: 8,
  marginLeft: -4,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginLeft: -2
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0
    },
    style: {
      transition: n.transitions.create(["opacity"], {
        duration: n.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginRight: -8
    }
  }, ...lv]
})), ET = xe("span", {
  name: "MuiButton",
  slot: "EndIcon",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.endIcon, i.loading && l.endIconLoadingEnd, l[`iconSize${oe(i.size)}`]];
  }
})(({
  theme: n
}) => ({
  display: "inherit",
  marginRight: -4,
  marginLeft: 8,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginRight: -2
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0
    },
    style: {
      transition: n.transitions.create(["opacity"], {
        duration: n.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginLeft: -8
    }
  }, ...lv]
})), TT = xe("span", {
  name: "MuiButton",
  slot: "LoadingIndicator",
  overridesResolver: (n, l) => l.loadingIndicator
})(({
  theme: n
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }, {
    props: {
      loadingPosition: "start"
    },
    style: {
      left: 14
    }
  }, {
    props: {
      loadingPosition: "start",
      size: "small"
    },
    style: {
      left: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "start"
    },
    style: {
      left: 6
    }
  }, {
    props: {
      loadingPosition: "center"
    },
    style: {
      left: "50%",
      transform: "translate(-50%)",
      color: (n.vars || n).palette.action.disabled
    }
  }, {
    props: {
      loadingPosition: "end"
    },
    style: {
      right: 14
    }
  }, {
    props: {
      loadingPosition: "end",
      size: "small"
    },
    style: {
      right: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "end"
    },
    style: {
      right: 6
    }
  }, {
    props: {
      loadingPosition: "start",
      fullWidth: !0
    },
    style: {
      position: "relative",
      left: -10
    }
  }, {
    props: {
      loadingPosition: "end",
      fullWidth: !0
    },
    style: {
      position: "relative",
      right: -10
    }
  }]
})), ky = xe("span", {
  name: "MuiButton",
  slot: "LoadingIconPlaceholder",
  overridesResolver: (n, l) => l.loadingIconPlaceholder
})({
  display: "inline-block",
  width: "1em",
  height: "1em"
}), Cu = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = x.useContext(vT), s = x.useContext(bT), f = ji(o, l), d = vt({
    props: f,
    name: "MuiButton"
  }), {
    children: p,
    color: h = "primary",
    component: g = "button",
    className: y,
    disabled: b = !1,
    disableElevation: E = !1,
    disableFocusRipple: R = !1,
    endIcon: T,
    focusVisibleClassName: C,
    fullWidth: M = !1,
    id: _,
    loading: V = null,
    loadingIndicator: N,
    loadingPosition: B = "center",
    size: w = "medium",
    startIcon: G,
    type: Y,
    variant: W = "text",
    ...ee
  } = d, v = Rd(_), $ = N ?? /* @__PURE__ */ j.jsx(Bd, {
    "aria-labelledby": v,
    color: "inherit",
    size: 16
  }), H = {
    ...d,
    color: h,
    component: g,
    disabled: b,
    disableElevation: E,
    disableFocusRipple: R,
    fullWidth: M,
    loading: V,
    loadingIndicator: $,
    loadingPosition: B,
    size: w,
    type: Y,
    variant: W
  }, P = ST(H), ae = (G || V && B === "start") && /* @__PURE__ */ j.jsx(CT, {
    className: P.startIcon,
    ownerState: H,
    children: G || /* @__PURE__ */ j.jsx(ky, {
      className: P.loadingIconPlaceholder,
      ownerState: H
    })
  }), te = (T || V && B === "end") && /* @__PURE__ */ j.jsx(ET, {
    className: P.endIcon,
    ownerState: H,
    children: T || /* @__PURE__ */ j.jsx(ky, {
      className: P.loadingIconPlaceholder,
      ownerState: H
    })
  }), z = s || "", K = typeof V == "boolean" ? (
    // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ j.jsx("span", {
      className: P.loadingWrapper,
      style: {
        display: "contents"
      },
      children: V && /* @__PURE__ */ j.jsx(TT, {
        className: P.loadingIndicator,
        ownerState: H,
        children: $
      })
    })
  ) : null;
  return /* @__PURE__ */ j.jsxs(xT, {
    ownerState: H,
    className: be(o.className, P.root, y, z),
    component: g,
    disabled: b || V,
    focusRipple: !R,
    focusVisibleClassName: be(P.focusVisible, C),
    ref: i,
    type: Y,
    id: V ? v : _,
    ...ee,
    classes: P,
    children: [ae, B !== "end" && K, p, B === "end" && K, te]
  });
});
function RT(n) {
  return gt("MuiCard", n);
}
yt("MuiCard", ["root"]);
const AT = (n) => {
  const {
    classes: l
  } = n;
  return xt({
    root: ["root"]
  }, RT, l);
}, MT = xe(Nd, {
  name: "MuiCard",
  slot: "Root",
  overridesResolver: (n, l) => l.root
})({
  overflow: "hidden"
}), mr = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiCard"
  }), {
    className: s,
    raised: f = !1,
    ...d
  } = o, p = {
    ...o,
    raised: f
  }, h = AT(p);
  return /* @__PURE__ */ j.jsx(MT, {
    className: be(h.root, s),
    elevation: f ? 8 : void 0,
    ref: i,
    ownerState: p,
    ...d
  });
});
function OT(n) {
  return gt("MuiCardContent", n);
}
yt("MuiCardContent", ["root"]);
const zT = (n) => {
  const {
    classes: l
  } = n;
  return xt({
    root: ["root"]
  }, OT, l);
}, wT = xe("div", {
  name: "MuiCardContent",
  slot: "Root",
  overridesResolver: (n, l) => l.root
})({
  padding: 16,
  "&:last-child": {
    paddingBottom: 24
  }
}), gr = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiCardContent"
  }), {
    className: s,
    component: f = "div",
    ...d
  } = o, p = {
    ...o,
    component: f
  }, h = zT(p);
  return /* @__PURE__ */ j.jsx(wT, {
    as: f,
    className: be(h.root, s),
    ownerState: p,
    ref: i,
    ...d
  });
});
function DT(n) {
  const l = El(n);
  return l.body === n ? Er(n).innerWidth > l.documentElement.clientWidth : n.scrollHeight > n.clientHeight;
}
function Di(n, l) {
  l ? n.setAttribute("aria-hidden", "true") : n.removeAttribute("aria-hidden");
}
function Uy(n) {
  return parseInt(Er(n).getComputedStyle(n).paddingRight, 10) || 0;
}
function _T(n) {
  const i = ["TEMPLATE", "SCRIPT", "STYLE", "LINK", "MAP", "META", "NOSCRIPT", "PICTURE", "COL", "COLGROUP", "PARAM", "SLOT", "SOURCE", "TRACK"].includes(n.tagName), o = n.tagName === "INPUT" && n.getAttribute("type") === "hidden";
  return i || o;
}
function Ly(n, l, i, o, s) {
  const f = [l, i, ...o];
  [].forEach.call(n.children, (d) => {
    const p = !f.includes(d), h = !_T(d);
    p && h && Di(d, s);
  });
}
function kf(n, l) {
  let i = -1;
  return n.some((o, s) => l(o) ? (i = s, !0) : !1), i;
}
function NT(n, l) {
  const i = [], o = n.container;
  if (!l.disableScrollLock) {
    if (DT(o)) {
      const d = O2(Er(o));
      i.push({
        value: o.style.paddingRight,
        property: "padding-right",
        el: o
      }), o.style.paddingRight = `${Uy(o) + d}px`;
      const p = El(o).querySelectorAll(".mui-fixed");
      [].forEach.call(p, (h) => {
        i.push({
          value: h.style.paddingRight,
          property: "padding-right",
          el: h
        }), h.style.paddingRight = `${Uy(h) + d}px`;
      });
    }
    let f;
    if (o.parentNode instanceof DocumentFragment)
      f = El(o).body;
    else {
      const d = o.parentElement, p = Er(o);
      f = (d == null ? void 0 : d.nodeName) === "HTML" && p.getComputedStyle(d).overflowY === "scroll" ? d : o;
    }
    i.push({
      value: f.style.overflow,
      property: "overflow",
      el: f
    }, {
      value: f.style.overflowX,
      property: "overflow-x",
      el: f
    }, {
      value: f.style.overflowY,
      property: "overflow-y",
      el: f
    }), f.style.overflow = "hidden";
  }
  return () => {
    i.forEach(({
      value: f,
      el: d,
      property: p
    }) => {
      f ? d.style.setProperty(p, f) : d.style.removeProperty(p);
    });
  };
}
function BT(n) {
  const l = [];
  return [].forEach.call(n.children, (i) => {
    i.getAttribute("aria-hidden") === "true" && l.push(i);
  }), l;
}
class $T {
  constructor() {
    this.modals = [], this.containers = [];
  }
  add(l, i) {
    let o = this.modals.indexOf(l);
    if (o !== -1)
      return o;
    o = this.modals.length, this.modals.push(l), l.modalRef && Di(l.modalRef, !1);
    const s = BT(i);
    Ly(i, l.mount, l.modalRef, s, !0);
    const f = kf(this.containers, (d) => d.container === i);
    return f !== -1 ? (this.containers[f].modals.push(l), o) : (this.containers.push({
      modals: [l],
      container: i,
      restore: null,
      hiddenSiblings: s
    }), o);
  }
  mount(l, i) {
    const o = kf(this.containers, (f) => f.modals.includes(l)), s = this.containers[o];
    s.restore || (s.restore = NT(s, i));
  }
  remove(l, i = !0) {
    const o = this.modals.indexOf(l);
    if (o === -1)
      return o;
    const s = kf(this.containers, (d) => d.modals.includes(l)), f = this.containers[s];
    if (f.modals.splice(f.modals.indexOf(l), 1), this.modals.splice(o, 1), f.modals.length === 0)
      f.restore && f.restore(), l.modalRef && Di(l.modalRef, i), Ly(f.container, l.mount, l.modalRef, f.hiddenSiblings, !1), this.containers.splice(s, 1);
    else {
      const d = f.modals[f.modals.length - 1];
      d.modalRef && Di(d.modalRef, !1);
    }
    return o;
  }
  isTopModal(l) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === l;
  }
}
const jT = ["input", "select", "textarea", "a[href]", "button", "[tabindex]", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])'].join(",");
function kT(n) {
  const l = parseInt(n.getAttribute("tabindex") || "", 10);
  return Number.isNaN(l) ? n.contentEditable === "true" || (n.nodeName === "AUDIO" || n.nodeName === "VIDEO" || n.nodeName === "DETAILS") && n.getAttribute("tabindex") === null ? 0 : n.tabIndex : l;
}
function UT(n) {
  if (n.tagName !== "INPUT" || n.type !== "radio" || !n.name)
    return !1;
  const l = (o) => n.ownerDocument.querySelector(`input[type="radio"]${o}`);
  let i = l(`[name="${n.name}"]:checked`);
  return i || (i = l(`[name="${n.name}"]`)), i !== n;
}
function LT(n) {
  return !(n.disabled || n.tagName === "INPUT" && n.type === "hidden" || UT(n));
}
function HT(n) {
  const l = [], i = [];
  return Array.from(n.querySelectorAll(jT)).forEach((o, s) => {
    const f = kT(o);
    f === -1 || !LT(o) || (f === 0 ? l.push(o) : i.push({
      documentOrder: s,
      tabIndex: f,
      node: o
    }));
  }), i.sort((o, s) => o.tabIndex === s.tabIndex ? o.documentOrder - s.documentOrder : o.tabIndex - s.tabIndex).map((o) => o.node).concat(l);
}
function YT() {
  return !0;
}
function qT(n) {
  const {
    children: l,
    disableAutoFocus: i = !1,
    disableEnforceFocus: o = !1,
    disableRestoreFocus: s = !1,
    getTabbable: f = HT,
    isEnabled: d = YT,
    open: p
  } = n, h = x.useRef(!1), g = x.useRef(null), y = x.useRef(null), b = x.useRef(null), E = x.useRef(null), R = x.useRef(!1), T = x.useRef(null), C = da(as(l), T), M = x.useRef(null);
  x.useEffect(() => {
    !p || !T.current || (R.current = !i);
  }, [i, p]), x.useEffect(() => {
    if (!p || !T.current)
      return;
    const N = El(T.current);
    return T.current.contains(N.activeElement) || (T.current.hasAttribute("tabIndex") || T.current.setAttribute("tabIndex", "-1"), R.current && T.current.focus()), () => {
      s || (b.current && b.current.focus && (h.current = !0, b.current.focus()), b.current = null);
    };
  }, [p]), x.useEffect(() => {
    if (!p || !T.current)
      return;
    const N = El(T.current), B = (Y) => {
      M.current = Y, !(o || !d() || Y.key !== "Tab") && N.activeElement === T.current && Y.shiftKey && (h.current = !0, y.current && y.current.focus());
    }, w = () => {
      var ee, v;
      const Y = T.current;
      if (Y === null)
        return;
      if (!N.hasFocus() || !d() || h.current) {
        h.current = !1;
        return;
      }
      if (Y.contains(N.activeElement) || o && N.activeElement !== g.current && N.activeElement !== y.current)
        return;
      if (N.activeElement !== E.current)
        E.current = null;
      else if (E.current !== null)
        return;
      if (!R.current)
        return;
      let W = [];
      if ((N.activeElement === g.current || N.activeElement === y.current) && (W = f(T.current)), W.length > 0) {
        const $ = !!((ee = M.current) != null && ee.shiftKey && ((v = M.current) == null ? void 0 : v.key) === "Tab"), H = W[0], P = W[W.length - 1];
        typeof H != "string" && typeof P != "string" && ($ ? P.focus() : H.focus());
      } else
        Y.focus();
    };
    N.addEventListener("focusin", w), N.addEventListener("keydown", B, !0);
    const G = setInterval(() => {
      N.activeElement && N.activeElement.tagName === "BODY" && w();
    }, 50);
    return () => {
      clearInterval(G), N.removeEventListener("focusin", w), N.removeEventListener("keydown", B, !0);
    };
  }, [i, o, s, d, p, f]);
  const _ = (N) => {
    b.current === null && (b.current = N.relatedTarget), R.current = !0, E.current = N.target;
    const B = l.props.onFocus;
    B && B(N);
  }, V = (N) => {
    b.current === null && (b.current = N.relatedTarget), R.current = !0;
  };
  return /* @__PURE__ */ j.jsxs(x.Fragment, {
    children: [/* @__PURE__ */ j.jsx("div", {
      tabIndex: p ? 0 : -1,
      onFocus: V,
      ref: g,
      "data-testid": "sentinelStart"
    }), /* @__PURE__ */ x.cloneElement(l, {
      ref: C,
      onFocus: _
    }), /* @__PURE__ */ j.jsx("div", {
      tabIndex: p ? 0 : -1,
      onFocus: V,
      ref: y,
      "data-testid": "sentinelEnd"
    })]
  });
}
function VT(n) {
  return typeof n == "function" ? n() : n;
}
function GT(n) {
  return n ? n.props.hasOwnProperty("in") : !1;
}
const Hy = () => {
}, Eu = new $T();
function XT(n) {
  const {
    container: l,
    disableEscapeKeyDown: i = !1,
    disableScrollLock: o = !1,
    closeAfterTransition: s = !1,
    onTransitionEnter: f,
    onTransitionExited: d,
    children: p,
    onClose: h,
    open: g,
    rootRef: y
  } = n, b = x.useRef({}), E = x.useRef(null), R = x.useRef(null), T = da(R, y), [C, M] = x.useState(!g), _ = GT(p);
  let V = !0;
  (n["aria-hidden"] === "false" || n["aria-hidden"] === !1) && (V = !1);
  const N = () => El(E.current), B = () => (b.current.modalRef = R.current, b.current.mount = E.current, b.current), w = () => {
    Eu.mount(B(), {
      disableScrollLock: o
    }), R.current && (R.current.scrollTop = 0);
  }, G = br(() => {
    const te = VT(l) || N().body;
    Eu.add(B(), te), R.current && w();
  }), Y = () => Eu.isTopModal(B()), W = br((te) => {
    E.current = te, te && (g && Y() ? w() : R.current && Di(R.current, V));
  }), ee = x.useCallback(() => {
    Eu.remove(B(), V);
  }, [V]);
  x.useEffect(() => () => {
    ee();
  }, [ee]), x.useEffect(() => {
    g ? G() : (!_ || !s) && ee();
  }, [g, ee, _, s, G]);
  const v = (te) => (z) => {
    var K;
    (K = te.onKeyDown) == null || K.call(te, z), !(z.key !== "Escape" || z.which === 229 || // Wait until IME is settled.
    !Y()) && (i || (z.stopPropagation(), h && h(z, "escapeKeyDown")));
  }, $ = (te) => (z) => {
    var K;
    (K = te.onClick) == null || K.call(te, z), z.target === z.currentTarget && h && h(z, "backdropClick");
  };
  return {
    getRootProps: (te = {}) => {
      const z = L0(n);
      delete z.onTransitionEnter, delete z.onTransitionExited;
      const K = {
        ...z,
        ...te
      };
      return {
        /*
         * Marking an element with the role presentation indicates to assistive technology
         * that this element should be ignored; it exists to support the web application and
         * is not meant for humans to interact with directly.
         * https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/no-static-element-interactions.md
         */
        role: "presentation",
        ...K,
        onKeyDown: v(K),
        ref: T
      };
    },
    getBackdropProps: (te = {}) => {
      const z = te;
      return {
        "aria-hidden": !0,
        ...z,
        onClick: $(z),
        open: g
      };
    },
    getTransitionProps: () => {
      const te = () => {
        M(!1), f && f();
      }, z = () => {
        M(!0), d && d(), s && ee();
      };
      return {
        onEnter: sy(te, (p == null ? void 0 : p.props.onEnter) ?? Hy),
        onExited: sy(z, (p == null ? void 0 : p.props.onExited) ?? Hy)
      };
    },
    rootRef: T,
    portalRef: W,
    isTopModal: Y,
    exited: C,
    hasTransition: _
  };
}
function QT(n) {
  return gt("MuiModal", n);
}
yt("MuiModal", ["root", "hidden", "backdrop"]);
const KT = (n) => {
  const {
    open: l,
    exited: i,
    classes: o
  } = n;
  return xt({
    root: ["root", !l && i && "hidden"],
    backdrop: ["backdrop"]
  }, QT, o);
}, ZT = xe("div", {
  name: "MuiModal",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, !i.open && i.exited && l.hidden];
  }
})(mt(({
  theme: n
}) => ({
  position: "fixed",
  zIndex: (n.vars || n).zIndex.modal,
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  variants: [{
    props: ({
      ownerState: l
    }) => !l.open && l.exited,
    style: {
      visibility: "hidden"
    }
  }]
}))), JT = xe(uT, {
  name: "MuiModal",
  slot: "Backdrop",
  overridesResolver: (n, l) => l.backdrop
})({
  zIndex: -1
}), PT = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    name: "MuiModal",
    props: l
  }), {
    BackdropComponent: s = JT,
    BackdropProps: f,
    classes: d,
    className: p,
    closeAfterTransition: h = !1,
    children: g,
    container: y,
    component: b,
    components: E = {},
    componentsProps: R = {},
    disableAutoFocus: T = !1,
    disableEnforceFocus: C = !1,
    disableEscapeKeyDown: M = !1,
    disablePortal: _ = !1,
    disableRestoreFocus: V = !1,
    disableScrollLock: N = !1,
    hideBackdrop: B = !1,
    keepMounted: w = !1,
    onBackdropClick: G,
    onClose: Y,
    onTransitionEnter: W,
    onTransitionExited: ee,
    open: v,
    slotProps: $ = {},
    slots: H = {},
    // eslint-disable-next-line react/prop-types
    theme: P,
    ...ae
  } = o, te = {
    ...o,
    closeAfterTransition: h,
    disableAutoFocus: T,
    disableEnforceFocus: C,
    disableEscapeKeyDown: M,
    disablePortal: _,
    disableRestoreFocus: V,
    disableScrollLock: N,
    hideBackdrop: B,
    keepMounted: w
  }, {
    getRootProps: z,
    getBackdropProps: K,
    getTransitionProps: ne,
    portalRef: le,
    isTopModal: me,
    exited: O,
    hasTransition: Q
  } = XT({
    ...te,
    rootRef: i
  }), re = {
    ...te,
    exited: O
  }, ie = KT(re), de = {};
  if (g.props.tabIndex === void 0 && (de.tabIndex = "-1"), Q) {
    const {
      onEnter: Ct,
      onExited: Zt
    } = ne();
    de.onEnter = Ct, de.onExited = Zt;
  }
  const he = {
    slots: {
      root: E.Root,
      backdrop: E.Backdrop,
      ...H
    },
    slotProps: {
      ...R,
      ...$
    }
  }, [Ce, Ie] = Bt("root", {
    ref: i,
    elementType: ZT,
    externalForwardedProps: {
      ...he,
      ...ae,
      component: b
    },
    getSlotProps: z,
    ownerState: re,
    className: be(p, ie == null ? void 0 : ie.root, !re.open && re.exited && (ie == null ? void 0 : ie.hidden))
  }), [Ye, En] = Bt("backdrop", {
    ref: f == null ? void 0 : f.ref,
    elementType: s,
    externalForwardedProps: he,
    shouldForwardComponentProp: !0,
    additionalProps: f,
    getSlotProps: (Ct) => K({
      ...Ct,
      onClick: (Zt) => {
        G && G(Zt), Ct != null && Ct.onClick && Ct.onClick(Zt);
      }
    }),
    className: be(f == null ? void 0 : f.className, ie == null ? void 0 : ie.backdrop),
    ownerState: re
  });
  return !w && !v && (!Q || O) ? null : /* @__PURE__ */ j.jsx(IE, {
    ref: le,
    container: y,
    disablePortal: _,
    children: /* @__PURE__ */ j.jsxs(Ce, {
      ...Ie,
      children: [!B && s ? /* @__PURE__ */ j.jsx(Ye, {
        ...En
      }) : null, /* @__PURE__ */ j.jsx(qT, {
        disableEnforceFocus: C,
        disableAutoFocus: T,
        disableRestoreFocus: V,
        isEnabled: me,
        open: v,
        children: /* @__PURE__ */ x.cloneElement(g, de)
      })]
    })
  });
});
function IT(n) {
  return gt("MuiDivider", n);
}
yt("MuiDivider", ["root", "absolute", "fullWidth", "inset", "middle", "flexItem", "light", "vertical", "withChildren", "withChildrenVertical", "textAlignRight", "textAlignLeft", "wrapper", "wrapperVertical"]);
const FT = (n) => {
  const {
    absolute: l,
    children: i,
    classes: o,
    flexItem: s,
    light: f,
    orientation: d,
    textAlign: p,
    variant: h
  } = n;
  return xt({
    root: ["root", l && "absolute", h, f && "light", d === "vertical" && "vertical", s && "flexItem", i && "withChildren", i && d === "vertical" && "withChildrenVertical", p === "right" && d !== "vertical" && "textAlignRight", p === "left" && d !== "vertical" && "textAlignLeft"],
    wrapper: ["wrapper", d === "vertical" && "wrapperVertical"]
  }, IT, o);
}, WT = xe("div", {
  name: "MuiDivider",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.absolute && l.absolute, l[i.variant], i.light && l.light, i.orientation === "vertical" && l.vertical, i.flexItem && l.flexItem, i.children && l.withChildren, i.children && i.orientation === "vertical" && l.withChildrenVertical, i.textAlign === "right" && i.orientation !== "vertical" && l.textAlignRight, i.textAlign === "left" && i.orientation !== "vertical" && l.textAlignLeft];
  }
})(mt(({
  theme: n
}) => ({
  margin: 0,
  // Reset browser default style.
  flexShrink: 0,
  borderWidth: 0,
  borderStyle: "solid",
  borderColor: (n.vars || n).palette.divider,
  borderBottomWidth: "thin",
  variants: [{
    props: {
      absolute: !0
    },
    style: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%"
    }
  }, {
    props: {
      light: !0
    },
    style: {
      borderColor: n.vars ? `rgba(${n.vars.palette.dividerChannel} / 0.08)` : rt(n.palette.divider, 0.08)
    }
  }, {
    props: {
      variant: "inset"
    },
    style: {
      marginLeft: 72
    }
  }, {
    props: {
      variant: "middle",
      orientation: "horizontal"
    },
    style: {
      marginLeft: n.spacing(2),
      marginRight: n.spacing(2)
    }
  }, {
    props: {
      variant: "middle",
      orientation: "vertical"
    },
    style: {
      marginTop: n.spacing(1),
      marginBottom: n.spacing(1)
    }
  }, {
    props: {
      orientation: "vertical"
    },
    style: {
      height: "100%",
      borderBottomWidth: 0,
      borderRightWidth: "thin"
    }
  }, {
    props: {
      flexItem: !0
    },
    style: {
      alignSelf: "stretch",
      height: "auto"
    }
  }, {
    props: ({
      ownerState: l
    }) => !!l.children,
    style: {
      display: "flex",
      textAlign: "center",
      border: 0,
      borderTopStyle: "solid",
      borderLeftStyle: "solid",
      "&::before, &::after": {
        content: '""',
        alignSelf: "center"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.children && l.orientation !== "vertical",
    style: {
      "&::before, &::after": {
        width: "100%",
        borderTop: `thin solid ${(n.vars || n).palette.divider}`,
        borderTopStyle: "inherit"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.orientation === "vertical" && l.children,
    style: {
      flexDirection: "column",
      "&::before, &::after": {
        height: "100%",
        borderLeft: `thin solid ${(n.vars || n).palette.divider}`,
        borderLeftStyle: "inherit"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.textAlign === "right" && l.orientation !== "vertical",
    style: {
      "&::before": {
        width: "90%"
      },
      "&::after": {
        width: "10%"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.textAlign === "left" && l.orientation !== "vertical",
    style: {
      "&::before": {
        width: "10%"
      },
      "&::after": {
        width: "90%"
      }
    }
  }]
}))), eR = xe("span", {
  name: "MuiDivider",
  slot: "Wrapper",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.wrapper, i.orientation === "vertical" && l.wrapperVertical];
  }
})(mt(({
  theme: n
}) => ({
  display: "inline-block",
  paddingLeft: `calc(${n.spacing(1)} * 1.2)`,
  paddingRight: `calc(${n.spacing(1)} * 1.2)`,
  whiteSpace: "nowrap",
  variants: [{
    props: {
      orientation: "vertical"
    },
    style: {
      paddingTop: `calc(${n.spacing(1)} * 1.2)`,
      paddingBottom: `calc(${n.spacing(1)} * 1.2)`
    }
  }]
}))), Yi = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiDivider"
  }), {
    absolute: s = !1,
    children: f,
    className: d,
    orientation: p = "horizontal",
    component: h = f || p === "vertical" ? "div" : "hr",
    flexItem: g = !1,
    light: y = !1,
    role: b = h !== "hr" ? "separator" : void 0,
    textAlign: E = "center",
    variant: R = "fullWidth",
    ...T
  } = o, C = {
    ...o,
    absolute: s,
    component: h,
    flexItem: g,
    light: y,
    orientation: p,
    role: b,
    textAlign: E,
    variant: R
  }, M = FT(C);
  return /* @__PURE__ */ j.jsx(WT, {
    as: h,
    className: be(M.root, d),
    role: b,
    ref: i,
    ownerState: C,
    "aria-orientation": b === "separator" && (h !== "hr" || p === "vertical") ? p : void 0,
    ...T,
    children: f ? /* @__PURE__ */ j.jsx(eR, {
      className: M.wrapper,
      ownerState: C,
      children: f
    }) : null
  });
});
Yi && (Yi.muiSkipListHighlight = !0);
function tR(n, l, i) {
  const o = l.getBoundingClientRect(), s = i && i.getBoundingClientRect(), f = Er(l);
  let d;
  if (l.fakeTransform)
    d = l.fakeTransform;
  else {
    const g = f.getComputedStyle(l);
    d = g.getPropertyValue("-webkit-transform") || g.getPropertyValue("transform");
  }
  let p = 0, h = 0;
  if (d && d !== "none" && typeof d == "string") {
    const g = d.split("(")[1].split(")")[0].split(",");
    p = parseInt(g[4], 10), h = parseInt(g[5], 10);
  }
  return n === "left" ? s ? `translateX(${s.right + p - o.left}px)` : `translateX(${f.innerWidth + p - o.left}px)` : n === "right" ? s ? `translateX(-${o.right - s.left - p}px)` : `translateX(-${o.left + o.width - p}px)` : n === "up" ? s ? `translateY(${s.bottom + h - o.top}px)` : `translateY(${f.innerHeight + h - o.top}px)` : s ? `translateY(-${o.top - s.top + o.height - h}px)` : `translateY(-${o.top + o.height - h}px)`;
}
function nR(n) {
  return typeof n == "function" ? n() : n;
}
function Tu(n, l, i) {
  const o = nR(i), s = tR(n, l, o);
  s && (l.style.webkitTransform = s, l.style.transform = s);
}
const aR = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = ha(), s = {
    enter: o.transitions.easing.easeOut,
    exit: o.transitions.easing.sharp
  }, f = {
    enter: o.transitions.duration.enteringScreen,
    exit: o.transitions.duration.leavingScreen
  }, {
    addEndListener: d,
    appear: p = !0,
    children: h,
    container: g,
    direction: y = "down",
    easing: b = s,
    in: E,
    onEnter: R,
    onEntered: T,
    onEntering: C,
    onExit: M,
    onExited: _,
    onExiting: V,
    style: N,
    timeout: B = f,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: w = Gn,
    ...G
  } = l, Y = x.useRef(null), W = da(as(h), Y, i), ee = (ne) => (le) => {
    ne && (le === void 0 ? ne(Y.current) : ne(Y.current, le));
  }, v = ee((ne, le) => {
    Tu(y, ne, g), nv(ne), R && R(ne, le);
  }), $ = ee((ne, le) => {
    const me = ku({
      timeout: B,
      style: N,
      easing: b
    }, {
      mode: "enter"
    });
    ne.style.webkitTransition = o.transitions.create("-webkit-transform", {
      ...me
    }), ne.style.transition = o.transitions.create("transform", {
      ...me
    }), ne.style.webkitTransform = "none", ne.style.transform = "none", C && C(ne, le);
  }), H = ee(T), P = ee(V), ae = ee((ne) => {
    const le = ku({
      timeout: B,
      style: N,
      easing: b
    }, {
      mode: "exit"
    });
    ne.style.webkitTransition = o.transitions.create("-webkit-transform", le), ne.style.transition = o.transitions.create("transform", le), Tu(y, ne, g), M && M(ne);
  }), te = ee((ne) => {
    ne.style.webkitTransition = "", ne.style.transition = "", _ && _(ne);
  }), z = (ne) => {
    d && d(Y.current, ne);
  }, K = x.useCallback(() => {
    Y.current && Tu(y, Y.current, g);
  }, [y, g]);
  return x.useEffect(() => {
    if (E || y === "down" || y === "right")
      return;
    const ne = C2(() => {
      Y.current && Tu(y, Y.current, g);
    }), le = Er(Y.current);
    return le.addEventListener("resize", ne), () => {
      ne.clear(), le.removeEventListener("resize", ne);
    };
  }, [y, E, g]), x.useEffect(() => {
    E || K();
  }, [E, K]), /* @__PURE__ */ j.jsx(w, {
    nodeRef: Y,
    onEnter: v,
    onEntered: H,
    onEntering: $,
    onExit: ae,
    onExited: te,
    onExiting: P,
    addEndListener: z,
    appear: p,
    in: E,
    timeout: B,
    ...G,
    children: (ne, {
      ownerState: le,
      ...me
    }) => /* @__PURE__ */ x.cloneElement(h, {
      ref: W,
      style: {
        visibility: ne === "exited" && !E ? "hidden" : void 0,
        ...N,
        ...h.props.style
      },
      ...me
    })
  });
});
function lR(n) {
  return gt("MuiDrawer", n);
}
yt("MuiDrawer", ["root", "docked", "paper", "anchorLeft", "anchorRight", "anchorTop", "anchorBottom", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "paperAnchorDockedLeft", "paperAnchorDockedRight", "paperAnchorDockedTop", "paperAnchorDockedBottom", "modal"]);
const rv = (n, l) => {
  const {
    ownerState: i
  } = n;
  return [l.root, (i.variant === "permanent" || i.variant === "persistent") && l.docked, l.modal];
}, rR = (n) => {
  const {
    classes: l,
    anchor: i,
    variant: o
  } = n, s = {
    root: ["root", `anchor${oe(i)}`],
    docked: [(o === "permanent" || o === "persistent") && "docked"],
    modal: ["modal"],
    paper: ["paper", `paperAnchor${oe(i)}`, o !== "temporary" && `paperAnchorDocked${oe(i)}`]
  };
  return xt(s, lR, l);
}, iR = xe(PT, {
  name: "MuiDrawer",
  slot: "Root",
  overridesResolver: rv
})(mt(({
  theme: n
}) => ({
  zIndex: (n.vars || n).zIndex.drawer
}))), oR = xe("div", {
  shouldForwardProp: ls,
  name: "MuiDrawer",
  slot: "Docked",
  skipVariantsResolver: !1,
  overridesResolver: rv
})({
  flex: "0 0 auto"
}), uR = xe(Nd, {
  name: "MuiDrawer",
  slot: "Paper",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.paper, l[`paperAnchor${oe(i.anchor)}`], i.variant !== "temporary" && l[`paperAnchorDocked${oe(i.anchor)}`]];
  }
})(mt(({
  theme: n
}) => ({
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  flex: "1 0 auto",
  zIndex: (n.vars || n).zIndex.drawer,
  // Add iOS momentum scrolling for iOS < 13.0
  WebkitOverflowScrolling: "touch",
  // temporary style
  position: "fixed",
  top: 0,
  // We disable the focus ring for mouse, touch and keyboard users.
  // At some point, it would be better to keep it for keyboard users.
  // :focus-ring CSS pseudo-class will help.
  outline: 0,
  variants: [{
    props: {
      anchor: "left"
    },
    style: {
      left: 0
    }
  }, {
    props: {
      anchor: "top"
    },
    style: {
      top: 0,
      left: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: {
      anchor: "right"
    },
    style: {
      right: 0
    }
  }, {
    props: {
      anchor: "bottom"
    },
    style: {
      top: "auto",
      left: 0,
      bottom: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "left" && l.variant !== "temporary",
    style: {
      borderRight: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "top" && l.variant !== "temporary",
    style: {
      borderBottom: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "right" && l.variant !== "temporary",
    style: {
      borderLeft: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "bottom" && l.variant !== "temporary",
    style: {
      borderTop: `1px solid ${(n.vars || n).palette.divider}`
    }
  }]
}))), iv = {
  left: "right",
  right: "left",
  top: "down",
  bottom: "up"
};
function sR(n) {
  return ["left", "right"].includes(n);
}
function cR({
  direction: n
}, l) {
  return n === "rtl" && sR(l) ? iv[l] : l;
}
const Yy = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiDrawer"
  }), s = ha(), f = U2(), d = {
    enter: s.transitions.duration.enteringScreen,
    exit: s.transitions.duration.leavingScreen
  }, {
    anchor: p = "left",
    BackdropProps: h,
    children: g,
    className: y,
    elevation: b = 16,
    hideBackdrop: E = !1,
    ModalProps: {
      BackdropProps: R,
      ...T
    } = {},
    onClose: C,
    open: M = !1,
    PaperProps: _ = {},
    SlideProps: V,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: N,
    transitionDuration: B = d,
    variant: w = "temporary",
    slots: G = {},
    slotProps: Y = {},
    ...W
  } = o, ee = x.useRef(!1);
  x.useEffect(() => {
    ee.current = !0;
  }, []);
  const v = cR({
    direction: f ? "rtl" : "ltr"
  }, p), H = {
    ...o,
    anchor: p,
    elevation: b,
    open: M,
    variant: w,
    ...W
  }, P = rR(H), ae = {
    slots: {
      transition: N,
      ...G
    },
    slotProps: {
      paper: _,
      transition: V,
      ...Y,
      backdrop: ZC(Y.backdrop || {
        ...h,
        ...R
      }, {
        transitionDuration: B
      })
    }
  }, [te, z] = Bt("root", {
    ref: i,
    elementType: iR,
    className: be(P.root, P.modal, y),
    shouldForwardComponentProp: !0,
    ownerState: H,
    externalForwardedProps: {
      ...ae,
      ...W,
      ...T
    },
    additionalProps: {
      open: M,
      onClose: C,
      hideBackdrop: E,
      slots: {
        backdrop: ae.slots.backdrop
      },
      slotProps: {
        backdrop: ae.slotProps.backdrop
      }
    }
  }), [K, ne] = Bt("paper", {
    elementType: uR,
    shouldForwardComponentProp: !0,
    className: be(P.paper, _.className),
    ownerState: H,
    externalForwardedProps: ae,
    additionalProps: {
      elevation: w === "temporary" ? b : 0,
      square: !0
    }
  }), [le, me] = Bt("docked", {
    elementType: oR,
    ref: i,
    className: be(P.root, P.docked, y),
    ownerState: H,
    externalForwardedProps: ae,
    additionalProps: W
    // pass `other` here because `DockedSlot` is also a root slot for some variants
  }), [O, Q] = Bt("transition", {
    elementType: aR,
    ownerState: H,
    externalForwardedProps: ae,
    additionalProps: {
      in: M,
      direction: iv[v],
      timeout: B,
      appear: ee.current
    }
  }), re = /* @__PURE__ */ j.jsx(K, {
    ...ne,
    children: g
  });
  if (w === "permanent")
    return /* @__PURE__ */ j.jsx(le, {
      ...me,
      children: re
    });
  const ie = /* @__PURE__ */ j.jsx(O, {
    ...Q,
    children: re
  });
  return w === "persistent" ? /* @__PURE__ */ j.jsx(le, {
    ...me,
    children: ie
  }) : /* @__PURE__ */ j.jsx(te, {
    ...z,
    children: ie
  });
});
function fR(n) {
  return gt("MuiFab", n);
}
const qy = yt("MuiFab", ["root", "primary", "secondary", "extended", "circular", "focusVisible", "disabled", "colorInherit", "sizeSmall", "sizeMedium", "sizeLarge", "info", "error", "warning", "success"]), dR = (n) => {
  const {
    color: l,
    variant: i,
    classes: o,
    size: s
  } = n, f = {
    root: ["root", i, `size${oe(s)}`, l === "inherit" ? "colorInherit" : l]
  }, d = xt(f, fR, o);
  return {
    ...o,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...d
  };
}, pR = xe(Hi, {
  name: "MuiFab",
  slot: "Root",
  shouldForwardProp: (n) => ls(n) || n === "classes",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`size${oe(i.size)}`], i.color === "inherit" && l.colorInherit, l[oe(i.size)], l[i.color]];
  }
})(mt(({
  theme: n
}) => {
  var l, i;
  return {
    ...n.typography.button,
    minHeight: 36,
    transition: n.transitions.create(["background-color", "box-shadow", "border-color"], {
      duration: n.transitions.duration.short
    }),
    borderRadius: "50%",
    padding: 0,
    minWidth: 0,
    width: 56,
    height: 56,
    zIndex: (n.vars || n).zIndex.fab,
    boxShadow: (n.vars || n).shadows[6],
    "&:active": {
      boxShadow: (n.vars || n).shadows[12]
    },
    color: n.vars ? n.vars.palette.text.primary : (i = (l = n.palette).getContrastText) == null ? void 0 : i.call(l, n.palette.grey[300]),
    backgroundColor: (n.vars || n).palette.grey[300],
    "&:hover": {
      backgroundColor: (n.vars || n).palette.grey.A100,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: (n.vars || n).palette.grey[300]
      },
      textDecoration: "none"
    },
    [`&.${qy.focusVisible}`]: {
      boxShadow: (n.vars || n).shadows[6]
    },
    variants: [{
      props: {
        size: "small"
      },
      style: {
        width: 40,
        height: 40
      }
    }, {
      props: {
        size: "medium"
      },
      style: {
        width: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended"
      },
      style: {
        borderRadius: 48 / 2,
        padding: "0 16px",
        width: "auto",
        minHeight: "auto",
        minWidth: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended",
        size: "small"
      },
      style: {
        width: "auto",
        padding: "0 8px",
        borderRadius: 34 / 2,
        minWidth: 34,
        height: 34
      }
    }, {
      props: {
        variant: "extended",
        size: "medium"
      },
      style: {
        width: "auto",
        padding: "0 16px",
        borderRadius: 40 / 2,
        minWidth: 40,
        height: 40
      }
    }, {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit"
      }
    }]
  };
}), mt(({
  theme: n
}) => ({
  variants: [...Object.entries(n.palette).filter(Qt(["dark", "contrastText"])).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      color: (n.vars || n).palette[l].contrastText,
      backgroundColor: (n.vars || n).palette[l].main,
      "&:hover": {
        backgroundColor: (n.vars || n).palette[l].dark,
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: (n.vars || n).palette[l].main
        }
      }
    }
  }))]
})), mt(({
  theme: n
}) => ({
  [`&.${qy.disabled}`]: {
    color: (n.vars || n).palette.action.disabled,
    boxShadow: (n.vars || n).shadows[0],
    backgroundColor: (n.vars || n).palette.action.disabledBackground
  }
}))), hR = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = vt({
    props: l,
    name: "MuiFab"
  }), {
    children: s,
    className: f,
    color: d = "default",
    component: p = "button",
    disabled: h = !1,
    disableFocusRipple: g = !1,
    focusVisibleClassName: y,
    size: b = "large",
    variant: E = "circular",
    ...R
  } = o, T = {
    ...o,
    color: d,
    component: p,
    disabled: h,
    disableFocusRipple: g,
    size: b,
    variant: E
  }, C = dR(T);
  return /* @__PURE__ */ j.jsx(pR, {
    className: be(C.root, f),
    component: p,
    disabled: h,
    focusRipple: !g,
    focusVisibleClassName: be(C.focusVisible, y),
    ownerState: T,
    ref: i,
    ...R,
    classes: C,
    children: s
  });
}), mR = $0({
  themeId: Hn
}), On = sC({
  createStyledComponent: xe("div", {
    name: "MuiStack",
    slot: "Root",
    overridesResolver: (n, l) => l.root
  }),
  useThemeProps: (n) => vt({
    props: n,
    name: "MuiStack"
  })
}), Uf = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12
}, gR = [
  {
    aliases: ["uk", "the uk", "united kingdom", "the united kingdom", "great britain", "the great britain", "britain"],
    code: "GB",
    name: "United Kingdom"
  },
  {
    aliases: ["us", "the us", "usa", "the usa", "united states", "the united states"],
    code: "US",
    name: "United States"
  },
  { aliases: ["india"], code: "IN", name: "India" },
  { aliases: ["japan"], code: "JP", name: "Japan" },
  { aliases: ["canada"], code: "CA", name: "Canada" },
  { aliases: ["australia"], code: "AU", name: "Australia" },
  { aliases: ["germany"], code: "DE", name: "Germany" },
  { aliases: ["france"], code: "FR", name: "France" },
  { aliases: ["italy"], code: "IT", name: "Italy" },
  { aliases: ["spain"], code: "ES", name: "Spain" },
  { aliases: ["singapore"], code: "SG", name: "Singapore" },
  { aliases: ["mexico"], code: "MX", name: "Mexico" },
  {
    aliases: ["netherlands", "the netherlands"],
    code: "NL",
    name: "Netherlands"
  },
  { aliases: ["switzerland"], code: "CH", name: "Switzerland" }
];
function yR(n) {
  const l = ha(), [i, o] = x.useState(!0), [s, f] = x.useState(""), [d, p] = x.useState([]), [h, g] = x.useState(null), y = x.useRef(!1);
  function b() {
    var $;
    const v = ($ = n == null ? void 0 : n.searchData) == null ? void 0 : $.query;
    return typeof v == "string" ? v.trim() : "";
  }
  function E(v) {
    var P, ae, te;
    const $ = Array.isArray((P = n == null ? void 0 : n.searchData) == null ? void 0 : P.entities) ? n.searchData.entities : [];
    for (const z of $) {
      const K = (ae = z == null ? void 0 : z.entityInfo) == null ? void 0 : ae.geo;
      if ((z == null ? void 0 : z.entityType) === "LOCATION" && (K != null && K.countryCode))
        return {
          countryCode: K.countryCode,
          countryName: K.country || ((te = z == null ? void 0 : z.entityInfo) == null ? void 0 : te.hdLabel) || (z == null ? void 0 : z.word) || K.countryCode
        };
    }
    if (typeof v != "string" || !v.trim()) return null;
    const H = v.toLowerCase().replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
    for (const z of gR)
      for (const K of z.aliases)
        if (new RegExp(
          `(^|\\s)${CR(K)}(?=\\s|$)`,
          "i"
        ).test(H))
          return {
            countryCode: z.code,
            countryName: z.name
          };
    return null;
  }
  function R(v) {
    const $ = v.trim().toLowerCase();
    return $.startsWith("is ") || $.startsWith("was ") || $.startsWith("will ") || $.endsWith("?");
  }
  function T(v) {
    const $ = v.toLowerCase(), H = (/* @__PURE__ */ new Date()).getFullYear(), P = $.match(/\b(19\d{2}|20\d{2})\b/);
    return P ? Number(P[1]) : $.includes("next year") ? H + 1 : $.includes("last year") ? H - 1 : ($.includes("this year"), H);
  }
  function C(v) {
    const $ = v.toLowerCase().trim();
    for (const te in Uf)
      if ($.includes(te)) return Uf[te];
    const H = $.match(
      /\b(1[0-2]|[1-9])(?:st|nd|rd|th)\s+month\b/
    );
    if (H)
      return Number(H[1]);
    const P = $.match(
      /\bmonth\s+(1[0-2]|[1-9])\b/
    );
    if (P)
      return Number(P[1]);
    const ae = $.match(
      /\b(1[0-2]|[1-9])\s+month\b/
    );
    return ae ? Number(ae[1]) : null;
  }
  function M(v) {
    const H = v.toLowerCase().match(
      /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})(?:st|nd|rd|th)?\b/
    );
    return H ? {
      month: Uf[H[1]],
      day: Number(H[2])
    } : { month: null, day: null };
  }
  function _(v) {
    const $ = v.toLowerCase(), H = /* @__PURE__ */ new Date();
    if ($.includes("next month")) {
      let P = H.getMonth() + 2, ae = H.getFullYear();
      return P > 12 && (P = 1, ae++), { month: P, year: ae };
    }
    return $.includes("this month") ? {
      month: H.getMonth() + 1,
      year: H.getFullYear()
    } : null;
  }
  function V(v) {
    const $ = v.toLowerCase().trim();
    return $.includes("holiday") || $.includes("holidays") || $.includes("public holiday") || $.includes("public holidays");
  }
  function N(v, $) {
    const H = v.toLowerCase().trim();
    return $.month !== null && $.day !== null && (H.includes("holiday") || H.includes("holidays"));
  }
  function B(v, $, H) {
    return !(!V(v) || !$ || H !== null && (H < 1 || H > 12));
  }
  function w(v, $) {
    const H = M(v), P = _(v);
    let ae = T(v), te = C(v), z = H.day;
    return H.month !== null && (te = H.month), P && (te = P.month, ae = P.year), {
      query: v,
      countryCode: $.countryCode,
      countryName: $.countryName,
      year: ae,
      month: te,
      day: z,
      isDateQuery: N(v, H),
      isQuestionQuery: R(v)
    };
  }
  async function G(v, $) {
    const H = `https://date.nager.at/api/v4/Holidays/${v}/${$}`, P = await fetch(H, {
      method: "GET",
      headers: {
        Accept: "application/json"
      }
    });
    if (P.status === 204) return [];
    if (!P.ok)
      throw new Error(
        `Nager.Date API returned HTTP ${P.status}.`
      );
    const ae = await P.text();
    if (!ae.trim()) return [];
    let te;
    try {
      te = JSON.parse(ae);
    } catch {
      throw new Error(
        "Nager.Date returned invalid JSON."
      );
    }
    if (!Array.isArray(te))
      throw new Error(
        "Unexpected Nager.Date response format."
      );
    return te;
  }
  function Y(v, $) {
    return v.filter((H) => {
      if (!(H != null && H.date)) return !1;
      const P = H.date.split("-");
      return P.length !== 3 ? !1 : Number(P[1]) === $;
    });
  }
  function W(v, $, H, P) {
    const ae = `${$}-${String(H).padStart(2, "0")}-${String(P).padStart(2, "0")}`;
    return v.find(
      (te) => (te == null ? void 0 : te.date) === ae
    );
  }
  function ee(v, $, H) {
    const P = new Date(v, $ - 1, H);
    return P.getFullYear() === v && P.getMonth() === $ - 1 && P.getDate() === H;
  }
  return x.useEffect(() => {
    let v = !1;
    async function $() {
      try {
        o(!0), f(""), p([]), g(null);
        const H = b();
        if (!H)
          throw new Error(
            "Please Enter Valid Query"
          );
        const P = E(H), ae = M(H), te = C(H);
        if (!B(
          H,
          P,
          te
        ))
          throw new Error(
            "Please Enter Valid Query"
          );
        const z = w(
          H,
          P
        );
        if (g(z), z.isDateQuery && !ee(
          z.year,
          z.month,
          z.day
        ))
          throw new Error(
            `${Sr(z.month)} ${z.day}, ${z.year} is not a valid date.`
          );
        const K = await G(
          z.countryCode,
          z.year
        );
        if (v) return;
        if (z.isDateQuery) {
          const ne = W(
            K,
            z.year,
            z.month,
            z.day
          );
          p(
            ne ? [ne] : []
          );
        } else z.month !== null ? p(
          Y(
            K,
            z.month
          )
        ) : p(K);
        o(!1);
      } catch (H) {
        if (console.error(
          "Holiday Calendar Error:",
          H
        ), v) return;
        o(!1), f(
          (H == null ? void 0 : H.message) || "Please Enter Valid Query"
        );
      }
    }
    return $(), () => {
      v = !0;
    };
  }, [n == null ? void 0 : n.searchData]), x.useEffect(() => {
    var v;
    !i && !y.current && (y.current = !0, (v = n == null ? void 0 : n.messageHandlers) == null || v.componentLoaded());
  }, [i, n == null ? void 0 : n.messageHandlers]), i ? /* @__PURE__ */ j.jsx(
    ht,
    {
      sx: {
        p: 3,
        display: "flex",
        justifyContent: "center"
      },
      children: /* @__PURE__ */ j.jsxs(
        On,
        {
          spacing: 1.5,
          alignItems: "center",
          children: [
            /* @__PURE__ */ j.jsx(Bd, { size: 28 }),
            /* @__PURE__ */ j.jsx(
              Ke,
              {
                variant: "body2",
                color: "text.secondary",
                children: "Loading holidays..."
              }
            )
          ]
        }
      )
    }
  ) : s === "Please Enter Valid Query" ? /* @__PURE__ */ j.jsx(
    mr,
    {
      sx: {
        borderRadius: 2,
        border: `1px solid ${l.palette.divider}`,
        boxShadow: "none",
        backgroundColor: l.palette.background.paper
      },
      children: /* @__PURE__ */ j.jsxs(gr, { sx: { p: 3 }, children: [
        /* @__PURE__ */ j.jsx(
          Ke,
          {
            variant: "h6",
            fontWeight: 700,
            color: "text.primary",
            children: "Please Enter Valid Query"
          }
        ),
        /* @__PURE__ */ j.jsx(
          Ke,
          {
            variant: "body2",
            color: "text.secondary",
            sx: {
              mt: 0.75,
              mb: 2
            },
            children: "Try a query such as:"
          }
        ),
        /* @__PURE__ */ j.jsxs(On, { spacing: 0.75, children: [
          /* @__PURE__ */ j.jsx(Lf, { children: "Holidays in India 2026" }),
          /* @__PURE__ */ j.jsx(Lf, { children: "Is December 25 a holiday in the UK?" }),
          /* @__PURE__ */ j.jsx(Lf, { children: "Holidays in 7th month in UK 2026" })
        ] })
      ] })
    }
  ) : s ? /* @__PURE__ */ j.jsx(
    GE,
    {
      severity: "error",
      sx: {
        borderRadius: 2
      },
      children: s
    }
  ) : h != null && h.isQuestionQuery && (h != null && h.isDateQuery) && d.length === 0 ? /* @__PURE__ */ j.jsxs(ht, { children: [
    /* @__PURE__ */ j.jsx(
      Vy,
      {
        parsedQuery: h
      }
    ),
    /* @__PURE__ */ j.jsx(
      mr,
      {
        sx: {
          mt: 2,
          borderRadius: 2,
          border: `1px solid ${l.palette.error.main}`,
          boxShadow: "none",
          backgroundColor: l.palette.mode === "dark" ? "rgba(211, 47, 47, 0.10)" : "rgba(211, 47, 47, 0.04)"
        },
        children: /* @__PURE__ */ j.jsxs(gr, { sx: { p: 2.5 }, children: [
          /* @__PURE__ */ j.jsx(
            Ke,
            {
              variant: "h4",
              fontWeight: 800,
              color: "error.main",
              children: "NO"
            }
          ),
          /* @__PURE__ */ j.jsx(
            Ke,
            {
              variant: "body1",
              fontWeight: 600,
              color: "text.primary",
              sx: { mt: 0.5 },
              children: "No results found."
            }
          ),
          /* @__PURE__ */ j.jsxs(
            Ke,
            {
              variant: "body2",
              color: "text.secondary",
              sx: { mt: 1 },
              children: [
                Sr(
                  h.month
                ),
                " ",
                h.day,
                ",",
                " ",
                h.year,
                " is not listed as a public holiday in",
                " ",
                h.countryName,
                "."
              ]
            }
          )
        ] })
      }
    )
  ] }) : d.length === 0 ? /* @__PURE__ */ j.jsx(
    mr,
    {
      sx: {
        borderRadius: 2,
        border: `1px solid ${l.palette.divider}`,
        boxShadow: "none",
        backgroundColor: l.palette.background.paper
      },
      children: /* @__PURE__ */ j.jsxs(gr, { sx: { p: 3 }, children: [
        /* @__PURE__ */ j.jsx(
          Ke,
          {
            variant: "h6",
            fontWeight: 700,
            color: "text.primary",
            children: "No holidays found"
          }
        ),
        /* @__PURE__ */ j.jsx(
          Ke,
          {
            variant: "body2",
            color: "text.secondary",
            sx: { mt: 0.5 },
            children: "No public holidays match your query."
          }
        )
      ] })
    }
  ) : /* @__PURE__ */ j.jsxs(
    ht,
    {
      sx: {
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: l.palette.background.default,
        color: l.palette.text.primary
      },
      children: [
        /* @__PURE__ */ j.jsx(
          Vy,
          {
            parsedQuery: h
          }
        ),
        (h == null ? void 0 : h.isQuestionQuery) && /* @__PURE__ */ j.jsx(
          mr,
          {
            sx: {
              mt: 2,
              borderRadius: 2,
              border: `1px solid ${l.palette.success.main}`,
              boxShadow: "none",
              backgroundColor: l.palette.mode === "dark" ? "rgba(46, 125, 50, 0.10)" : "rgba(46, 125, 50, 0.04)"
            },
            children: /* @__PURE__ */ j.jsxs(gr, { sx: { p: 2 }, children: [
              /* @__PURE__ */ j.jsx(
                Ke,
                {
                  variant: "h4",
                  fontWeight: 800,
                  color: "success.main",
                  sx: { lineHeight: 1 },
                  children: "YES"
                }
              ),
              /* @__PURE__ */ j.jsxs(
                Ke,
                {
                  variant: "body2",
                  color: "text.secondary",
                  sx: { mt: 0.75 },
                  children: [
                    "This date is a public holiday in",
                    " ",
                    h.countryName,
                    "."
                  ]
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ j.jsxs(
          ht,
          {
            sx: {
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: h != null && h.month ? "minmax(0, 1fr) 270px" : "1fr"
              },
              gap: 2,
              mt: 2
            },
            children: [
              /* @__PURE__ */ j.jsxs(ht, { children: [
                /* @__PURE__ */ j.jsx(
                  On,
                  {
                    direction: "row",
                    justifyContent: "space-between",
                    alignItems: "end",
                    sx: { mb: 1.5 },
                    children: /* @__PURE__ */ j.jsxs(ht, { children: [
                      /* @__PURE__ */ j.jsx(
                        Ke,
                        {
                          variant: "h6",
                          fontWeight: 700,
                          color: "text.primary",
                          children: h.month ? `${Sr(
                            h.month
                          )} ${h.year}` : `Public Holidays ${h.year}`
                        }
                      ),
                      /* @__PURE__ */ j.jsxs(
                        Ke,
                        {
                          variant: "body2",
                          color: "text.secondary",
                          children: [
                            d.length,
                            " ",
                            d.length === 1 ? "holiday" : "holidays"
                          ]
                        }
                      )
                    ] })
                  }
                ),
                /* @__PURE__ */ j.jsx(On, { spacing: 1, children: d.map(
                  (v, $) => /* @__PURE__ */ j.jsx(
                    vR,
                    {
                      holiday: v
                    },
                    `${v.date}-${$}`
                  )
                ) })
              ] }),
              h.month && /* @__PURE__ */ j.jsx(
                bR,
                {
                  year: h.year,
                  month: h.month,
                  holidays: d
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function Vy({
  parsedQuery: n
}) {
  return n ? /* @__PURE__ */ j.jsxs(ht, { children: [
    /* @__PURE__ */ j.jsx(
      Ke,
      {
        variant: "h5",
        fontWeight: 700,
        color: "text.primary",
        children: "Holiday Calendar"
      }
    ),
    /* @__PURE__ */ j.jsxs(
      Ke,
      {
        variant: "body2",
        color: "text.secondary",
        sx: { mt: 0.4 },
        children: [
          n.countryName,
          " · ",
          n.year,
          n.month ? ` · ${Sr(
            n.month
          )}` : ""
        ]
      }
    ),
    /* @__PURE__ */ j.jsxs(
      On,
      {
        direction: "row",
        sx: {
          mt: 1.5,
          flexWrap: "wrap",
          gap: 0.75
        },
        children: [
          /* @__PURE__ */ j.jsx(
            wi,
            {
              size: "small",
              label: n.countryCode,
              variant: "outlined"
            }
          ),
          /* @__PURE__ */ j.jsx(
            wi,
            {
              size: "small",
              label: n.month ? Sr(
                n.month
              ) : "Full year",
              variant: "outlined"
            }
          ),
          n.day && /* @__PURE__ */ j.jsx(
            wi,
            {
              size: "small",
              label: `Day ${n.day}`,
              variant: "outlined"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ j.jsx(Yi, { sx: { mt: 2 } })
  ] }) : null;
}
function vR({
  holiday: n
}) {
  const l = ha(), {
    month: i,
    day: o
  } = ov(
    n == null ? void 0 : n.date
  );
  return /* @__PURE__ */ j.jsx(
    mr,
    {
      sx: {
        borderRadius: 2,
        border: `1px solid ${l.palette.divider}`,
        boxShadow: "none",
        backgroundColor: l.palette.background.paper,
        transition: "border-color 0.15s ease",
        "&:hover": {
          borderColor: l.palette.primary.main
        }
      },
      children: /* @__PURE__ */ j.jsxs(gr, { sx: { p: 1.75 }, children: [
        /* @__PURE__ */ j.jsxs(
          On,
          {
            direction: "row",
            spacing: 1.75,
            alignItems: "center",
            children: [
              /* @__PURE__ */ j.jsxs(
                ht,
                {
                  sx: {
                    width: 58,
                    minWidth: 58,
                    textAlign: "center",
                    border: `1px solid ${l.palette.divider}`,
                    borderRadius: 1.5,
                    py: 0.75,
                    backgroundColor: l.palette.action.hover
                  },
                  children: [
                    /* @__PURE__ */ j.jsx(
                      Ke,
                      {
                        variant: "caption",
                        fontWeight: 700,
                        color: "primary.main",
                        children: SR(i)
                      }
                    ),
                    /* @__PURE__ */ j.jsx(
                      Ke,
                      {
                        variant: "h5",
                        fontWeight: 700,
                        color: "text.primary",
                        sx: { lineHeight: 1.1 },
                        children: o
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ j.jsxs(
                ht,
                {
                  sx: {
                    minWidth: 0,
                    flex: 1
                  },
                  children: [
                    /* @__PURE__ */ j.jsx(
                      Ke,
                      {
                        variant: "subtitle1",
                        fontWeight: 700,
                        color: "text.primary",
                        sx: { lineHeight: 1.25 },
                        children: (n == null ? void 0 : n.name) || (n == null ? void 0 : n.localName) || "Public Holiday"
                      }
                    ),
                    /* @__PURE__ */ j.jsx(
                      Ke,
                      {
                        variant: "body2",
                        color: "text.secondary",
                        sx: { mt: 0.35 },
                        children: xR(
                          n == null ? void 0 : n.date
                        )
                      }
                    ),
                    /* @__PURE__ */ j.jsxs(
                      On,
                      {
                        direction: "row",
                        sx: {
                          mt: 0.75,
                          flexWrap: "wrap",
                          gap: 0.6
                        },
                        children: [
                          typeof (n == null ? void 0 : n.nationalHoliday) == "boolean" && /* @__PURE__ */ j.jsx(
                            wi,
                            {
                              size: "small",
                              label: n.nationalHoliday ? "National" : "Regional",
                              sx: {
                                height: 22,
                                fontSize: 11,
                                fontWeight: 600
                              }
                            }
                          ),
                          Array.isArray(
                            n == null ? void 0 : n.holidayTypes
                          ) && n.holidayTypes.slice(0, 2).map(
                            (s, f) => /* @__PURE__ */ j.jsx(
                              wi,
                              {
                                size: "small",
                                variant: "outlined",
                                label: s,
                                sx: {
                                  height: 22,
                                  fontSize: 11
                                }
                              },
                              `${s}-${f}`
                            )
                          )
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        Array.isArray(
          n == null ? void 0 : n.subdivisionCodes
        ) && n.subdivisionCodes.length > 0 && /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
          /* @__PURE__ */ j.jsx(Yi, { sx: { my: 1.25 } }),
          /* @__PURE__ */ j.jsxs(
            Ke,
            {
              variant: "caption",
              color: "text.secondary",
              children: [
                "Applicable regions:",
                " ",
                n.subdivisionCodes.join(
                  ", "
                )
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function bR({
  year: n,
  month: l,
  holidays: i
}) {
  const o = ha(), s = new Set(
    i.map(
      (y) => ov(
        y == null ? void 0 : y.date
      ).day
    ).filter(
      (y) => y !== null
    )
  ), f = /* @__PURE__ */ new Date(), d = f.getFullYear() === n && f.getMonth() + 1 === l, p = new Date(
    n,
    l - 1,
    1
  ).getDay(), h = new Date(
    n,
    l,
    0
  ).getDate(), g = [];
  for (let y = 0; y < p; y++)
    g.push(
      /* @__PURE__ */ j.jsx(
        ht,
        {
          sx: { height: 30 }
        },
        `empty-${y}`
      )
    );
  for (let y = 1; y <= h; y++) {
    const b = s.has(y), E = d && f.getDate() === y;
    g.push(
      /* @__PURE__ */ j.jsx(
        ht,
        {
          sx: {
            height: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          },
          children: /* @__PURE__ */ j.jsx(
            ht,
            {
              sx: {
                width: 27,
                height: 27,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: b || E ? 700 : 400,
                backgroundColor: b ? o.palette.primary.main : "transparent",
                color: b ? o.palette.primary.contrastText : o.palette.text.primary,
                border: E && !b ? `1.5px solid ${o.palette.primary.main}` : "none"
              },
              children: y
            }
          )
        },
        y
      )
    );
  }
  return /* @__PURE__ */ j.jsx(
    mr,
    {
      sx: {
        borderRadius: 2,
        border: `1px solid ${o.palette.divider}`,
        boxShadow: "none",
        backgroundColor: o.palette.background.paper,
        alignSelf: "start",
        position: {
          md: "sticky"
        },
        top: {
          md: 12
        }
      },
      children: /* @__PURE__ */ j.jsxs(gr, { sx: { p: 1.75 }, children: [
        /* @__PURE__ */ j.jsxs(
          On,
          {
            direction: "row",
            justifyContent: "space-between",
            alignItems: "center",
            sx: { mb: 1.5 },
            children: [
              /* @__PURE__ */ j.jsx(
                Ke,
                {
                  variant: "subtitle2",
                  fontWeight: 700,
                  color: "text.primary",
                  children: Sr(l)
                }
              ),
              /* @__PURE__ */ j.jsx(
                Ke,
                {
                  variant: "caption",
                  color: "text.secondary",
                  children: n
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ j.jsx(
          ht,
          {
            sx: {
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              mb: 0.5
            },
            children: [
              "S",
              "M",
              "T",
              "W",
              "T",
              "F",
              "S"
            ].map(
              (y, b) => /* @__PURE__ */ j.jsx(
                Ke,
                {
                  variant: "caption",
                  align: "center",
                  color: "text.secondary",
                  fontWeight: 600,
                  children: y
                },
                `${y}-${b}`
              )
            )
          }
        ),
        /* @__PURE__ */ j.jsx(
          ht,
          {
            sx: {
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)"
            },
            children: g
          }
        ),
        /* @__PURE__ */ j.jsx(Yi, { sx: { my: 1.25 } }),
        /* @__PURE__ */ j.jsxs(
          On,
          {
            direction: "row",
            spacing: 1.5,
            children: [
              /* @__PURE__ */ j.jsxs(
                On,
                {
                  direction: "row",
                  spacing: 0.5,
                  alignItems: "center",
                  children: [
                    /* @__PURE__ */ j.jsx(
                      ht,
                      {
                        sx: {
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          backgroundColor: o.palette.primary.main
                        }
                      }
                    ),
                    /* @__PURE__ */ j.jsx(
                      Ke,
                      {
                        variant: "caption",
                        color: "text.secondary",
                        children: "Holiday"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ j.jsxs(
                On,
                {
                  direction: "row",
                  spacing: 0.5,
                  alignItems: "center",
                  children: [
                    /* @__PURE__ */ j.jsx(
                      ht,
                      {
                        sx: {
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          border: `1px solid ${o.palette.primary.main}`
                        }
                      }
                    ),
                    /* @__PURE__ */ j.jsx(
                      Ke,
                      {
                        variant: "caption",
                        color: "text.secondary",
                        children: "Today"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
function Lf({
  children: n
}) {
  const l = ha();
  return /* @__PURE__ */ j.jsx(
    ht,
    {
      sx: {
        px: 1.25,
        py: 0.8,
        borderRadius: 1,
        backgroundColor: l.palette.action.hover,
        border: `1px solid ${l.palette.divider}`,
        color: l.palette.text.secondary,
        fontSize: 13
      },
      children: n
    }
  );
}
function ov(n) {
  if (!n)
    return {
      year: null,
      month: null,
      day: null
    };
  const l = n.split("-").map(Number);
  return l.length !== 3 ? {
    year: null,
    month: null,
    day: null
  } : {
    year: l[0],
    month: l[1],
    day: l[2]
  };
}
function SR(n) {
  return [
    "",
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ][n] || "";
}
function Sr(n) {
  return [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ][n] || "";
}
function xR(n) {
  if (!n) return "";
  const l = n.split("-").map(Number);
  if (l.length !== 3)
    return n;
  const [
    i,
    o,
    s
  ] = l;
  return new Date(
    i,
    o - 1,
    s
  ).toLocaleDateString(
    void 0,
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }
  );
}
function CR(n) {
  return n.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}
/**
 * react-router v7.18.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var $d = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, uv = /^[\\/]{2}/;
function ER(n, l) {
  return l + n.replace(/\\/g, "/");
}
var Gy = "popstate";
function Xy(n) {
  return typeof n == "object" && n != null && "pathname" in n && "search" in n && "hash" in n && "state" in n && "key" in n;
}
function TR(n = {}) {
  function l(o, s) {
    var g;
    let f = (g = s.state) == null ? void 0 : g.masked, { pathname: d, search: p, hash: h } = f || o.location;
    return od(
      "",
      { pathname: d, search: p, hash: h },
      // state defaults to `null` because `window.history.state` does
      s.state && s.state.usr || null,
      s.state && s.state.key || "default",
      f ? {
        pathname: o.location.pathname,
        search: o.location.search,
        hash: o.location.hash
      } : void 0
    );
  }
  function i(o, s) {
    return typeof s == "string" ? s : qi(s);
  }
  return AR(
    l,
    i,
    null,
    n
  );
}
function Pe(n, l) {
  if (n === !1 || n === null || typeof n > "u")
    throw new Error(l);
}
function qn(n, l) {
  if (!n) {
    typeof console < "u" && console.warn(l);
    try {
      throw new Error(l);
    } catch {
    }
  }
}
function RR() {
  return Math.random().toString(36).substring(2, 10);
}
function Qy(n, l) {
  return {
    usr: n.state,
    key: n.key,
    idx: l,
    masked: n.mask ? {
      pathname: n.pathname,
      search: n.search,
      hash: n.hash
    } : void 0
  };
}
function od(n, l, i = null, o, s) {
  return {
    pathname: typeof n == "string" ? n : n.pathname,
    search: "",
    hash: "",
    ...typeof l == "string" ? Rr(l) : l,
    state: i,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: l && l.key || o || RR(),
    mask: s
  };
}
function qi({
  pathname: n = "/",
  search: l = "",
  hash: i = ""
}) {
  return l && l !== "?" && (n += l.charAt(0) === "?" ? l : "?" + l), i && i !== "#" && (n += i.charAt(0) === "#" ? i : "#" + i), n;
}
function Rr(n) {
  let l = {};
  if (n) {
    let i = n.indexOf("#");
    i >= 0 && (l.hash = n.substring(i), n = n.substring(0, i));
    let o = n.indexOf("?");
    o >= 0 && (l.search = n.substring(o), n = n.substring(0, o)), n && (l.pathname = n);
  }
  return l;
}
function AR(n, l, i, o = {}) {
  let { window: s = document.defaultView, v5Compat: f = !1 } = o, d = s.history, p = "POP", h = null, g = y();
  g == null && (g = 0, d.replaceState({ ...d.state, idx: g }, ""));
  function y() {
    return (d.state || { idx: null }).idx;
  }
  function b() {
    p = "POP";
    let M = y(), _ = M == null ? null : M - g;
    g = M, h && h({ action: p, location: C.location, delta: _ });
  }
  function E(M, _) {
    p = "PUSH";
    let V = Xy(M) ? M : od(C.location, M, _);
    g = y() + 1;
    let N = Qy(V, g), B = C.createHref(V.mask || V);
    try {
      d.pushState(N, "", B);
    } catch (w) {
      if (w instanceof DOMException && w.name === "DataCloneError")
        throw w;
      s.location.assign(B);
    }
    f && h && h({ action: p, location: C.location, delta: 1 });
  }
  function R(M, _) {
    p = "REPLACE";
    let V = Xy(M) ? M : od(C.location, M, _);
    g = y();
    let N = Qy(V, g), B = C.createHref(V.mask || V);
    d.replaceState(N, "", B), f && h && h({ action: p, location: C.location, delta: 0 });
  }
  function T(M) {
    return MR(s, M);
  }
  let C = {
    get action() {
      return p;
    },
    get location() {
      return n(s, d);
    },
    listen(M) {
      if (h)
        throw new Error("A history only accepts one active listener");
      return s.addEventListener(Gy, b), h = M, () => {
        s.removeEventListener(Gy, b), h = null;
      };
    },
    createHref(M) {
      return l(s, M);
    },
    createURL: T,
    encodeLocation(M) {
      let _ = T(M);
      return {
        pathname: _.pathname,
        search: _.search,
        hash: _.hash
      };
    },
    push: E,
    replace: R,
    go(M) {
      return d.go(M);
    }
  };
  return C;
}
function MR(n, l, i = !1) {
  let o = "http://localhost";
  n && (o = n.location.origin !== "null" ? n.location.origin : n.location.href), Pe(o, "No window.location.(origin|href) available to create URL");
  let s = typeof l == "string" ? l : qi(l);
  return s = s.replace(/ $/, "%20"), !i && uv.test(s) && (s = o + s), new URL(s, o);
}
function sv(n, l, i = "/") {
  return OR(n, l, i, !1);
}
function OR(n, l, i, o, s) {
  let f = typeof l == "string" ? Rr(l) : l, d = pa(f.pathname || "/", i);
  if (d == null)
    return null;
  let p = zR(n), h = null, g = HR(d);
  for (let y = 0; h == null && y < p.length; ++y)
    h = LR(
      p[y],
      g,
      o
    );
  return h;
}
function zR(n) {
  let l = cv(n);
  return wR(l), l;
}
function cv(n, l = [], i = [], o = "", s = !1) {
  let f = (d, p, h = s, g) => {
    let y = {
      relativePath: g === void 0 ? d.path || "" : g,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: p,
      route: d
    };
    if (y.relativePath.startsWith("/")) {
      if (!y.relativePath.startsWith(o) && h)
        return;
      Pe(
        y.relativePath.startsWith(o),
        `Absolute route path "${y.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), y.relativePath = y.relativePath.slice(o.length);
    }
    let b = zn([o, y.relativePath]), E = i.concat(y);
    d.children && d.children.length > 0 && (Pe(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      d.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${b}".`
    ), cv(
      d.children,
      l,
      E,
      b,
      h
    )), !(d.path == null && !d.index) && l.push({
      path: b,
      score: kR(b, d.index),
      routesMeta: E.map((R, T) => {
        let [C, M] = pv(
          R.relativePath,
          R.caseSensitive,
          T === E.length - 1
        );
        return {
          ...R,
          matcher: C,
          compiledParams: M
        };
      })
    });
  };
  return n.forEach((d, p) => {
    var h;
    if (d.path === "" || !((h = d.path) != null && h.includes("?")))
      f(d, p);
    else
      for (let g of fv(d.path))
        f(d, p, !0, g);
  }), l;
}
function fv(n) {
  let l = n.split("/");
  if (l.length === 0) return [];
  let [i, ...o] = l, s = i.endsWith("?"), f = i.replace(/\?$/, "");
  if (o.length === 0)
    return s ? [f, ""] : [f];
  let d = fv(o.join("/")), p = [];
  return p.push(
    ...d.map(
      (h) => h === "" ? f : [f, h].join("/")
    )
  ), s && p.push(...d), p.map(
    (h) => n.startsWith("/") && h === "" ? "/" : h
  );
}
function wR(n) {
  n.sort(
    (l, i) => l.score !== i.score ? i.score - l.score : UR(
      l.routesMeta.map((o) => o.childrenIndex),
      i.routesMeta.map((o) => o.childrenIndex)
    )
  );
}
var DR = /^:[\w-]+$/, _R = 3, NR = 2, BR = 1, $R = 10, jR = -2, Ky = (n) => n === "*";
function kR(n, l) {
  let i = n.split("/"), o = i.length;
  return i.some(Ky) && (o += jR), l && (o += NR), i.filter((s) => !Ky(s)).reduce(
    (s, f) => s + (DR.test(f) ? _R : f === "" ? BR : $R),
    o
  );
}
function UR(n, l) {
  return n.length === l.length && n.slice(0, -1).every((o, s) => o === l[s]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    n[n.length - 1] - l[l.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function LR(n, l, i = !1) {
  let { routesMeta: o } = n, s = {}, f = "/", d = [];
  for (let p = 0; p < o.length; ++p) {
    let h = o[p], g = p === o.length - 1, y = f === "/" ? l : l.slice(f.length) || "/", b = {
      path: h.relativePath,
      caseSensitive: h.caseSensitive,
      end: g
    }, E = (
      // Use precomputed matcher if it exists
      h.matcher && h.compiledParams ? dv(
        b,
        y,
        h.matcher,
        h.compiledParams
      ) : Lu(b, y)
    ), R = h.route;
    if (!E && g && i && !o[o.length - 1].route.index && (E = Lu(
      {
        path: h.relativePath,
        caseSensitive: h.caseSensitive,
        end: !1
      },
      y
    )), !E)
      return null;
    Object.assign(s, E.params), d.push({
      // TODO: Can this as be avoided?
      params: s,
      pathname: zn([f, E.pathname]),
      pathnameBase: VR(
        zn([f, E.pathnameBase])
      ),
      route: R
    }), E.pathnameBase !== "/" && (f = zn([f, E.pathnameBase]));
  }
  return d;
}
function Lu(n, l) {
  typeof n == "string" && (n = { path: n, caseSensitive: !1, end: !0 });
  let [i, o] = pv(
    n.path,
    n.caseSensitive,
    n.end
  );
  return dv(n, l, i, o);
}
function dv(n, l, i, o) {
  let s = l.match(i);
  if (!s) return null;
  let f = s[0], d = f.replace(/(.)\/+$/, "$1"), p = s.slice(1);
  return {
    params: o.reduce(
      (g, { paramName: y, isOptional: b }, E) => {
        if (y === "*") {
          let T = p[E] || "";
          d = f.slice(0, f.length - T.length).replace(/(.)\/+$/, "$1");
        }
        const R = p[E];
        return b && !R ? g[y] = void 0 : g[y] = (R || "").replace(/%2F/g, "/"), g;
      },
      {}
    ),
    pathname: f,
    pathnameBase: d,
    pattern: n
  };
}
function pv(n, l = !1, i = !0) {
  qn(
    n === "*" || !n.endsWith("*") || n.endsWith("/*"),
    `Route path "${n}" will be treated as if it were "${n.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/, "/*")}".`
  );
  let o = [], s = "^" + n.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (d, p, h, g, y) => {
      if (o.push({ paramName: p, isOptional: h != null }), h) {
        let b = y.charAt(g + d.length);
        return b && b !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return n.endsWith("*") ? (o.push({ paramName: "*" }), s += n === "*" || n === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : i ? s += "\\/*$" : n !== "" && n !== "/" && (s += "(?:(?=\\/|$))"), [new RegExp(s, l ? void 0 : "i"), o];
}
function HR(n) {
  try {
    return n.split("/").map((l) => decodeURIComponent(l).replace(/\//g, "%2F")).join("/");
  } catch (l) {
    return qn(
      !1,
      `The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${l}).`
    ), n;
  }
}
function pa(n, l) {
  if (l === "/") return n;
  if (!n.toLowerCase().startsWith(l.toLowerCase()))
    return null;
  let i = l.endsWith("/") ? l.length - 1 : l.length, o = n.charAt(i);
  return o && o !== "/" ? null : n.slice(i) || "/";
}
function YR(n, l = "/") {
  let {
    pathname: i,
    search: o = "",
    hash: s = ""
  } = typeof n == "string" ? Rr(n) : n, f;
  return i ? (i = mv(i), i.startsWith("/") ? f = Zy(i.substring(1), "/") : f = Zy(i, l)) : f = l, {
    pathname: f,
    search: GR(o),
    hash: XR(s)
  };
}
function Zy(n, l) {
  let i = Hu(l).split("/");
  return n.split("/").forEach((s) => {
    s === ".." ? i.length > 1 && i.pop() : s !== "." && i.push(s);
  }), i.length > 1 ? i.join("/") : "/";
}
function Hf(n, l, i, o) {
  return `Cannot include a '${n}' character in a manually specified \`to.${l}\` field [${JSON.stringify(
    o
  )}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function qR(n) {
  return n.filter(
    (l, i) => i === 0 || l.route.path && l.route.path.length > 0
  );
}
function hv(n) {
  let l = qR(n);
  return l.map(
    (i, o) => o === l.length - 1 ? i.pathname : i.pathnameBase
  );
}
function jd(n, l, i, o = !1) {
  let s;
  typeof n == "string" ? s = Rr(n) : (s = { ...n }, Pe(
    !s.pathname || !s.pathname.includes("?"),
    Hf("?", "pathname", "search", s)
  ), Pe(
    !s.pathname || !s.pathname.includes("#"),
    Hf("#", "pathname", "hash", s)
  ), Pe(
    !s.search || !s.search.includes("#"),
    Hf("#", "search", "hash", s)
  ));
  let f = n === "" || s.pathname === "", d = f ? "/" : s.pathname, p;
  if (d == null)
    p = i;
  else {
    let b = l.length - 1;
    if (!o && d.startsWith("..")) {
      let E = d.split("/");
      for (; E[0] === ".."; )
        E.shift(), b -= 1;
      s.pathname = E.join("/");
    }
    p = b >= 0 ? l[b] : "/";
  }
  let h = YR(s, p), g = d && d !== "/" && d.endsWith("/"), y = (f || d === ".") && i.endsWith("/");
  return !h.pathname.endsWith("/") && (g || y) && (h.pathname += "/"), h;
}
var mv = (n) => n.replace(/[\\/]{2,}/g, "/"), zn = (n) => mv(n.join("/")), Hu = (n) => n.replace(/\/+$/, ""), VR = (n) => Hu(n).replace(/^\/*/, "/"), GR = (n) => !n || n === "?" ? "" : n.startsWith("?") ? n : "?" + n, XR = (n) => !n || n === "#" ? "" : n.startsWith("#") ? n : "#" + n, QR = class {
  constructor(n, l, i, o = !1) {
    this.status = n, this.statusText = l || "", this.internal = o, i instanceof Error ? (this.data = i.toString(), this.error = i) : this.data = i;
  }
};
function KR(n) {
  return n != null && typeof n.status == "number" && typeof n.statusText == "string" && typeof n.internal == "boolean" && "data" in n;
}
function ZR(n) {
  let l = n.map((i) => i.route.path).filter(Boolean);
  return zn(l) || "/";
}
var gv = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function yv(n, l) {
  let i = n;
  if (typeof i != "string" || !$d.test(i))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: i
    };
  let o = i, s = !1;
  if (gv)
    try {
      let f = new URL(window.location.href), d = uv.test(i) ? new URL(ER(i, f.protocol)) : new URL(i), p = pa(d.pathname, l);
      d.origin === f.origin && p != null ? i = p + d.search + d.hash : s = !0;
    } catch {
      qn(
        !1,
        `<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: o,
    isExternal: s,
    to: i
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var vv = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  vv
);
var JR = [
  "GET",
  ...vv
];
new Set(JR);
var PR = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function IR(n) {
  try {
    return PR.includes(new URL(n).protocol);
  } catch {
    return !1;
  }
}
var Ar = x.createContext(null);
Ar.displayName = "DataRouter";
var rs = x.createContext(null);
rs.displayName = "DataRouterState";
var bv = x.createContext(!1);
function FR() {
  return x.useContext(bv);
}
var Sv = x.createContext({
  isTransitioning: !1
});
Sv.displayName = "ViewTransition";
var WR = x.createContext(
  /* @__PURE__ */ new Map()
);
WR.displayName = "Fetchers";
var e5 = x.createContext(null);
e5.displayName = "Await";
var Cn = x.createContext(
  null
);
Cn.displayName = "Navigation";
var Ji = x.createContext(
  null
);
Ji.displayName = "Location";
var ma = x.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
ma.displayName = "Route";
var kd = x.createContext(null);
kd.displayName = "RouteError";
var xv = "REACT_ROUTER_ERROR", t5 = "REDIRECT", n5 = "ROUTE_ERROR_RESPONSE";
function a5(n) {
  if (n.startsWith(`${xv}:${t5}:{`))
    try {
      let l = JSON.parse(n.slice(28));
      if (typeof l == "object" && l && typeof l.status == "number" && typeof l.statusText == "string" && typeof l.location == "string" && typeof l.reloadDocument == "boolean" && typeof l.replace == "boolean")
        return l;
    } catch {
    }
}
function l5(n) {
  if (n.startsWith(
    `${xv}:${n5}:{`
  ))
    try {
      let l = JSON.parse(n.slice(40));
      if (typeof l == "object" && l && typeof l.status == "number" && typeof l.statusText == "string")
        return new QR(
          l.status,
          l.statusText,
          l.data
        );
    } catch {
    }
}
function r5(n, { relative: l } = {}) {
  Pe(
    Pi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: i, navigator: o } = x.useContext(Cn), { hash: s, pathname: f, search: d } = Ii(n, { relative: l }), p = f;
  return i !== "/" && (p = f === "/" ? i : zn([i, f])), o.createHref({ pathname: p, search: d, hash: s });
}
function Pi() {
  return x.useContext(Ji) != null;
}
function Xn() {
  return Pe(
    Pi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), x.useContext(Ji).location;
}
var Cv = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Ev(n) {
  x.useContext(Cn).static || x.useLayoutEffect(n);
}
function Tv() {
  let { isDataRoute: n } = x.useContext(ma);
  return n ? v5() : i5();
}
function i5() {
  Pe(
    Pi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let n = x.useContext(Ar), { basename: l, navigator: i } = x.useContext(Cn), { matches: o } = x.useContext(ma), { pathname: s } = Xn(), f = JSON.stringify(hv(o)), d = x.useRef(!1);
  return Ev(() => {
    d.current = !0;
  }), x.useCallback(
    (h, g = {}) => {
      if (qn(d.current, Cv), !d.current) return;
      if (typeof h == "number") {
        i.go(h);
        return;
      }
      let y = jd(
        h,
        JSON.parse(f),
        s,
        g.relative === "path"
      );
      n == null && l !== "/" && (y.pathname = y.pathname === "/" ? l : zn([l, y.pathname])), (g.replace ? i.replace : i.push)(
        y,
        g.state,
        g
      );
    },
    [
      l,
      i,
      f,
      s,
      n
    ]
  );
}
x.createContext(null);
function Ii(n, { relative: l } = {}) {
  let { matches: i } = x.useContext(ma), { pathname: o } = Xn(), s = JSON.stringify(hv(i));
  return x.useMemo(
    () => jd(
      n,
      JSON.parse(s),
      o,
      l === "path"
    ),
    [n, s, o, l]
  );
}
function o5(n, l) {
  return Rv(n, l);
}
function Rv(n, l, i) {
  var M;
  Pe(
    Pi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: o } = x.useContext(Cn), { matches: s } = x.useContext(ma), f = s[s.length - 1], d = f ? f.params : {}, p = f ? f.pathname : "/", h = f ? f.pathnameBase : "/", g = f && f.route;
  {
    let _ = g && g.path || "";
    Mv(
      p,
      !g || _.endsWith("*") || _.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${_}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${_}"> to <Route path="${_ === "/" ? "*" : `${_}/*`}">.`
    );
  }
  let y = Xn(), b;
  if (l) {
    let _ = typeof l == "string" ? Rr(l) : l;
    Pe(
      h === "/" || ((M = _.pathname) == null ? void 0 : M.startsWith(h)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${_.pathname}" was given in the \`location\` prop.`
    ), b = _;
  } else
    b = y;
  let E = b.pathname || "/", R = E;
  if (h !== "/") {
    let _ = h.replace(/^\//, "").split("/");
    R = "/" + E.replace(/^\//, "").split("/").slice(_.length).join("/");
  }
  let T = i && i.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    i.state.matches.map(
      (_) => Object.assign(_, {
        route: i.manifest[_.route.id] || _.route
      })
    )
  ) : sv(n, { pathname: R });
  qn(
    g || T != null,
    `No routes matched location "${b.pathname}${b.search}${b.hash}" `
  ), qn(
    T == null || T[T.length - 1].route.element !== void 0 || T[T.length - 1].route.Component !== void 0 || T[T.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let C = d5(
    T && T.map(
      (_) => Object.assign({}, _, {
        params: Object.assign({}, d, _.params),
        pathname: zn([
          h,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            _.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : _.pathname
        ]),
        pathnameBase: _.pathnameBase === "/" ? h : zn([
          h,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            _.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : _.pathnameBase
        ])
      })
    ),
    s,
    i
  );
  return l && C ? /* @__PURE__ */ x.createElement(
    Ji.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...b
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    C
  ) : C;
}
function u5() {
  let n = y5(), l = KR(n) ? `${n.status} ${n.statusText}` : n instanceof Error ? n.message : JSON.stringify(n), i = n instanceof Error ? n.stack : null, o = "rgba(200,200,200, 0.5)", s = { padding: "0.5rem", backgroundColor: o }, f = { padding: "2px 4px", backgroundColor: o }, d = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    n
  ), d = /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ x.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ x.createElement("code", { style: f }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ x.createElement("code", { style: f }, "errorElement"), " prop on your route.")), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ x.createElement("h3", { style: { fontStyle: "italic" } }, l), i ? /* @__PURE__ */ x.createElement("pre", { style: s }, i) : null, d);
}
var s5 = /* @__PURE__ */ x.createElement(u5, null), Av = class extends x.Component {
  constructor(n) {
    super(n), this.state = {
      location: n.location,
      revalidation: n.revalidation,
      error: n.error
    };
  }
  static getDerivedStateFromError(n) {
    return { error: n };
  }
  static getDerivedStateFromProps(n, l) {
    return l.location !== n.location || l.revalidation !== "idle" && n.revalidation === "idle" ? {
      error: n.error,
      location: n.location,
      revalidation: n.revalidation
    } : {
      error: n.error !== void 0 ? n.error : l.error,
      location: l.location,
      revalidation: n.revalidation || l.revalidation
    };
  }
  componentDidCatch(n, l) {
    this.props.onError ? this.props.onError(n, l) : console.error(
      "React Router caught the following error during render",
      n
    );
  }
  render() {
    let n = this.state.error;
    if (this.context && typeof n == "object" && n && "digest" in n && typeof n.digest == "string") {
      const i = l5(n.digest);
      i && (n = i);
    }
    let l = n !== void 0 ? /* @__PURE__ */ x.createElement(ma.Provider, { value: this.props.routeContext }, /* @__PURE__ */ x.createElement(
      kd.Provider,
      {
        value: n,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ x.createElement(c5, { error: n }, l) : l;
  }
};
Av.contextType = bv;
var Yf = /* @__PURE__ */ new WeakMap();
function c5({
  children: n,
  error: l
}) {
  let { basename: i } = x.useContext(Cn);
  if (typeof l == "object" && l && "digest" in l && typeof l.digest == "string") {
    let o = a5(l.digest);
    if (o) {
      let s = Yf.get(l);
      if (s) throw s;
      let f = yv(o.location, i), d = f.absoluteURL || f.to;
      if (IR(d))
        throw new Error("Invalid redirect location");
      if (gv && !Yf.get(l))
        if (f.isExternal || o.reloadDocument)
          window.location.href = d;
        else {
          const p = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(f.to, {
              replace: o.replace
            })
          );
          throw Yf.set(l, p), p;
        }
      return /* @__PURE__ */ x.createElement("meta", { httpEquiv: "refresh", content: `0;url=${d}` });
    }
  }
  return n;
}
function f5({ routeContext: n, match: l, children: i }) {
  let o = x.useContext(Ar);
  return o && o.static && o.staticContext && (l.route.errorElement || l.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = l.route.id), /* @__PURE__ */ x.createElement(ma.Provider, { value: n }, i);
}
function d5(n, l = [], i) {
  let o = i == null ? void 0 : i.state;
  if (n == null) {
    if (!o)
      return null;
    if (o.errors)
      n = o.matches;
    else if (l.length === 0 && !o.initialized && o.matches.length > 0)
      n = o.matches;
    else
      return null;
  }
  let s = n, f = o == null ? void 0 : o.errors;
  if (f != null) {
    let y = s.findIndex(
      (b) => b.route.id && (f == null ? void 0 : f[b.route.id]) !== void 0
    );
    Pe(
      y >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        f
      ).join(",")}`
    ), s = s.slice(
      0,
      Math.min(s.length, y + 1)
    );
  }
  let d = !1, p = -1;
  if (i && o) {
    d = o.renderFallback;
    for (let y = 0; y < s.length; y++) {
      let b = s[y];
      if ((b.route.HydrateFallback || b.route.hydrateFallbackElement) && (p = y), b.route.id) {
        let { loaderData: E, errors: R } = o, T = b.route.loader && !E.hasOwnProperty(b.route.id) && (!R || R[b.route.id] === void 0);
        if (b.route.lazy || T) {
          i.isStatic && (d = !0), p >= 0 ? s = s.slice(0, p + 1) : s = [s[0]];
          break;
        }
      }
    }
  }
  let h = i == null ? void 0 : i.onError, g = o && h ? (y, b) => {
    var E, R;
    h(y, {
      location: o.location,
      params: ((R = (E = o.matches) == null ? void 0 : E[0]) == null ? void 0 : R.params) ?? {},
      pattern: ZR(o.matches),
      errorInfo: b
    });
  } : void 0;
  return s.reduceRight(
    (y, b, E) => {
      let R, T = !1, C = null, M = null;
      o && (R = f && b.route.id ? f[b.route.id] : void 0, C = b.route.errorElement || s5, d && (p < 0 && E === 0 ? (Mv(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), T = !0, M = null) : p === E && (T = !0, M = b.route.hydrateFallbackElement || null)));
      let _ = l.concat(s.slice(0, E + 1)), V = () => {
        let N;
        return R ? N = C : T ? N = M : b.route.Component ? N = /* @__PURE__ */ x.createElement(b.route.Component, null) : b.route.element ? N = b.route.element : N = y, /* @__PURE__ */ x.createElement(
          f5,
          {
            match: b,
            routeContext: {
              outlet: y,
              matches: _,
              isDataRoute: o != null
            },
            children: N
          }
        );
      };
      return o && (b.route.ErrorBoundary || b.route.errorElement || E === 0) ? /* @__PURE__ */ x.createElement(
        Av,
        {
          location: o.location,
          revalidation: o.revalidation,
          component: C,
          error: R,
          children: V(),
          routeContext: { outlet: null, matches: _, isDataRoute: !0 },
          onError: g
        }
      ) : V();
    },
    null
  );
}
function Ud(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function p5(n) {
  let l = x.useContext(Ar);
  return Pe(l, Ud(n)), l;
}
function h5(n) {
  let l = x.useContext(rs);
  return Pe(l, Ud(n)), l;
}
function m5(n) {
  let l = x.useContext(ma);
  return Pe(l, Ud(n)), l;
}
function Ld(n) {
  let l = m5(n), i = l.matches[l.matches.length - 1];
  return Pe(
    i.route.id,
    `${n} can only be used on routes that contain a unique "id"`
  ), i.route.id;
}
function g5() {
  return Ld(
    "useRouteId"
    /* UseRouteId */
  );
}
function y5() {
  var o;
  let n = x.useContext(kd), l = h5(
    "useRouteError"
    /* UseRouteError */
  ), i = Ld(
    "useRouteError"
    /* UseRouteError */
  );
  return n !== void 0 ? n : (o = l.errors) == null ? void 0 : o[i];
}
function v5() {
  let { router: n } = p5(
    "useNavigate"
    /* UseNavigateStable */
  ), l = Ld(
    "useNavigate"
    /* UseNavigateStable */
  ), i = x.useRef(!1);
  return Ev(() => {
    i.current = !0;
  }), x.useCallback(
    async (s, f = {}) => {
      qn(i.current, Cv), i.current && (typeof s == "number" ? await n.navigate(s) : await n.navigate(s, { fromRouteId: l, ...f }));
    },
    [n, l]
  );
}
var Jy = {};
function Mv(n, l, i) {
  !l && !Jy[n] && (Jy[n] = !0, qn(!1, i));
}
x.memo(b5);
function b5({
  routes: n,
  manifest: l,
  future: i,
  state: o,
  isStatic: s,
  onError: f
}) {
  return Rv(n, void 0, {
    manifest: l,
    state: o,
    isStatic: s,
    onError: f
  });
}
function Ov(n) {
  Pe(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function S5({
  basename: n = "/",
  children: l = null,
  location: i,
  navigationType: o = "POP",
  navigator: s,
  static: f = !1,
  useTransitions: d
}) {
  Pe(
    !Pi(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let p = n.replace(/^\/*/, "/"), h = x.useMemo(
    () => ({
      basename: p,
      navigator: s,
      static: f,
      useTransitions: d,
      future: {}
    }),
    [p, s, f, d]
  );
  typeof i == "string" && (i = Rr(i));
  let {
    pathname: g = "/",
    search: y = "",
    hash: b = "",
    state: E = null,
    key: R = "default",
    mask: T
  } = i, C = x.useMemo(() => {
    let M = pa(g, p);
    return M == null ? null : {
      location: {
        pathname: M,
        search: y,
        hash: b,
        state: E,
        key: R,
        mask: T
      },
      navigationType: o
    };
  }, [p, g, y, b, E, R, o, T]);
  return qn(
    C != null,
    `<Router basename="${p}"> is not able to match the URL "${g}${y}${b}" because it does not start with the basename, so the <Router> won't render anything.`
  ), C == null ? null : /* @__PURE__ */ x.createElement(Cn.Provider, { value: h }, /* @__PURE__ */ x.createElement(Ji.Provider, { children: l, value: C }));
}
function x5({
  children: n,
  location: l
}) {
  return o5(ud(n), l);
}
function ud(n, l = []) {
  let i = [];
  return x.Children.forEach(n, (o, s) => {
    if (!x.isValidElement(o))
      return;
    let f = [...l, s];
    if (o.type === x.Fragment) {
      i.push.apply(
        i,
        ud(o.props.children, f)
      );
      return;
    }
    Pe(
      o.type === Ov,
      `[${typeof o.type == "string" ? o.type : o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), Pe(
      !o.props.index || !o.props.children,
      "An index route cannot have child routes."
    );
    let d = {
      id: o.props.id || f.join("-"),
      caseSensitive: o.props.caseSensitive,
      element: o.props.element,
      Component: o.props.Component,
      index: o.props.index,
      path: o.props.path,
      middleware: o.props.middleware,
      loader: o.props.loader,
      action: o.props.action,
      hydrateFallbackElement: o.props.hydrateFallbackElement,
      HydrateFallback: o.props.HydrateFallback,
      errorElement: o.props.errorElement,
      ErrorBoundary: o.props.ErrorBoundary,
      hasErrorBoundary: o.props.hasErrorBoundary === !0 || o.props.ErrorBoundary != null || o.props.errorElement != null,
      shouldRevalidate: o.props.shouldRevalidate,
      handle: o.props.handle,
      lazy: o.props.lazy
    };
    o.props.children && (d.children = ud(
      o.props.children,
      f
    )), i.push(d);
  }), i;
}
var wu = "get", Du = "application/x-www-form-urlencoded";
function is(n) {
  return typeof HTMLElement < "u" && n instanceof HTMLElement;
}
function C5(n) {
  return is(n) && n.tagName.toLowerCase() === "button";
}
function E5(n) {
  return is(n) && n.tagName.toLowerCase() === "form";
}
function T5(n) {
  return is(n) && n.tagName.toLowerCase() === "input";
}
function R5(n) {
  return !!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey);
}
function A5(n, l) {
  return n.button === 0 && // Ignore everything but left clicks
  (!l || l === "_self") && // Let browser handle "target=_blank" etc.
  !R5(n);
}
var Ru = null;
function M5() {
  if (Ru === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), Ru = !1;
    } catch {
      Ru = !0;
    }
  return Ru;
}
var O5 = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function qf(n) {
  return n != null && !O5.has(n) ? (qn(
    !1,
    `"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Du}"`
  ), null) : n;
}
function z5(n, l) {
  let i, o, s, f, d;
  if (E5(n)) {
    let p = n.getAttribute("action");
    o = p ? pa(p, l) : null, i = n.getAttribute("method") || wu, s = qf(n.getAttribute("enctype")) || Du, f = new FormData(n);
  } else if (C5(n) || T5(n) && (n.type === "submit" || n.type === "image")) {
    let p = n.form;
    if (p == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let h = n.getAttribute("formaction") || p.getAttribute("action");
    if (o = h ? pa(h, l) : null, i = n.getAttribute("formmethod") || p.getAttribute("method") || wu, s = qf(n.getAttribute("formenctype")) || qf(p.getAttribute("enctype")) || Du, f = new FormData(p, n), !M5()) {
      let { name: g, type: y, value: b } = n;
      if (y === "image") {
        let E = g ? `${g}.` : "";
        f.append(`${E}x`, "0"), f.append(`${E}y`, "0");
      } else g && f.append(g, b);
    }
  } else {
    if (is(n))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    i = wu, o = null, s = Du, d = n;
  }
  return f && s === "text/plain" && (d = f, f = void 0), { action: o, method: i.toLowerCase(), encType: s, formData: f, body: d };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Hd(n, l) {
  if (n === !1 || n === null || typeof n > "u")
    throw new Error(l);
}
function zv(n, l, i, o) {
  let s = typeof n == "string" ? new URL(
    n,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : n;
  return i ? s.pathname.endsWith("/") ? s.pathname = `${s.pathname}_.${o}` : s.pathname = `${s.pathname}.${o}` : s.pathname === "/" ? s.pathname = `_root.${o}` : l && pa(s.pathname, l) === "/" ? s.pathname = `${Hu(l)}/_root.${o}` : s.pathname = `${Hu(s.pathname)}.${o}`, s;
}
async function w5(n, l) {
  if (n.id in l)
    return l[n.id];
  try {
    let i = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      n.module
    );
    return l[n.id] = i, i;
  } catch (i) {
    return console.error(
      `Error loading route module \`${n.module}\`, reloading page...`
    ), console.error(i), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function D5(n) {
  return n == null ? !1 : n.href == null ? n.rel === "preload" && typeof n.imageSrcSet == "string" && typeof n.imageSizes == "string" : typeof n.rel == "string" && typeof n.href == "string";
}
async function _5(n, l, i) {
  let o = await Promise.all(
    n.map(async (s) => {
      let f = l.routes[s.route.id];
      if (f) {
        let d = await w5(f, i);
        return d.links ? d.links() : [];
      }
      return [];
    })
  );
  return j5(
    o.flat(1).filter(D5).filter((s) => s.rel === "stylesheet" || s.rel === "preload").map(
      (s) => s.rel === "stylesheet" ? { ...s, rel: "prefetch", as: "style" } : { ...s, rel: "prefetch" }
    )
  );
}
function Py(n, l, i, o, s, f) {
  let d = (h, g) => i[g] ? h.route.id !== i[g].route.id : !0, p = (h, g) => {
    var y;
    return (
      // param change, /users/123 -> /users/456
      i[g].pathname !== h.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((y = i[g].route.path) == null ? void 0 : y.endsWith("*")) && i[g].params["*"] !== h.params["*"]
    );
  };
  return f === "assets" ? l.filter(
    (h, g) => d(h, g) || p(h, g)
  ) : f === "data" ? l.filter((h, g) => {
    var b;
    let y = o.routes[h.route.id];
    if (!y || !y.hasLoader)
      return !1;
    if (d(h, g) || p(h, g))
      return !0;
    if (h.route.shouldRevalidate) {
      let E = h.route.shouldRevalidate({
        currentUrl: new URL(
          s.pathname + s.search + s.hash,
          window.origin
        ),
        currentParams: ((b = i[0]) == null ? void 0 : b.params) || {},
        nextUrl: new URL(n, window.origin),
        nextParams: h.params,
        defaultShouldRevalidate: !0
      });
      if (typeof E == "boolean")
        return E;
    }
    return !0;
  }) : [];
}
function N5(n, l, { includeHydrateFallback: i } = {}) {
  return B5(
    n.map((o) => {
      let s = l.routes[o.route.id];
      if (!s) return [];
      let f = [s.module];
      return s.clientActionModule && (f = f.concat(s.clientActionModule)), s.clientLoaderModule && (f = f.concat(s.clientLoaderModule)), i && s.hydrateFallbackModule && (f = f.concat(s.hydrateFallbackModule)), s.imports && (f = f.concat(s.imports)), f;
    }).flat(1)
  );
}
function B5(n) {
  return [...new Set(n)];
}
function $5(n) {
  let l = {}, i = Object.keys(n).sort();
  for (let o of i)
    l[o] = n[o];
  return l;
}
function j5(n, l) {
  let i = /* @__PURE__ */ new Set();
  return new Set(l), n.reduce((o, s) => {
    let f = JSON.stringify($5(s));
    return i.has(f) || (i.add(f), o.push({ key: f, link: s })), o;
  }, []);
}
function Yd() {
  let n = x.useContext(Ar);
  return Hd(
    n,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), n;
}
function k5() {
  let n = x.useContext(rs);
  return Hd(
    n,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), n;
}
var qd = x.createContext(void 0);
qd.displayName = "FrameworkContext";
function os() {
  let n = x.useContext(qd);
  return Hd(
    n,
    "You must render this element inside a <HydratedRouter> element"
  ), n;
}
function U5(n, l) {
  let i = x.useContext(qd), [o, s] = x.useState(!1), [f, d] = x.useState(!1), { onFocus: p, onBlur: h, onMouseEnter: g, onMouseLeave: y, onTouchStart: b } = l, E = x.useRef(null);
  x.useEffect(() => {
    if (n === "render" && d(!0), n === "viewport") {
      let C = (_) => {
        _.forEach((V) => {
          d(V.isIntersecting);
        });
      }, M = new IntersectionObserver(C, { threshold: 0.5 });
      return E.current && M.observe(E.current), () => {
        M.disconnect();
      };
    }
  }, [n]), x.useEffect(() => {
    if (o) {
      let C = setTimeout(() => {
        d(!0);
      }, 100);
      return () => {
        clearTimeout(C);
      };
    }
  }, [o]);
  let R = () => {
    s(!0);
  }, T = () => {
    s(!1), d(!1);
  };
  return i ? n !== "intent" ? [f, E, {}] : [
    f,
    E,
    {
      onFocus: Ti(p, R),
      onBlur: Ti(h, T),
      onMouseEnter: Ti(g, R),
      onMouseLeave: Ti(y, T),
      onTouchStart: Ti(b, R)
    }
  ] : [!1, E, {}];
}
function Ti(n, l) {
  return (i) => {
    n && n(i), i.defaultPrevented || l(i);
  };
}
function L5({ page: n, ...l }) {
  let i = FR(), { nonce: o } = os(), { router: s } = Yd(), f = x.useMemo(
    () => sv(s.routes, n, s.basename),
    [s.routes, n, s.basename]
  );
  return f ? (l.nonce == null && o && (l = { ...l, nonce: o }), i ? /* @__PURE__ */ x.createElement(Y5, { page: n, matches: f, ...l }) : /* @__PURE__ */ x.createElement(q5, { page: n, matches: f, ...l })) : null;
}
function H5(n) {
  let { manifest: l, routeModules: i } = os(), [o, s] = x.useState([]);
  return x.useEffect(() => {
    let f = !1;
    return _5(n, l, i).then(
      (d) => {
        f || s(d);
      }
    ), () => {
      f = !0;
    };
  }, [n, l, i]), o;
}
function Y5({
  page: n,
  matches: l,
  ...i
}) {
  let o = Xn(), { future: s } = os(), { basename: f } = Yd(), d = x.useMemo(() => {
    if (n === o.pathname + o.search + o.hash)
      return [];
    let p = zv(
      n,
      f,
      s.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), h = !1, g = [];
    for (let y of l)
      typeof y.route.shouldRevalidate == "function" ? h = !0 : g.push(y.route.id);
    return h && g.length > 0 && p.searchParams.set("_routes", g.join(",")), [p.pathname + p.search];
  }, [
    f,
    s.v8_trailingSlashAwareDataRequests,
    n,
    o,
    l
  ]);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, d.map((p) => /* @__PURE__ */ x.createElement("link", { key: p, rel: "prefetch", as: "fetch", href: p, ...i })));
}
function q5({
  page: n,
  matches: l,
  ...i
}) {
  let o = Xn(), { future: s, manifest: f, routeModules: d } = os(), { basename: p } = Yd(), { loaderData: h, matches: g } = k5(), y = x.useMemo(
    () => Py(
      n,
      l,
      g,
      f,
      o,
      "data"
    ),
    [n, l, g, f, o]
  ), b = x.useMemo(
    () => Py(
      n,
      l,
      g,
      f,
      o,
      "assets"
    ),
    [n, l, g, f, o]
  ), E = x.useMemo(() => {
    if (n === o.pathname + o.search + o.hash)
      return [];
    let C = /* @__PURE__ */ new Set(), M = !1;
    if (l.forEach((V) => {
      var B;
      let N = f.routes[V.route.id];
      !N || !N.hasLoader || (!y.some((w) => w.route.id === V.route.id) && V.route.id in h && ((B = d[V.route.id]) != null && B.shouldRevalidate) || N.hasClientLoader ? M = !0 : C.add(V.route.id));
    }), C.size === 0)
      return [];
    let _ = zv(
      n,
      p,
      s.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return M && C.size > 0 && _.searchParams.set(
      "_routes",
      l.filter((V) => C.has(V.route.id)).map((V) => V.route.id).join(",")
    ), [_.pathname + _.search];
  }, [
    p,
    s.v8_trailingSlashAwareDataRequests,
    h,
    o,
    f,
    y,
    l,
    n,
    d
  ]), R = x.useMemo(
    () => N5(b, f),
    [b, f]
  ), T = H5(b);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, E.map((C) => /* @__PURE__ */ x.createElement("link", { key: C, rel: "prefetch", as: "fetch", href: C, ...i })), R.map((C) => /* @__PURE__ */ x.createElement("link", { key: C, rel: "modulepreload", href: C, ...i })), T.map(({ key: C, link: M }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ x.createElement(
      "link",
      {
        key: C,
        nonce: i.nonce,
        ...M,
        crossOrigin: M.crossOrigin ?? i.crossOrigin
      }
    )
  )));
}
function V5(...n) {
  return (l) => {
    n.forEach((i) => {
      typeof i == "function" ? i(l) : i != null && (i.current = l);
    });
  };
}
var G5 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  G5 && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.2");
} catch {
}
function X5({
  basename: n,
  children: l,
  useTransitions: i,
  window: o
}) {
  let s = x.useRef();
  s.current == null && (s.current = TR({ window: o, v5Compat: !0 }));
  let f = s.current, [d, p] = x.useState({
    action: f.action,
    location: f.location
  }), h = x.useCallback(
    (g) => {
      i === !1 ? p(g) : x.startTransition(() => p(g));
    },
    [i]
  );
  return x.useLayoutEffect(() => f.listen(h), [f, h]), /* @__PURE__ */ x.createElement(
    S5,
    {
      basename: n,
      children: l,
      location: d.location,
      navigationType: d.action,
      navigator: f,
      useTransitions: i
    }
  );
}
var wv = x.forwardRef(
  function({
    onClick: l,
    discover: i = "render",
    prefetch: o = "none",
    relative: s,
    reloadDocument: f,
    replace: d,
    mask: p,
    state: h,
    target: g,
    to: y,
    preventScrollReset: b,
    viewTransition: E,
    defaultShouldRevalidate: R,
    ...T
  }, C) {
    let { basename: M, navigator: _, useTransitions: V } = x.useContext(Cn), N = typeof y == "string" && $d.test(y), B = yv(y, M);
    y = B.to;
    let w = r5(y, { relative: s }), G = Xn(), Y = null;
    if (p) {
      let te = jd(
        p,
        [],
        G.mask ? G.mask.pathname : "/",
        !0
      );
      M !== "/" && (te.pathname = te.pathname === "/" ? M : zn([M, te.pathname])), Y = _.createHref(te);
    }
    let [W, ee, v] = U5(
      o,
      T
    ), $ = J5(y, {
      replace: d,
      mask: p,
      state: h,
      target: g,
      preventScrollReset: b,
      relative: s,
      viewTransition: E,
      defaultShouldRevalidate: R,
      useTransitions: V
    });
    function H(te) {
      l && l(te), te.defaultPrevented || $(te);
    }
    let P = !(B.isExternal || f), ae = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ x.createElement(
        "a",
        {
          ...T,
          ...v,
          href: (P ? Y : void 0) || B.absoluteURL || w,
          onClick: P ? H : l,
          ref: V5(C, ee),
          target: g,
          "data-discover": !N && i === "render" ? "true" : void 0
        }
      )
    );
    return W && !N ? /* @__PURE__ */ x.createElement(x.Fragment, null, ae, /* @__PURE__ */ x.createElement(L5, { page: w })) : ae;
  }
);
wv.displayName = "Link";
var Q5 = x.forwardRef(
  function({
    "aria-current": l = "page",
    caseSensitive: i = !1,
    className: o = "",
    end: s = !1,
    style: f,
    to: d,
    viewTransition: p,
    children: h,
    ...g
  }, y) {
    let b = Ii(d, { relative: g.relative }), E = Xn(), R = x.useContext(rs), { navigator: T, basename: C } = x.useContext(Cn), M = R != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    eA(b) && p === !0, _ = T.encodeLocation ? T.encodeLocation(b).pathname : b.pathname, V = E.pathname, N = R && R.navigation && R.navigation.location ? R.navigation.location.pathname : null;
    i || (V = V.toLowerCase(), N = N ? N.toLowerCase() : null, _ = _.toLowerCase()), N && C && (N = pa(N, C) || N);
    const B = _ !== "/" && _.endsWith("/") ? _.length - 1 : _.length;
    let w = V === _ || !s && V.startsWith(_) && V.charAt(B) === "/", G = N != null && (N === _ || !s && N.startsWith(_) && N.charAt(_.length) === "/"), Y = {
      isActive: w,
      isPending: G,
      isTransitioning: M
    }, W = w ? l : void 0, ee;
    typeof o == "function" ? ee = o(Y) : ee = [
      o,
      w ? "active" : null,
      G ? "pending" : null,
      M ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let v = typeof f == "function" ? f(Y) : f;
    return /* @__PURE__ */ x.createElement(
      wv,
      {
        ...g,
        "aria-current": W,
        className: ee,
        ref: y,
        style: v,
        to: d,
        viewTransition: p
      },
      typeof h == "function" ? h(Y) : h
    );
  }
);
Q5.displayName = "NavLink";
var K5 = x.forwardRef(
  ({
    discover: n = "render",
    fetcherKey: l,
    navigate: i,
    reloadDocument: o,
    replace: s,
    state: f,
    method: d = wu,
    action: p,
    onSubmit: h,
    relative: g,
    preventScrollReset: y,
    viewTransition: b,
    defaultShouldRevalidate: E,
    ...R
  }, T) => {
    let { useTransitions: C } = x.useContext(Cn), M = F5(), _ = W5(p, { relative: g }), V = d.toLowerCase() === "get" ? "get" : "post", N = typeof p == "string" && $d.test(p), B = (w) => {
      if (h && h(w), w.defaultPrevented) return;
      w.preventDefault();
      let G = w.nativeEvent.submitter, Y = (G == null ? void 0 : G.getAttribute("formmethod")) || d, W = () => M(G || w.currentTarget, {
        fetcherKey: l,
        method: Y,
        navigate: i,
        replace: s,
        state: f,
        relative: g,
        preventScrollReset: y,
        viewTransition: b,
        defaultShouldRevalidate: E
      });
      C && i !== !1 ? x.startTransition(() => W()) : W();
    };
    return /* @__PURE__ */ x.createElement(
      "form",
      {
        ref: T,
        method: V,
        action: _,
        onSubmit: o ? h : B,
        ...R,
        "data-discover": !N && n === "render" ? "true" : void 0
      }
    );
  }
);
K5.displayName = "Form";
function Z5(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Dv(n) {
  let l = x.useContext(Ar);
  return Pe(l, Z5(n)), l;
}
function J5(n, {
  target: l,
  replace: i,
  mask: o,
  state: s,
  preventScrollReset: f,
  relative: d,
  viewTransition: p,
  defaultShouldRevalidate: h,
  useTransitions: g
} = {}) {
  let y = Tv(), b = Xn(), E = Ii(n, { relative: d });
  return x.useCallback(
    (R) => {
      if (A5(R, l)) {
        R.preventDefault();
        let T = i !== void 0 ? i : qi(b) === qi(E), C = () => y(n, {
          replace: T,
          mask: o,
          state: s,
          preventScrollReset: f,
          relative: d,
          viewTransition: p,
          defaultShouldRevalidate: h
        });
        g ? x.startTransition(() => C()) : C();
      }
    },
    [
      b,
      y,
      E,
      i,
      o,
      s,
      l,
      n,
      f,
      d,
      p,
      h,
      g
    ]
  );
}
var P5 = 0, I5 = () => `__${String(++P5)}__`;
function F5() {
  let { router: n } = Dv(
    "useSubmit"
    /* UseSubmit */
  ), { basename: l } = x.useContext(Cn), i = g5(), o = n.fetch, s = n.navigate;
  return x.useCallback(
    async (f, d = {}) => {
      let { action: p, method: h, encType: g, formData: y, body: b } = z5(
        f,
        l
      );
      if (d.navigate === !1) {
        let E = d.fetcherKey || I5();
        await o(E, i, d.action || p, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: y,
          body: b,
          formMethod: d.method || h,
          formEncType: d.encType || g,
          flushSync: d.flushSync
        });
      } else
        await s(d.action || p, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: y,
          body: b,
          formMethod: d.method || h,
          formEncType: d.encType || g,
          replace: d.replace,
          state: d.state,
          fromRouteId: i,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition
        });
    },
    [o, s, l, i]
  );
}
function W5(n, { relative: l } = {}) {
  let { basename: i } = x.useContext(Cn), o = x.useContext(ma);
  Pe(o, "useFormAction must be used inside a RouteContext");
  let [s] = o.matches.slice(-1), f = { ...Ii(n || ".", { relative: l }) }, d = Xn();
  if (n == null) {
    f.search = d.search;
    let p = new URLSearchParams(f.search), h = p.getAll("index");
    if (h.some((y) => y === "")) {
      p.delete("index"), h.filter((b) => b).forEach((b) => p.append("index", b));
      let y = p.toString();
      f.search = y ? `?${y}` : "";
    }
  }
  return (!n || n === ".") && s.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"), i !== "/" && (f.pathname = f.pathname === "/" ? i : zn([i, f.pathname])), qi(f);
}
function eA(n, { relative: l } = {}) {
  let i = x.useContext(Sv);
  Pe(
    i != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: o } = Dv(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), s = Ii(n, { relative: l });
  if (!i.isTransitioning)
    return !1;
  let f = pa(i.currentLocation.pathname, o) || i.currentLocation.pathname, d = pa(i.nextLocation.pathname, o) || i.nextLocation.pathname;
  return Lu(s.pathname, d) != null || Lu(s.pathname, f) != null;
}
var Vf = { exports: {} }, Ri = {}, Gf = { exports: {} }, Xf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Iy;
function tA() {
  return Iy || (Iy = 1, (function(n) {
    function l(z, K) {
      var ne = z.length;
      z.push(K);
      e: for (; 0 < ne; ) {
        var le = ne - 1 >>> 1, me = z[le];
        if (0 < s(me, K))
          z[le] = K, z[ne] = me, ne = le;
        else break e;
      }
    }
    function i(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var K = z[0], ne = z.pop();
      if (ne !== K) {
        z[0] = ne;
        e: for (var le = 0, me = z.length, O = me >>> 1; le < O; ) {
          var Q = 2 * (le + 1) - 1, re = z[Q], ie = Q + 1, de = z[ie];
          if (0 > s(re, ne))
            ie < me && 0 > s(de, re) ? (z[le] = de, z[ie] = ne, le = ie) : (z[le] = re, z[Q] = ne, le = Q);
          else if (ie < me && 0 > s(de, ne))
            z[le] = de, z[ie] = ne, le = ie;
          else break e;
        }
      }
      return K;
    }
    function s(z, K) {
      var ne = z.sortIndex - K.sortIndex;
      return ne !== 0 ? ne : z.id - K.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, p = d.now();
      n.unstable_now = function() {
        return d.now() - p;
      };
    }
    var h = [], g = [], y = 1, b = null, E = 3, R = !1, T = !1, C = !1, M = !1, _ = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    function B(z) {
      for (var K = i(g); K !== null; ) {
        if (K.callback === null) o(g);
        else if (K.startTime <= z)
          o(g), K.sortIndex = K.expirationTime, l(h, K);
        else break;
        K = i(g);
      }
    }
    function w(z) {
      if (C = !1, B(z), !T)
        if (i(h) !== null)
          T = !0, G || (G = !0, H());
        else {
          var K = i(g);
          K !== null && te(w, K.startTime - z);
        }
    }
    var G = !1, Y = -1, W = 5, ee = -1;
    function v() {
      return M ? !0 : !(n.unstable_now() - ee < W);
    }
    function $() {
      if (M = !1, G) {
        var z = n.unstable_now();
        ee = z;
        var K = !0;
        try {
          e: {
            T = !1, C && (C = !1, V(Y), Y = -1), R = !0;
            var ne = E;
            try {
              t: {
                for (B(z), b = i(h); b !== null && !(b.expirationTime > z && v()); ) {
                  var le = b.callback;
                  if (typeof le == "function") {
                    b.callback = null, E = b.priorityLevel;
                    var me = le(
                      b.expirationTime <= z
                    );
                    if (z = n.unstable_now(), typeof me == "function") {
                      b.callback = me, B(z), K = !0;
                      break t;
                    }
                    b === i(h) && o(h), B(z);
                  } else o(h);
                  b = i(h);
                }
                if (b !== null) K = !0;
                else {
                  var O = i(g);
                  O !== null && te(
                    w,
                    O.startTime - z
                  ), K = !1;
                }
              }
              break e;
            } finally {
              b = null, E = ne, R = !1;
            }
            K = void 0;
          }
        } finally {
          K ? H() : G = !1;
        }
      }
    }
    var H;
    if (typeof N == "function")
      H = function() {
        N($);
      };
    else if (typeof MessageChannel < "u") {
      var P = new MessageChannel(), ae = P.port2;
      P.port1.onmessage = $, H = function() {
        ae.postMessage(null);
      };
    } else
      H = function() {
        _($, 0);
      };
    function te(z, K) {
      Y = _(function() {
        z(n.unstable_now());
      }, K);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, n.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < z ? Math.floor(1e3 / z) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, n.unstable_next = function(z) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = E;
      }
      var ne = E;
      E = K;
      try {
        return z();
      } finally {
        E = ne;
      }
    }, n.unstable_requestPaint = function() {
      M = !0;
    }, n.unstable_runWithPriority = function(z, K) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var ne = E;
      E = z;
      try {
        return K();
      } finally {
        E = ne;
      }
    }, n.unstable_scheduleCallback = function(z, K, ne) {
      var le = n.unstable_now();
      switch (typeof ne == "object" && ne !== null ? (ne = ne.delay, ne = typeof ne == "number" && 0 < ne ? le + ne : le) : ne = le, z) {
        case 1:
          var me = -1;
          break;
        case 2:
          me = 250;
          break;
        case 5:
          me = 1073741823;
          break;
        case 4:
          me = 1e4;
          break;
        default:
          me = 5e3;
      }
      return me = ne + me, z = {
        id: y++,
        callback: K,
        priorityLevel: z,
        startTime: ne,
        expirationTime: me,
        sortIndex: -1
      }, ne > le ? (z.sortIndex = ne, l(g, z), i(h) === null && z === i(g) && (C ? (V(Y), Y = -1) : C = !0, te(w, ne - le))) : (z.sortIndex = me, l(h, z), T || R || (T = !0, G || (G = !0, H()))), z;
    }, n.unstable_shouldYield = v, n.unstable_wrapCallback = function(z) {
      var K = E;
      return function() {
        var ne = E;
        E = K;
        try {
          return z.apply(this, arguments);
        } finally {
          E = ne;
        }
      };
    };
  })(Xf)), Xf;
}
var Fy;
function nA() {
  return Fy || (Fy = 1, Gf.exports = tA()), Gf.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wy;
function aA() {
  if (Wy) return Ri;
  Wy = 1;
  var n = nA(), l = cd(), i = ev();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, r = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (r = u.return, r !== null) {
          a = r;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === a) return h(u), e;
          if (c === r) return h(u), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== r.return) a = u, r = c;
      else {
        for (var m = !1, S = u.child; S; ) {
          if (S === a) {
            m = !0, a = u, r = c;
            break;
          }
          if (S === r) {
            m = !0, r = u, a = c;
            break;
          }
          S = S.sibling;
        }
        if (!m) {
          for (S = c.child; S; ) {
            if (S === a) {
              m = !0, a = c, r = u;
              break;
            }
            if (S === r) {
              m = !0, r = c, a = u;
              break;
            }
            S = S.sibling;
          }
          if (!m) throw Error(o(189));
        }
      }
      if (a.alternate !== r) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function y(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = y(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var b = Object.assign, E = Symbol.for("react.element"), R = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), N = Symbol.for("react.context"), B = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), Y = Symbol.for("react.memo"), W = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), v = Symbol.for("react.memo_cache_sentinel"), $ = Symbol.iterator;
  function H(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var P = Symbol.for("react.client.reference");
  function ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === P ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case _:
        return "Profiler";
      case M:
        return "StrictMode";
      case w:
        return "Suspense";
      case G:
        return "SuspenseList";
      case ee:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case T:
          return "Portal";
        case N:
          return e.displayName || "Context";
        case V:
          return (e._context.displayName || "Context") + ".Consumer";
        case B:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Y:
          return t = e.displayName || null, t !== null ? t : ae(e.type) || "Memo";
        case W:
          t = e._payload, e = e._init;
          try {
            return ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var te = Array.isArray, z = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, K = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, le = [], me = -1;
  function O(e) {
    return { current: e };
  }
  function Q(e) {
    0 > me || (e.current = le[me], le[me] = null, me--);
  }
  function re(e, t) {
    me++, le[me] = e.current, e.current = t;
  }
  var ie = O(null), de = O(null), he = O(null), Ce = O(null);
  function Ie(e, t) {
    switch (re(he, t), re(de, e), re(ie, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ug(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ug(t), e = sg(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Q(ie), re(ie, e);
  }
  function Ye() {
    Q(ie), Q(de), Q(he);
  }
  function En(e) {
    e.memoizedState !== null && re(Ce, e);
    var t = ie.current, a = sg(t, e.type);
    t !== a && (re(de, e), re(ie, a));
  }
  function Ct(e) {
    de.current === e && (Q(ie), Q(de)), Ce.current === e && (Q(Ce), gi._currentValue = ne);
  }
  var Zt, Za;
  function Ut(e) {
    if (Zt === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Zt = t && t[1] || "", Za = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zt + e + Za;
  }
  var Ja = !1;
  function ga(e, t) {
    if (!e || Ja) return "";
    Ja = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (X) {
                  var q = X;
                }
                Reflect.construct(e, [], F);
              } else {
                try {
                  F.call();
                } catch (X) {
                  q = X;
                }
                e.call(F.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                q = X;
              }
              (F = e()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (X) {
            if (X && q && typeof X.stack == "string")
              return [X.stack, q.stack];
          }
          return [null, null];
        }
      };
      r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        r.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = r.DetermineComponentFrameRoot(), m = c[0], S = c[1];
      if (m && S) {
        var A = m.split(`
`), L = S.split(`
`);
        for (u = r = 0; r < A.length && !A[r].includes("DetermineComponentFrameRoot"); )
          r++;
        for (; u < L.length && !L[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (r === A.length || u === L.length)
          for (r = A.length - 1, u = L.length - 1; 1 <= r && 0 <= u && A[r] !== L[u]; )
            u--;
        for (; 1 <= r && 0 <= u; r--, u--)
          if (A[r] !== L[u]) {
            if (r !== 1 || u !== 1)
              do
                if (r--, u--, 0 > u || A[r] !== L[u]) {
                  var Z = `
` + A[r].replace(" at new ", " at ");
                  return e.displayName && Z.includes("<anonymous>") && (Z = Z.replace("<anonymous>", e.displayName)), Z;
                }
              while (1 <= r && 0 <= u);
            break;
          }
      }
    } finally {
      Ja = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Ut(a) : "";
  }
  function Dn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ut(e.type);
      case 16:
        return Ut("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ut("Suspense Fallback") : Ut("Suspense");
      case 19:
        return Ut("SuspenseList");
      case 0:
      case 15:
        return ga(e.type, !1);
      case 11:
        return ga(e.type.render, !1);
      case 1:
        return ga(e.type, !0);
      case 31:
        return Ut("Activity");
      default:
        return "";
    }
  }
  function nt(e) {
    try {
      var t = "", a = null;
      do
        t += Dn(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (r) {
      return `
Error generating stack: ` + r.message + `
` + r.stack;
    }
  }
  var Tn = Object.prototype.hasOwnProperty, un = n.unstable_scheduleCallback, Pa = n.unstable_cancelCallback, ge = n.unstable_shouldYield, Fi = n.unstable_requestPaint, zt = n.unstable_now, Wi = n.unstable_getCurrentPriorityLevel, Mr = n.unstable_ImmediatePriority, Or = n.unstable_UserBlockingPriority, ot = n.unstable_NormalPriority, wt = n.unstable_LowPriority, Dt = n.unstable_IdlePriority, Ia = n.log, Jt = n.unstable_setDisableYieldValue, $t = null, Pt = null;
  function ya(e) {
    if (typeof Ia == "function" && Jt(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode($t, e);
      } catch {
      }
  }
  var It = Math.clz32 ? Math.clz32 : Bv, _v = Math.log, Nv = Math.LN2;
  function Bv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (_v(e) / Nv | 0) | 0;
  }
  var eo = 256, to = 262144, no = 4194304;
  function Fa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ao(e, t, a) {
    var r = e.pendingLanes;
    if (r === 0) return 0;
    var u = 0, c = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var S = r & 134217727;
    return S !== 0 ? (r = S & ~c, r !== 0 ? u = Fa(r) : (m &= S, m !== 0 ? u = Fa(m) : a || (a = S & ~e, a !== 0 && (u = Fa(a))))) : (S = r & ~c, S !== 0 ? u = Fa(S) : m !== 0 ? u = Fa(m) : a || (a = r & ~e, a !== 0 && (u = Fa(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, a = t & -t, c >= a || c === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function zr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function $v(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Vd() {
    var e = no;
    return no <<= 1, (no & 62914560) === 0 && (no = 4194304), e;
  }
  function us(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function wr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function jv(e, t, a, r, u, c) {
    var m = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var S = e.entanglements, A = e.expirationTimes, L = e.hiddenUpdates;
    for (a = m & ~a; 0 < a; ) {
      var Z = 31 - It(a), F = 1 << Z;
      S[Z] = 0, A[Z] = -1;
      var q = L[Z];
      if (q !== null)
        for (L[Z] = null, Z = 0; Z < q.length; Z++) {
          var X = q[Z];
          X !== null && (X.lane &= -536870913);
        }
      a &= ~F;
    }
    r !== 0 && Gd(e, r, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(m & ~t));
  }
  function Gd(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var r = 31 - It(t);
    e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | a & 261930;
  }
  function Xd(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var r = 31 - It(a), u = 1 << r;
      u & t | e[r] & t && (e[r] |= t), a &= ~u;
    }
  }
  function Qd(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : ss(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function ss(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function cs(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Kd() {
    var e = K.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _g(e.type));
  }
  function Zd(e, t) {
    var a = K.p;
    try {
      return K.p = e, t();
    } finally {
      K.p = a;
    }
  }
  var va = Math.random().toString(36).slice(2), Et = "__reactFiber$" + va, Lt = "__reactProps$" + va, Tl = "__reactContainer$" + va, fs = "__reactEvents$" + va, kv = "__reactListeners$" + va, Uv = "__reactHandles$" + va, Jd = "__reactResources$" + va, Dr = "__reactMarker$" + va;
  function ds(e) {
    delete e[Et], delete e[Lt], delete e[fs], delete e[kv], delete e[Uv];
  }
  function Rl(e) {
    var t = e[Et];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Tl] || a[Et]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = gg(e); e !== null; ) {
            if (a = e[Et]) return a;
            e = gg(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Al(e) {
    if (e = e[Et] || e[Tl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function _r(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ml(e) {
    var t = e[Jd];
    return t || (t = e[Jd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function bt(e) {
    e[Dr] = !0;
  }
  var Pd = /* @__PURE__ */ new Set(), Id = {};
  function Wa(e, t) {
    Ol(e, t), Ol(e + "Capture", t);
  }
  function Ol(e, t) {
    for (Id[e] = t, e = 0; e < t.length; e++)
      Pd.add(t[e]);
  }
  var Lv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Fd = {}, Wd = {};
  function Hv(e) {
    return Tn.call(Wd, e) ? !0 : Tn.call(Fd, e) ? !1 : Lv.test(e) ? Wd[e] = !0 : (Fd[e] = !0, !1);
  }
  function lo(e, t, a) {
    if (Hv(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var r = t.toLowerCase().slice(0, 5);
            if (r !== "data-" && r !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function ro(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function Qn(e, t, a, r) {
    if (r === null) e.removeAttribute(a);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + r);
    }
  }
  function sn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ep(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Yv(e, t, a) {
    var r = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var u = r.get, c = r.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          a = "" + m, c.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: r.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(m) {
          a = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ps(e) {
    if (!e._valueTracker) {
      var t = ep(e) ? "checked" : "value";
      e._valueTracker = Yv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function tp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), r = "";
    return e && (r = ep(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== a ? (t.setValue(e), !0) : !1;
  }
  function io(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var qv = /[\n"\\]/g;
  function cn(e) {
    return e.replace(
      qv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function hs(e, t, a, r, u, c, m, S) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + sn(t)) : e.value !== "" + sn(t) && (e.value = "" + sn(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? ms(e, m, sn(t)) : a != null ? ms(e, m, sn(a)) : r != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), S != null && typeof S != "function" && typeof S != "symbol" && typeof S != "boolean" ? e.name = "" + sn(S) : e.removeAttribute("name");
  }
  function np(e, t, a, r, u, c, m, S) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        ps(e);
        return;
      }
      a = a != null ? "" + sn(a) : "", t = t != null ? "" + sn(t) : a, S || t === e.value || (e.value = t), e.defaultValue = t;
    }
    r = r ?? u, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = S ? e.checked : !!r, e.defaultChecked = !!r, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), ps(e);
  }
  function ms(e, t, a) {
    t === "number" && io(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function zl(e, t, a, r) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < e.length; a++)
        u = t.hasOwnProperty("$" + e[a].value), e[a].selected !== u && (e[a].selected = u), u && r && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + sn(a), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === a) {
          e[u].selected = !0, r && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ap(e, t, a) {
    if (t != null && (t = "" + sn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + sn(a) : "";
  }
  function lp(e, t, a, r) {
    if (t == null) {
      if (r != null) {
        if (a != null) throw Error(o(92));
        if (te(r)) {
          if (1 < r.length) throw Error(o(93));
          r = r[0];
        }
        a = r;
      }
      a == null && (a = ""), t = a;
    }
    a = sn(t), e.defaultValue = a, r = e.textContent, r === a && r !== "" && r !== null && (e.value = r), ps(e);
  }
  function wl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Vv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function rp(e, t, a) {
    var r = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Vv.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function ip(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, a != null) {
      for (var r in a)
        !a.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
      for (var u in t)
        r = t[u], t.hasOwnProperty(u) && a[u] !== r && rp(e, u, r);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && rp(e, c, t[c]);
  }
  function gs(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Gv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Xv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function oo(e) {
    return Xv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Kn() {
  }
  var ys = null;
  function vs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Dl = null, _l = null;
  function op(e) {
    var t = Al(e);
    if (t && (e = t.stateNode)) {
      var a = e[Lt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (hs(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + cn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var r = a[t];
              if (r !== e && r.form === e.form) {
                var u = r[Lt] || null;
                if (!u) throw Error(o(90));
                hs(
                  r,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              r = a[t], r.form === e.form && tp(r);
          }
          break e;
        case "textarea":
          ap(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && zl(e, !!a.multiple, t, !1);
      }
    }
  }
  var bs = !1;
  function up(e, t, a) {
    if (bs) return e(t, a);
    bs = !0;
    try {
      var r = e(t);
      return r;
    } finally {
      if (bs = !1, (Dl !== null || _l !== null) && (Jo(), Dl && (t = Dl, e = _l, _l = Dl = null, op(t), e)))
        for (t = 0; t < e.length; t++) op(e[t]);
    }
  }
  function Nr(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var r = a[Lt] || null;
    if (r === null) return null;
    a = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, t, typeof a)
      );
    return a;
  }
  var Zn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ss = !1;
  if (Zn)
    try {
      var Br = {};
      Object.defineProperty(Br, "passive", {
        get: function() {
          Ss = !0;
        }
      }), window.addEventListener("test", Br, Br), window.removeEventListener("test", Br, Br);
    } catch {
      Ss = !1;
    }
  var ba = null, xs = null, uo = null;
  function sp() {
    if (uo) return uo;
    var e, t = xs, a = t.length, r, u = "value" in ba ? ba.value : ba.textContent, c = u.length;
    for (e = 0; e < a && t[e] === u[e]; e++) ;
    var m = a - e;
    for (r = 1; r <= m && t[a - r] === u[c - r]; r++) ;
    return uo = u.slice(e, 1 < r ? 1 - r : void 0);
  }
  function so(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function co() {
    return !0;
  }
  function cp() {
    return !1;
  }
  function Ht(e) {
    function t(a, r, u, c, m) {
      this._reactName = a, this._targetInst = u, this.type = r, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var S in e)
        e.hasOwnProperty(S) && (a = e[S], this[S] = a ? a(c) : c[S]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? co : cp, this.isPropagationStopped = cp, this;
    }
    return b(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = co);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = co);
      },
      persist: function() {
      },
      isPersistent: co
    }), t;
  }
  var el = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, fo = Ht(el), $r = b({}, el, { view: 0, detail: 0 }), Qv = Ht($r), Cs, Es, jr, po = b({}, $r, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Rs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== jr && (jr && e.type === "mousemove" ? (Cs = e.screenX - jr.screenX, Es = e.screenY - jr.screenY) : Es = Cs = 0, jr = e), Cs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Es;
    }
  }), fp = Ht(po), Kv = b({}, po, { dataTransfer: 0 }), Zv = Ht(Kv), Jv = b({}, $r, { relatedTarget: 0 }), Ts = Ht(Jv), Pv = b({}, el, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Iv = Ht(Pv), Fv = b({}, el, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Wv = Ht(Fv), eb = b({}, el, { data: 0 }), dp = Ht(eb), tb = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, nb = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, ab = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function lb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = ab[e]) ? !!t[e] : !1;
  }
  function Rs() {
    return lb;
  }
  var rb = b({}, $r, {
    key: function(e) {
      if (e.key) {
        var t = tb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = so(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nb[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rs,
    charCode: function(e) {
      return e.type === "keypress" ? so(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? so(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), ib = Ht(rb), ob = b({}, po, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), pp = Ht(ob), ub = b({}, $r, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rs
  }), sb = Ht(ub), cb = b({}, el, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), fb = Ht(cb), db = b({}, po, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), pb = Ht(db), hb = b({}, el, {
    newState: 0,
    oldState: 0
  }), mb = Ht(hb), gb = [9, 13, 27, 32], As = Zn && "CompositionEvent" in window, kr = null;
  Zn && "documentMode" in document && (kr = document.documentMode);
  var yb = Zn && "TextEvent" in window && !kr, hp = Zn && (!As || kr && 8 < kr && 11 >= kr), mp = " ", gp = !1;
  function yp(e, t) {
    switch (e) {
      case "keyup":
        return gb.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function vp(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Nl = !1;
  function vb(e, t) {
    switch (e) {
      case "compositionend":
        return vp(t);
      case "keypress":
        return t.which !== 32 ? null : (gp = !0, mp);
      case "textInput":
        return e = t.data, e === mp && gp ? null : e;
      default:
        return null;
    }
  }
  function bb(e, t) {
    if (Nl)
      return e === "compositionend" || !As && yp(e, t) ? (e = sp(), uo = xs = ba = null, Nl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return hp && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Sb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function bp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Sb[e.type] : t === "textarea";
  }
  function Sp(e, t, a, r) {
    Dl ? _l ? _l.push(r) : _l = [r] : Dl = r, t = nu(t, "onChange"), 0 < t.length && (a = new fo(
      "onChange",
      "change",
      null,
      a,
      r
    ), e.push({ event: a, listeners: t }));
  }
  var Ur = null, Lr = null;
  function xb(e) {
    ng(e, 0);
  }
  function ho(e) {
    var t = _r(e);
    if (tp(t)) return e;
  }
  function xp(e, t) {
    if (e === "change") return t;
  }
  var Cp = !1;
  if (Zn) {
    var Ms;
    if (Zn) {
      var Os = "oninput" in document;
      if (!Os) {
        var Ep = document.createElement("div");
        Ep.setAttribute("oninput", "return;"), Os = typeof Ep.oninput == "function";
      }
      Ms = Os;
    } else Ms = !1;
    Cp = Ms && (!document.documentMode || 9 < document.documentMode);
  }
  function Tp() {
    Ur && (Ur.detachEvent("onpropertychange", Rp), Lr = Ur = null);
  }
  function Rp(e) {
    if (e.propertyName === "value" && ho(Lr)) {
      var t = [];
      Sp(
        t,
        Lr,
        e,
        vs(e)
      ), up(xb, t);
    }
  }
  function Cb(e, t, a) {
    e === "focusin" ? (Tp(), Ur = t, Lr = a, Ur.attachEvent("onpropertychange", Rp)) : e === "focusout" && Tp();
  }
  function Eb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ho(Lr);
  }
  function Tb(e, t) {
    if (e === "click") return ho(t);
  }
  function Rb(e, t) {
    if (e === "input" || e === "change")
      return ho(t);
  }
  function Ab(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ft = typeof Object.is == "function" ? Object.is : Ab;
  function Hr(e, t) {
    if (Ft(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), r = Object.keys(t);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var u = a[r];
      if (!Tn.call(t, u) || !Ft(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Ap(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Mp(e, t) {
    var a = Ap(e);
    e = 0;
    for (var r; a; ) {
      if (a.nodeType === 3) {
        if (r = e + a.textContent.length, e <= t && r >= t)
          return { node: a, offset: t - e };
        e = r;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Ap(a);
    }
  }
  function Op(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Op(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function zp(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = io(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = io(e.document);
    }
    return t;
  }
  function zs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Mb = Zn && "documentMode" in document && 11 >= document.documentMode, Bl = null, ws = null, Yr = null, Ds = !1;
  function wp(e, t, a) {
    var r = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ds || Bl == null || Bl !== io(r) || (r = Bl, "selectionStart" in r && zs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), Yr && Hr(Yr, r) || (Yr = r, r = nu(ws, "onSelect"), 0 < r.length && (t = new fo(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: r }), t.target = Bl)));
  }
  function tl(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var $l = {
    animationend: tl("Animation", "AnimationEnd"),
    animationiteration: tl("Animation", "AnimationIteration"),
    animationstart: tl("Animation", "AnimationStart"),
    transitionrun: tl("Transition", "TransitionRun"),
    transitionstart: tl("Transition", "TransitionStart"),
    transitioncancel: tl("Transition", "TransitionCancel"),
    transitionend: tl("Transition", "TransitionEnd")
  }, _s = {}, Dp = {};
  Zn && (Dp = document.createElement("div").style, "AnimationEvent" in window || (delete $l.animationend.animation, delete $l.animationiteration.animation, delete $l.animationstart.animation), "TransitionEvent" in window || delete $l.transitionend.transition);
  function nl(e) {
    if (_s[e]) return _s[e];
    if (!$l[e]) return e;
    var t = $l[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Dp)
        return _s[e] = t[a];
    return e;
  }
  var _p = nl("animationend"), Np = nl("animationiteration"), Bp = nl("animationstart"), Ob = nl("transitionrun"), zb = nl("transitionstart"), wb = nl("transitioncancel"), $p = nl("transitionend"), jp = /* @__PURE__ */ new Map(), Ns = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ns.push("scrollEnd");
  function Rn(e, t) {
    jp.set(e, t), Wa(t, [e]);
  }
  var mo = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, fn = [], jl = 0, Bs = 0;
  function go() {
    for (var e = jl, t = Bs = jl = 0; t < e; ) {
      var a = fn[t];
      fn[t++] = null;
      var r = fn[t];
      fn[t++] = null;
      var u = fn[t];
      fn[t++] = null;
      var c = fn[t];
      if (fn[t++] = null, r !== null && u !== null) {
        var m = r.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), r.pending = u;
      }
      c !== 0 && kp(a, u, c);
    }
  }
  function yo(e, t, a, r) {
    fn[jl++] = e, fn[jl++] = t, fn[jl++] = a, fn[jl++] = r, Bs |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
  }
  function $s(e, t, a, r) {
    return yo(e, t, a, r), vo(e);
  }
  function al(e, t) {
    return yo(e, null, null, t), vo(e);
  }
  function kp(e, t, a) {
    e.lanes |= a;
    var r = e.alternate;
    r !== null && (r.lanes |= a);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= a, r = c.alternate, r !== null && (r.childLanes |= a), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - It(a), e = c.hiddenUpdates, r = e[u], r === null ? e[u] = [t] : r.push(t), t.lane = a | 536870912), c) : null;
  }
  function vo(e) {
    if (50 < si)
      throw si = 0, Gc = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var kl = {};
  function Db(e, t, a, r) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Wt(e, t, a, r) {
    return new Db(e, t, a, r);
  }
  function js(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Jn(e, t) {
    var a = e.alternate;
    return a === null ? (a = Wt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Up(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function bo(e, t, a, r, u, c) {
    var m = 0;
    if (r = e, typeof e == "function") js(e) && (m = 1);
    else if (typeof e == "string")
      m = j1(
        e,
        a,
        ie.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case ee:
          return e = Wt(31, a, t, u), e.elementType = ee, e.lanes = c, e;
        case C:
          return ll(a.children, u, c, t);
        case M:
          m = 8, u |= 24;
          break;
        case _:
          return e = Wt(12, a, t, u | 2), e.elementType = _, e.lanes = c, e;
        case w:
          return e = Wt(13, a, t, u), e.elementType = w, e.lanes = c, e;
        case G:
          return e = Wt(19, a, t, u), e.elementType = G, e.lanes = c, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case N:
                m = 10;
                break e;
              case V:
                m = 9;
                break e;
              case B:
                m = 11;
                break e;
              case Y:
                m = 14;
                break e;
              case W:
                m = 16, r = null;
                break e;
            }
          m = 29, a = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), r = null;
      }
    return t = Wt(m, a, t, u), t.elementType = e, t.type = r, t.lanes = c, t;
  }
  function ll(e, t, a, r) {
    return e = Wt(7, e, r, t), e.lanes = a, e;
  }
  function ks(e, t, a) {
    return e = Wt(6, e, null, t), e.lanes = a, e;
  }
  function Lp(e) {
    var t = Wt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Us(e, t, a) {
    return t = Wt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Hp = /* @__PURE__ */ new WeakMap();
  function dn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Hp.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: nt(t)
      }, Hp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: nt(t)
    };
  }
  var Ul = [], Ll = 0, So = null, qr = 0, pn = [], hn = 0, Sa = null, _n = 1, Nn = "";
  function Pn(e, t) {
    Ul[Ll++] = qr, Ul[Ll++] = So, So = e, qr = t;
  }
  function Yp(e, t, a) {
    pn[hn++] = _n, pn[hn++] = Nn, pn[hn++] = Sa, Sa = e;
    var r = _n;
    e = Nn;
    var u = 32 - It(r) - 1;
    r &= ~(1 << u), a += 1;
    var c = 32 - It(t) + u;
    if (30 < c) {
      var m = u - u % 5;
      c = (r & (1 << m) - 1).toString(32), r >>= m, u -= m, _n = 1 << 32 - It(t) + u | a << u | r, Nn = c + e;
    } else
      _n = 1 << c | a << u | r, Nn = e;
  }
  function Ls(e) {
    e.return !== null && (Pn(e, 1), Yp(e, 1, 0));
  }
  function Hs(e) {
    for (; e === So; )
      So = Ul[--Ll], Ul[Ll] = null, qr = Ul[--Ll], Ul[Ll] = null;
    for (; e === Sa; )
      Sa = pn[--hn], pn[hn] = null, Nn = pn[--hn], pn[hn] = null, _n = pn[--hn], pn[hn] = null;
  }
  function qp(e, t) {
    pn[hn++] = _n, pn[hn++] = Nn, pn[hn++] = Sa, _n = t.id, Nn = t.overflow, Sa = e;
  }
  var Tt = null, Xe = null, Oe = !1, xa = null, mn = !1, Ys = Error(o(519));
  function Ca(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Vr(dn(t, e)), Ys;
  }
  function Vp(e) {
    var t = e.stateNode, a = e.type, r = e.memoizedProps;
    switch (t[Et] = e, t[Lt] = r, a) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < fi.length; a++)
          Te(fi[a], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), np(
          t,
          r.value,
          r.defaultValue,
          r.checked,
          r.defaultChecked,
          r.type,
          r.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), lp(t, r.value, r.defaultValue, r.children);
    }
    a = r.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || r.suppressHydrationWarning === !0 || ig(t.textContent, a) ? (r.popover != null && (Te("beforetoggle", t), Te("toggle", t)), r.onScroll != null && Te("scroll", t), r.onScrollEnd != null && Te("scrollend", t), r.onClick != null && (t.onclick = Kn), t = !0) : t = !1, t || Ca(e, !0);
  }
  function Gp(e) {
    for (Tt = e.return; Tt; )
      switch (Tt.tag) {
        case 5:
        case 31:
        case 13:
          mn = !1;
          return;
        case 27:
        case 3:
          mn = !0;
          return;
        default:
          Tt = Tt.return;
      }
  }
  function Hl(e) {
    if (e !== Tt) return !1;
    if (!Oe) return Gp(e), Oe = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || rf(e.type, e.memoizedProps)), a = !a), a && Xe && Ca(e), Gp(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Xe = mg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Xe = mg(e);
    } else
      t === 27 ? (t = Xe, ja(e.type) ? (e = ff, ff = null, Xe = e) : Xe = t) : Xe = Tt ? yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function rl() {
    Xe = Tt = null, Oe = !1;
  }
  function qs() {
    var e = xa;
    return e !== null && (Gt === null ? Gt = e : Gt.push.apply(
      Gt,
      e
    ), xa = null), e;
  }
  function Vr(e) {
    xa === null ? xa = [e] : xa.push(e);
  }
  var Vs = O(null), il = null, In = null;
  function Ea(e, t, a) {
    re(Vs, t._currentValue), t._currentValue = a;
  }
  function Fn(e) {
    e._currentValue = Vs.current, Q(Vs);
  }
  function Gs(e, t, a) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Xs(e, t, a, r) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var m = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var S = c;
          c = u;
          for (var A = 0; A < t.length; A++)
            if (S.context === t[A]) {
              c.lanes |= a, S = c.alternate, S !== null && (S.lanes |= a), Gs(
                c.return,
                a,
                e
              ), r || (m = null);
              break e;
            }
          c = S.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(o(341));
        m.lanes |= a, c = m.alternate, c !== null && (c.lanes |= a), Gs(m, a, e), m = null;
      } else m = u.child;
      if (m !== null) m.return = u;
      else
        for (m = u; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (u = m.sibling, u !== null) {
            u.return = m.return, m = u;
            break;
          }
          m = m.return;
        }
      u = m;
    }
  }
  function Yl(e, t, a, r) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(o(387));
        if (m = m.memoizedProps, m !== null) {
          var S = u.type;
          Ft(u.pendingProps.value, m.value) || (e !== null ? e.push(S) : e = [S]);
        }
      } else if (u === Ce.current) {
        if (m = u.alternate, m === null) throw Error(o(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(gi) : e = [gi]);
      }
      u = u.return;
    }
    e !== null && Xs(
      t,
      e,
      a,
      r
    ), t.flags |= 262144;
  }
  function xo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ft(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ol(e) {
    il = e, In = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Rt(e) {
    return Xp(il, e);
  }
  function Co(e, t) {
    return il === null && ol(e), Xp(e, t);
  }
  function Xp(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, In === null) {
      if (e === null) throw Error(o(308));
      In = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else In = In.next = t;
    return a;
  }
  var _b = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, r) {
        e.push(r);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, Nb = n.unstable_scheduleCallback, Bb = n.unstable_NormalPriority, ut = {
    $$typeof: N,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qs() {
    return {
      controller: new _b(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Gr(e) {
    e.refCount--, e.refCount === 0 && Nb(Bb, function() {
      e.controller.abort();
    });
  }
  var Xr = null, Ks = 0, ql = 0, Vl = null;
  function $b(e, t) {
    if (Xr === null) {
      var a = Xr = [];
      Ks = 0, ql = Pc(), Vl = {
        status: "pending",
        value: void 0,
        then: function(r) {
          a.push(r);
        }
      };
    }
    return Ks++, t.then(Qp, Qp), t;
  }
  function Qp() {
    if (--Ks === 0 && Xr !== null) {
      Vl !== null && (Vl.status = "fulfilled");
      var e = Xr;
      Xr = null, ql = 0, Vl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function jb(e, t) {
    var a = [], r = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return e.then(
      function() {
        r.status = "fulfilled", r.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (r.status = "rejected", r.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), r;
  }
  var Kp = z.S;
  z.S = function(e, t) {
    wm = zt(), typeof t == "object" && t !== null && typeof t.then == "function" && $b(e, t), Kp !== null && Kp(e, t);
  };
  var ul = O(null);
  function Zs() {
    var e = ul.current;
    return e !== null ? e : qe.pooledCache;
  }
  function Eo(e, t) {
    t === null ? re(ul, ul.current) : re(ul, t.pool);
  }
  function Zp() {
    var e = Zs();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var Gl = Error(o(460)), Js = Error(o(474)), To = Error(o(542)), Ro = { then: function() {
  } };
  function Jp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Pp(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Kn, Kn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Fp(e), e;
      default:
        if (typeof t.status == "string") t.then(Kn, Kn);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(r) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = r;
              }
            },
            function(r) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = r;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Fp(e), e;
        }
        throw cl = t, Gl;
    }
  }
  function sl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (cl = a, Gl) : a;
    }
  }
  var cl = null;
  function Ip() {
    if (cl === null) throw Error(o(459));
    var e = cl;
    return cl = null, e;
  }
  function Fp(e) {
    if (e === Gl || e === To)
      throw Error(o(483));
  }
  var Xl = null, Qr = 0;
  function Ao(e) {
    var t = Qr;
    return Qr += 1, Xl === null && (Xl = []), Pp(Xl, e, t);
  }
  function Kr(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Mo(e, t) {
    throw t.$$typeof === E ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Wp(e) {
    function t(k, D) {
      if (e) {
        var U = k.deletions;
        U === null ? (k.deletions = [D], k.flags |= 16) : U.push(D);
      }
    }
    function a(k, D) {
      if (!e) return null;
      for (; D !== null; )
        t(k, D), D = D.sibling;
      return null;
    }
    function r(k) {
      for (var D = /* @__PURE__ */ new Map(); k !== null; )
        k.key !== null ? D.set(k.key, k) : D.set(k.index, k), k = k.sibling;
      return D;
    }
    function u(k, D) {
      return k = Jn(k, D), k.index = 0, k.sibling = null, k;
    }
    function c(k, D, U) {
      return k.index = U, e ? (U = k.alternate, U !== null ? (U = U.index, U < D ? (k.flags |= 67108866, D) : U) : (k.flags |= 67108866, D)) : (k.flags |= 1048576, D);
    }
    function m(k) {
      return e && k.alternate === null && (k.flags |= 67108866), k;
    }
    function S(k, D, U, I) {
      return D === null || D.tag !== 6 ? (D = ks(U, k.mode, I), D.return = k, D) : (D = u(D, U), D.return = k, D);
    }
    function A(k, D, U, I) {
      var ce = U.type;
      return ce === C ? Z(
        k,
        D,
        U.props.children,
        I,
        U.key
      ) : D !== null && (D.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === W && sl(ce) === D.type) ? (D = u(D, U.props), Kr(D, U), D.return = k, D) : (D = bo(
        U.type,
        U.key,
        U.props,
        null,
        k.mode,
        I
      ), Kr(D, U), D.return = k, D);
    }
    function L(k, D, U, I) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== U.containerInfo || D.stateNode.implementation !== U.implementation ? (D = Us(U, k.mode, I), D.return = k, D) : (D = u(D, U.children || []), D.return = k, D);
    }
    function Z(k, D, U, I, ce) {
      return D === null || D.tag !== 7 ? (D = ll(
        U,
        k.mode,
        I,
        ce
      ), D.return = k, D) : (D = u(D, U), D.return = k, D);
    }
    function F(k, D, U) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = ks(
          "" + D,
          k.mode,
          U
        ), D.return = k, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case R:
            return U = bo(
              D.type,
              D.key,
              D.props,
              null,
              k.mode,
              U
            ), Kr(U, D), U.return = k, U;
          case T:
            return D = Us(
              D,
              k.mode,
              U
            ), D.return = k, D;
          case W:
            return D = sl(D), F(k, D, U);
        }
        if (te(D) || H(D))
          return D = ll(
            D,
            k.mode,
            U,
            null
          ), D.return = k, D;
        if (typeof D.then == "function")
          return F(k, Ao(D), U);
        if (D.$$typeof === N)
          return F(
            k,
            Co(k, D),
            U
          );
        Mo(k, D);
      }
      return null;
    }
    function q(k, D, U, I) {
      var ce = D !== null ? D.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return ce !== null ? null : S(k, D, "" + U, I);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case R:
            return U.key === ce ? A(k, D, U, I) : null;
          case T:
            return U.key === ce ? L(k, D, U, I) : null;
          case W:
            return U = sl(U), q(k, D, U, I);
        }
        if (te(U) || H(U))
          return ce !== null ? null : Z(k, D, U, I, null);
        if (typeof U.then == "function")
          return q(
            k,
            D,
            Ao(U),
            I
          );
        if (U.$$typeof === N)
          return q(
            k,
            D,
            Co(k, U),
            I
          );
        Mo(k, U);
      }
      return null;
    }
    function X(k, D, U, I, ce) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return k = k.get(U) || null, S(D, k, "" + I, ce);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case R:
            return k = k.get(
              I.key === null ? U : I.key
            ) || null, A(D, k, I, ce);
          case T:
            return k = k.get(
              I.key === null ? U : I.key
            ) || null, L(D, k, I, ce);
          case W:
            return I = sl(I), X(
              k,
              D,
              U,
              I,
              ce
            );
        }
        if (te(I) || H(I))
          return k = k.get(U) || null, Z(D, k, I, ce, null);
        if (typeof I.then == "function")
          return X(
            k,
            D,
            U,
            Ao(I),
            ce
          );
        if (I.$$typeof === N)
          return X(
            k,
            D,
            U,
            Co(D, I),
            ce
          );
        Mo(D, I);
      }
      return null;
    }
    function ue(k, D, U, I) {
      for (var ce = null, ze = null, se = D, Se = D = 0, Me = null; se !== null && Se < U.length; Se++) {
        se.index > Se ? (Me = se, se = null) : Me = se.sibling;
        var we = q(
          k,
          se,
          U[Se],
          I
        );
        if (we === null) {
          se === null && (se = Me);
          break;
        }
        e && se && we.alternate === null && t(k, se), D = c(we, D, Se), ze === null ? ce = we : ze.sibling = we, ze = we, se = Me;
      }
      if (Se === U.length)
        return a(k, se), Oe && Pn(k, Se), ce;
      if (se === null) {
        for (; Se < U.length; Se++)
          se = F(k, U[Se], I), se !== null && (D = c(
            se,
            D,
            Se
          ), ze === null ? ce = se : ze.sibling = se, ze = se);
        return Oe && Pn(k, Se), ce;
      }
      for (se = r(se); Se < U.length; Se++)
        Me = X(
          se,
          k,
          Se,
          U[Se],
          I
        ), Me !== null && (e && Me.alternate !== null && se.delete(
          Me.key === null ? Se : Me.key
        ), D = c(
          Me,
          D,
          Se
        ), ze === null ? ce = Me : ze.sibling = Me, ze = Me);
      return e && se.forEach(function(Ya) {
        return t(k, Ya);
      }), Oe && Pn(k, Se), ce;
    }
    function pe(k, D, U, I) {
      if (U == null) throw Error(o(151));
      for (var ce = null, ze = null, se = D, Se = D = 0, Me = null, we = U.next(); se !== null && !we.done; Se++, we = U.next()) {
        se.index > Se ? (Me = se, se = null) : Me = se.sibling;
        var Ya = q(k, se, we.value, I);
        if (Ya === null) {
          se === null && (se = Me);
          break;
        }
        e && se && Ya.alternate === null && t(k, se), D = c(Ya, D, Se), ze === null ? ce = Ya : ze.sibling = Ya, ze = Ya, se = Me;
      }
      if (we.done)
        return a(k, se), Oe && Pn(k, Se), ce;
      if (se === null) {
        for (; !we.done; Se++, we = U.next())
          we = F(k, we.value, I), we !== null && (D = c(we, D, Se), ze === null ? ce = we : ze.sibling = we, ze = we);
        return Oe && Pn(k, Se), ce;
      }
      for (se = r(se); !we.done; Se++, we = U.next())
        we = X(se, k, Se, we.value, I), we !== null && (e && we.alternate !== null && se.delete(we.key === null ? Se : we.key), D = c(we, D, Se), ze === null ? ce = we : ze.sibling = we, ze = we);
      return e && se.forEach(function(K1) {
        return t(k, K1);
      }), Oe && Pn(k, Se), ce;
    }
    function Le(k, D, U, I) {
      if (typeof U == "object" && U !== null && U.type === C && U.key === null && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case R:
            e: {
              for (var ce = U.key; D !== null; ) {
                if (D.key === ce) {
                  if (ce = U.type, ce === C) {
                    if (D.tag === 7) {
                      a(
                        k,
                        D.sibling
                      ), I = u(
                        D,
                        U.props.children
                      ), I.return = k, k = I;
                      break e;
                    }
                  } else if (D.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === W && sl(ce) === D.type) {
                    a(
                      k,
                      D.sibling
                    ), I = u(D, U.props), Kr(I, U), I.return = k, k = I;
                    break e;
                  }
                  a(k, D);
                  break;
                } else t(k, D);
                D = D.sibling;
              }
              U.type === C ? (I = ll(
                U.props.children,
                k.mode,
                I,
                U.key
              ), I.return = k, k = I) : (I = bo(
                U.type,
                U.key,
                U.props,
                null,
                k.mode,
                I
              ), Kr(I, U), I.return = k, k = I);
            }
            return m(k);
          case T:
            e: {
              for (ce = U.key; D !== null; ) {
                if (D.key === ce)
                  if (D.tag === 4 && D.stateNode.containerInfo === U.containerInfo && D.stateNode.implementation === U.implementation) {
                    a(
                      k,
                      D.sibling
                    ), I = u(D, U.children || []), I.return = k, k = I;
                    break e;
                  } else {
                    a(k, D);
                    break;
                  }
                else t(k, D);
                D = D.sibling;
              }
              I = Us(U, k.mode, I), I.return = k, k = I;
            }
            return m(k);
          case W:
            return U = sl(U), Le(
              k,
              D,
              U,
              I
            );
        }
        if (te(U))
          return ue(
            k,
            D,
            U,
            I
          );
        if (H(U)) {
          if (ce = H(U), typeof ce != "function") throw Error(o(150));
          return U = ce.call(U), pe(
            k,
            D,
            U,
            I
          );
        }
        if (typeof U.then == "function")
          return Le(
            k,
            D,
            Ao(U),
            I
          );
        if (U.$$typeof === N)
          return Le(
            k,
            D,
            Co(k, U),
            I
          );
        Mo(k, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, D !== null && D.tag === 6 ? (a(k, D.sibling), I = u(D, U), I.return = k, k = I) : (a(k, D), I = ks(U, k.mode, I), I.return = k, k = I), m(k)) : a(k, D);
    }
    return function(k, D, U, I) {
      try {
        Qr = 0;
        var ce = Le(
          k,
          D,
          U,
          I
        );
        return Xl = null, ce;
      } catch (se) {
        if (se === Gl || se === To) throw se;
        var ze = Wt(29, se, null, k.mode);
        return ze.lanes = I, ze.return = k, ze;
      } finally {
      }
    };
  }
  var fl = Wp(!0), eh = Wp(!1), Ta = !1;
  function Ps(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Is(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ra(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Aa(e, t, a) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (De & 2) !== 0) {
      var u = r.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), r.pending = t, t = vo(e), kp(e, null, a), t;
    }
    return yo(e, r, t, a), vo(e);
  }
  function Zr(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Xd(e, a);
    }
  }
  function Fs(e, t) {
    var a = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, a === r)) {
      var u = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var m = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = m : c = c.next = m, a = a.next;
        } while (a !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      a = {
        baseState: r.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: r.shared,
        callbacks: r.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Ws = !1;
  function Jr() {
    if (Ws) {
      var e = Vl;
      if (e !== null) throw e;
    }
  }
  function Pr(e, t, a, r) {
    Ws = !1;
    var u = e.updateQueue;
    Ta = !1;
    var c = u.firstBaseUpdate, m = u.lastBaseUpdate, S = u.shared.pending;
    if (S !== null) {
      u.shared.pending = null;
      var A = S, L = A.next;
      A.next = null, m === null ? c = L : m.next = L, m = A;
      var Z = e.alternate;
      Z !== null && (Z = Z.updateQueue, S = Z.lastBaseUpdate, S !== m && (S === null ? Z.firstBaseUpdate = L : S.next = L, Z.lastBaseUpdate = A));
    }
    if (c !== null) {
      var F = u.baseState;
      m = 0, Z = L = A = null, S = c;
      do {
        var q = S.lane & -536870913, X = q !== S.lane;
        if (X ? (Ae & q) === q : (r & q) === q) {
          q !== 0 && q === ql && (Ws = !0), Z !== null && (Z = Z.next = {
            lane: 0,
            tag: S.tag,
            payload: S.payload,
            callback: null,
            next: null
          });
          e: {
            var ue = e, pe = S;
            q = t;
            var Le = a;
            switch (pe.tag) {
              case 1:
                if (ue = pe.payload, typeof ue == "function") {
                  F = ue.call(Le, F, q);
                  break e;
                }
                F = ue;
                break e;
              case 3:
                ue.flags = ue.flags & -65537 | 128;
              case 0:
                if (ue = pe.payload, q = typeof ue == "function" ? ue.call(Le, F, q) : ue, q == null) break e;
                F = b({}, F, q);
                break e;
              case 2:
                Ta = !0;
            }
          }
          q = S.callback, q !== null && (e.flags |= 64, X && (e.flags |= 8192), X = u.callbacks, X === null ? u.callbacks = [q] : X.push(q));
        } else
          X = {
            lane: q,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null
          }, Z === null ? (L = Z = X, A = F) : Z = Z.next = X, m |= q;
        if (S = S.next, S === null) {
          if (S = u.shared.pending, S === null)
            break;
          X = S, S = X.next, X.next = null, u.lastBaseUpdate = X, u.shared.pending = null;
        }
      } while (!0);
      Z === null && (A = F), u.baseState = A, u.firstBaseUpdate = L, u.lastBaseUpdate = Z, c === null && (u.shared.lanes = 0), Da |= m, e.lanes = m, e.memoizedState = F;
    }
  }
  function th(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function nh(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        th(a[e], t);
  }
  var Ql = O(null), Oo = O(0);
  function ah(e, t) {
    e = oa, re(Oo, e), re(Ql, t), oa = e | t.baseLanes;
  }
  function ec() {
    re(Oo, oa), re(Ql, Ql.current);
  }
  function tc() {
    oa = Oo.current, Q(Ql), Q(Oo);
  }
  var en = O(null), gn = null;
  function Ma(e) {
    var t = e.alternate;
    re(at, at.current & 1), re(en, e), gn === null && (t === null || Ql.current !== null || t.memoizedState !== null) && (gn = e);
  }
  function nc(e) {
    re(at, at.current), re(en, e), gn === null && (gn = e);
  }
  function lh(e) {
    e.tag === 22 ? (re(at, at.current), re(en, e), gn === null && (gn = e)) : Oa();
  }
  function Oa() {
    re(at, at.current), re(en, en.current);
  }
  function tn(e) {
    Q(en), gn === e && (gn = null), Q(at);
  }
  var at = O(0);
  function zo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || sf(a) || cf(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Wn = 0, ve = null, ke = null, st = null, wo = !1, Kl = !1, dl = !1, Do = 0, Ir = 0, Zl = null, kb = 0;
  function Fe() {
    throw Error(o(321));
  }
  function ac(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Ft(e[a], t[a])) return !1;
    return !0;
  }
  function lc(e, t, a, r, u, c) {
    return Wn = c, ve = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? Yh : bc, dl = !1, c = a(r, u), dl = !1, Kl && (c = ih(
      t,
      a,
      r,
      u
    )), rh(e), c;
  }
  function rh(e) {
    z.H = ei;
    var t = ke !== null && ke.next !== null;
    if (Wn = 0, st = ke = ve = null, wo = !1, Ir = 0, Zl = null, t) throw Error(o(300));
    e === null || ct || (e = e.dependencies, e !== null && xo(e) && (ct = !0));
  }
  function ih(e, t, a, r) {
    ve = e;
    var u = 0;
    do {
      if (Kl && (Zl = null), Ir = 0, Kl = !1, 25 <= u) throw Error(o(301));
      if (u += 1, st = ke = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      z.H = qh, c = t(a, r);
    } while (Kl);
    return c;
  }
  function Ub() {
    var e = z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Fr(t) : t, e = e.useState()[0], (ke !== null ? ke.memoizedState : null) !== e && (ve.flags |= 1024), t;
  }
  function rc() {
    var e = Do !== 0;
    return Do = 0, e;
  }
  function ic(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function oc(e) {
    if (wo) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      wo = !1;
    }
    Wn = 0, st = ke = ve = null, Kl = !1, Ir = Do = 0, Zl = null;
  }
  function jt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return st === null ? ve.memoizedState = st = e : st = st.next = e, st;
  }
  function lt() {
    if (ke === null) {
      var e = ve.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ke.next;
    var t = st === null ? ve.memoizedState : st.next;
    if (t !== null)
      st = t, ke = e;
    else {
      if (e === null)
        throw ve.alternate === null ? Error(o(467)) : Error(o(310));
      ke = e, e = {
        memoizedState: ke.memoizedState,
        baseState: ke.baseState,
        baseQueue: ke.baseQueue,
        queue: ke.queue,
        next: null
      }, st === null ? ve.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function _o() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fr(e) {
    var t = Ir;
    return Ir += 1, Zl === null && (Zl = []), e = Pp(Zl, e, t), t = ve, (st === null ? t.memoizedState : st.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? Yh : bc), e;
  }
  function No(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Fr(e);
      if (e.$$typeof === N) return Rt(e);
    }
    throw Error(o(438, String(e)));
  }
  function uc(e) {
    var t = null, a = ve.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var r = ve.alternate;
      r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
        data: r.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = _o(), ve.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), r = 0; r < e; r++)
        a[r] = v;
    return t.index++, a;
  }
  function ea(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Bo(e) {
    var t = lt();
    return sc(t, ke, e);
  }
  function sc(e, t, a) {
    var r = e.queue;
    if (r === null) throw Error(o(311));
    r.lastRenderedReducer = a;
    var u = e.baseQueue, c = r.pending;
    if (c !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = c.next, c.next = m;
      }
      t.baseQueue = u = c, r.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var S = m = null, A = null, L = t, Z = !1;
      do {
        var F = L.lane & -536870913;
        if (F !== L.lane ? (Ae & F) === F : (Wn & F) === F) {
          var q = L.revertLane;
          if (q === 0)
            A !== null && (A = A.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), F === ql && (Z = !0);
          else if ((Wn & q) === q) {
            L = L.next, q === ql && (Z = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, A === null ? (S = A = F, m = c) : A = A.next = F, ve.lanes |= q, Da |= q;
          F = L.action, dl && a(c, F), c = L.hasEagerState ? L.eagerState : a(c, F);
        } else
          q = {
            lane: F,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, A === null ? (S = A = q, m = c) : A = A.next = q, ve.lanes |= F, Da |= F;
        L = L.next;
      } while (L !== null && L !== t);
      if (A === null ? m = c : A.next = S, !Ft(c, e.memoizedState) && (ct = !0, Z && (a = Vl, a !== null)))
        throw a;
      e.memoizedState = c, e.baseState = m, e.baseQueue = A, r.lastRenderedState = c;
    }
    return u === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
  }
  function cc(e) {
    var t = lt(), a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var r = a.dispatch, u = a.pending, c = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var m = u = u.next;
      do
        c = e(c, m.action), m = m.next;
      while (m !== u);
      Ft(c, t.memoizedState) || (ct = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), a.lastRenderedState = c;
    }
    return [c, r];
  }
  function oh(e, t, a) {
    var r = ve, u = lt(), c = Oe;
    if (c) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var m = !Ft(
      (ke || u).memoizedState,
      a
    );
    if (m && (u.memoizedState = a, ct = !0), u = u.queue, pc(ch.bind(null, r, u, e), [
      e
    ]), u.getSnapshot !== t || m || st !== null && st.memoizedState.tag & 1) {
      if (r.flags |= 2048, Jl(
        9,
        { destroy: void 0 },
        sh.bind(
          null,
          r,
          u,
          a,
          t
        ),
        null
      ), qe === null) throw Error(o(349));
      c || (Wn & 127) !== 0 || uh(r, t, a);
    }
    return a;
  }
  function uh(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ve.updateQueue, t === null ? (t = _o(), ve.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function sh(e, t, a, r) {
    t.value = a, t.getSnapshot = r, fh(t) && dh(e);
  }
  function ch(e, t, a) {
    return a(function() {
      fh(t) && dh(e);
    });
  }
  function fh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Ft(e, a);
    } catch {
      return !0;
    }
  }
  function dh(e) {
    var t = al(e, 2);
    t !== null && Xt(t, e, 2);
  }
  function fc(e) {
    var t = jt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), dl) {
        ya(!0);
        try {
          a();
        } finally {
          ya(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ea,
      lastRenderedState: e
    }, t;
  }
  function ph(e, t, a, r) {
    return e.baseState = a, sc(
      e,
      ke,
      typeof r == "function" ? r : ea
    );
  }
  function Lb(e, t, a, r, u) {
    if (ko(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          c.listeners.push(m);
        }
      };
      z.T !== null ? a(!0) : c.isTransition = !1, r(c), a = t.pending, a === null ? (c.next = t.pending = c, hh(t, c)) : (c.next = a.next, t.pending = a.next = c);
    }
  }
  function hh(e, t) {
    var a = t.action, r = t.payload, u = e.state;
    if (t.isTransition) {
      var c = z.T, m = {};
      z.T = m;
      try {
        var S = a(u, r), A = z.S;
        A !== null && A(m, S), mh(e, t, S);
      } catch (L) {
        dc(e, t, L);
      } finally {
        c !== null && m.types !== null && (c.types = m.types), z.T = c;
      }
    } else
      try {
        c = a(u, r), mh(e, t, c);
      } catch (L) {
        dc(e, t, L);
      }
  }
  function mh(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(r) {
        gh(e, t, r);
      },
      function(r) {
        return dc(e, t, r);
      }
    ) : gh(e, t, a);
  }
  function gh(e, t, a) {
    t.status = "fulfilled", t.value = a, yh(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, hh(e, a)));
  }
  function dc(e, t, a) {
    var r = e.pending;
    if (e.pending = null, r !== null) {
      r = r.next;
      do
        t.status = "rejected", t.reason = a, yh(t), t = t.next;
      while (t !== r);
    }
    e.action = null;
  }
  function yh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function vh(e, t) {
    return t;
  }
  function bh(e, t) {
    if (Oe) {
      var a = qe.formState;
      if (a !== null) {
        e: {
          var r = ve;
          if (Oe) {
            if (Xe) {
              t: {
                for (var u = Xe, c = mn; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = yn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Xe = yn(
                  u.nextSibling
                ), r = u.data === "F!";
                break e;
              }
            }
            Ca(r);
          }
          r = !1;
        }
        r && (t = a[0]);
      }
    }
    return a = jt(), a.memoizedState = a.baseState = t, r = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vh,
      lastRenderedState: t
    }, a.queue = r, a = Uh.bind(
      null,
      ve,
      r
    ), r.dispatch = a, r = fc(!1), c = vc.bind(
      null,
      ve,
      !1,
      r.queue
    ), r = jt(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, r.queue = u, a = Lb.bind(
      null,
      ve,
      u,
      c,
      a
    ), u.dispatch = a, r.memoizedState = e, [t, a, !1];
  }
  function Sh(e) {
    var t = lt();
    return xh(t, ke, e);
  }
  function xh(e, t, a) {
    if (t = sc(
      e,
      t,
      vh
    )[0], e = Bo(ea)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var r = Fr(t);
      } catch (m) {
        throw m === Gl ? To : m;
      }
    else r = t;
    t = lt();
    var u = t.queue, c = u.dispatch;
    return a !== t.memoizedState && (ve.flags |= 2048, Jl(
      9,
      { destroy: void 0 },
      Hb.bind(null, u, a),
      null
    )), [r, c, e];
  }
  function Hb(e, t) {
    e.action = t;
  }
  function Ch(e) {
    var t = lt(), a = ke;
    if (a !== null)
      return xh(t, a, e);
    lt(), t = t.memoizedState, a = lt();
    var r = a.queue.dispatch;
    return a.memoizedState = e, [t, r, !1];
  }
  function Jl(e, t, a, r) {
    return e = { tag: e, create: a, deps: r, inst: t, next: null }, t = ve.updateQueue, t === null && (t = _o(), ve.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (r = a.next, a.next = e, e.next = r, t.lastEffect = e), e;
  }
  function Eh() {
    return lt().memoizedState;
  }
  function $o(e, t, a, r) {
    var u = jt();
    ve.flags |= e, u.memoizedState = Jl(
      1 | t,
      { destroy: void 0 },
      a,
      r === void 0 ? null : r
    );
  }
  function jo(e, t, a, r) {
    var u = lt();
    r = r === void 0 ? null : r;
    var c = u.memoizedState.inst;
    ke !== null && r !== null && ac(r, ke.memoizedState.deps) ? u.memoizedState = Jl(t, c, a, r) : (ve.flags |= e, u.memoizedState = Jl(
      1 | t,
      c,
      a,
      r
    ));
  }
  function Th(e, t) {
    $o(8390656, 8, e, t);
  }
  function pc(e, t) {
    jo(2048, 8, e, t);
  }
  function Yb(e) {
    ve.flags |= 4;
    var t = ve.updateQueue;
    if (t === null)
      t = _o(), ve.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Rh(e) {
    var t = lt().memoizedState;
    return Yb({ ref: t, nextImpl: e }), function() {
      if ((De & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ah(e, t) {
    return jo(4, 2, e, t);
  }
  function Mh(e, t) {
    return jo(4, 4, e, t);
  }
  function Oh(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function zh(e, t, a) {
    a = a != null ? a.concat([e]) : null, jo(4, 4, Oh.bind(null, t, e), a);
  }
  function hc() {
  }
  function wh(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return t !== null && ac(t, r[1]) ? r[0] : (a.memoizedState = [e, t], e);
  }
  function Dh(e, t) {
    var a = lt();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    if (t !== null && ac(t, r[1]))
      return r[0];
    if (r = e(), dl) {
      ya(!0);
      try {
        e();
      } finally {
        ya(!1);
      }
    }
    return a.memoizedState = [r, t], r;
  }
  function mc(e, t, a) {
    return a === void 0 || (Wn & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = _m(), ve.lanes |= e, Da |= e, a);
  }
  function _h(e, t, a, r) {
    return Ft(a, t) ? a : Ql.current !== null ? (e = mc(e, a, r), Ft(e, t) || (ct = !0), e) : (Wn & 42) === 0 || (Wn & 1073741824) !== 0 && (Ae & 261930) === 0 ? (ct = !0, e.memoizedState = a) : (e = _m(), ve.lanes |= e, Da |= e, t);
  }
  function Nh(e, t, a, r, u) {
    var c = K.p;
    K.p = c !== 0 && 8 > c ? c : 8;
    var m = z.T, S = {};
    z.T = S, vc(e, !1, t, a);
    try {
      var A = u(), L = z.S;
      if (L !== null && L(S, A), A !== null && typeof A == "object" && typeof A.then == "function") {
        var Z = jb(
          A,
          r
        );
        Wr(
          e,
          t,
          Z,
          ln(e)
        );
      } else
        Wr(
          e,
          t,
          r,
          ln(e)
        );
    } catch (F) {
      Wr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: F },
        ln()
      );
    } finally {
      K.p = c, m !== null && S.types !== null && (m.types = S.types), z.T = m;
    }
  }
  function qb() {
  }
  function gc(e, t, a, r) {
    if (e.tag !== 5) throw Error(o(476));
    var u = Bh(e).queue;
    Nh(
      e,
      u,
      t,
      ne,
      a === null ? qb : function() {
        return $h(e), a(r);
      }
    );
  }
  function Bh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ne,
      baseState: ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ea,
        lastRenderedState: ne
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ea,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function $h(e) {
    var t = Bh(e);
    t.next === null && (t = e.alternate.memoizedState), Wr(
      e,
      t.next.queue,
      {},
      ln()
    );
  }
  function yc() {
    return Rt(gi);
  }
  function jh() {
    return lt().memoizedState;
  }
  function kh() {
    return lt().memoizedState;
  }
  function Vb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = ln();
          e = Ra(a);
          var r = Aa(t, e, a);
          r !== null && (Xt(r, t, a), Zr(r, t, a)), t = { cache: Qs() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Gb(e, t, a) {
    var r = ln();
    a = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ko(e) ? Lh(t, a) : (a = $s(e, t, a, r), a !== null && (Xt(a, e, r), Hh(a, t, r)));
  }
  function Uh(e, t, a) {
    var r = ln();
    Wr(e, t, a, r);
  }
  function Wr(e, t, a, r) {
    var u = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ko(e)) Lh(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var m = t.lastRenderedState, S = c(m, a);
          if (u.hasEagerState = !0, u.eagerState = S, Ft(S, m))
            return yo(e, t, u, 0), qe === null && go(), !1;
        } catch {
        } finally {
        }
      if (a = $s(e, t, u, r), a !== null)
        return Xt(a, e, r), Hh(a, t, r), !0;
    }
    return !1;
  }
  function vc(e, t, a, r) {
    if (r = {
      lane: 2,
      revertLane: Pc(),
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ko(e)) {
      if (t) throw Error(o(479));
    } else
      t = $s(
        e,
        a,
        r,
        2
      ), t !== null && Xt(t, e, 2);
  }
  function ko(e) {
    var t = e.alternate;
    return e === ve || t !== null && t === ve;
  }
  function Lh(e, t) {
    Kl = wo = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Hh(e, t, a) {
    if ((a & 4194048) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, Xd(e, a);
    }
  }
  var ei = {
    readContext: Rt,
    use: No,
    useCallback: Fe,
    useContext: Fe,
    useEffect: Fe,
    useImperativeHandle: Fe,
    useLayoutEffect: Fe,
    useInsertionEffect: Fe,
    useMemo: Fe,
    useReducer: Fe,
    useRef: Fe,
    useState: Fe,
    useDebugValue: Fe,
    useDeferredValue: Fe,
    useTransition: Fe,
    useSyncExternalStore: Fe,
    useId: Fe,
    useHostTransitionStatus: Fe,
    useFormState: Fe,
    useActionState: Fe,
    useOptimistic: Fe,
    useMemoCache: Fe,
    useCacheRefresh: Fe
  };
  ei.useEffectEvent = Fe;
  var Yh = {
    readContext: Rt,
    use: No,
    useCallback: function(e, t) {
      return jt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Rt,
    useEffect: Th,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, $o(
        4194308,
        4,
        Oh.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return $o(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      $o(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = jt();
      t = t === void 0 ? null : t;
      var r = e();
      if (dl) {
        ya(!0);
        try {
          e();
        } finally {
          ya(!1);
        }
      }
      return a.memoizedState = [r, t], r;
    },
    useReducer: function(e, t, a) {
      var r = jt();
      if (a !== void 0) {
        var u = a(t);
        if (dl) {
          ya(!0);
          try {
            a(t);
          } finally {
            ya(!1);
          }
        }
      } else u = t;
      return r.memoizedState = r.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, r.queue = e, e = e.dispatch = Gb.bind(
        null,
        ve,
        e
      ), [r.memoizedState, e];
    },
    useRef: function(e) {
      var t = jt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = fc(e);
      var t = e.queue, a = Uh.bind(null, ve, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: hc,
    useDeferredValue: function(e, t) {
      var a = jt();
      return mc(a, e, t);
    },
    useTransition: function() {
      var e = fc(!1);
      return e = Nh.bind(
        null,
        ve,
        e.queue,
        !0,
        !1
      ), jt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var r = ve, u = jt();
      if (Oe) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = t(), qe === null)
          throw Error(o(349));
        (Ae & 127) !== 0 || uh(r, t, a);
      }
      u.memoizedState = a;
      var c = { value: a, getSnapshot: t };
      return u.queue = c, Th(ch.bind(null, r, c, e), [
        e
      ]), r.flags |= 2048, Jl(
        9,
        { destroy: void 0 },
        sh.bind(
          null,
          r,
          c,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = jt(), t = qe.identifierPrefix;
      if (Oe) {
        var a = Nn, r = _n;
        a = (r & ~(1 << 32 - It(r) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Do++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = kb++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: yc,
    useFormState: bh,
    useActionState: bh,
    useOptimistic: function(e) {
      var t = jt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = vc.bind(
        null,
        ve,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: uc,
    useCacheRefresh: function() {
      return jt().memoizedState = Vb.bind(
        null,
        ve
      );
    },
    useEffectEvent: function(e) {
      var t = jt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((De & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, bc = {
    readContext: Rt,
    use: No,
    useCallback: wh,
    useContext: Rt,
    useEffect: pc,
    useImperativeHandle: zh,
    useInsertionEffect: Ah,
    useLayoutEffect: Mh,
    useMemo: Dh,
    useReducer: Bo,
    useRef: Eh,
    useState: function() {
      return Bo(ea);
    },
    useDebugValue: hc,
    useDeferredValue: function(e, t) {
      var a = lt();
      return _h(
        a,
        ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Bo(ea)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Fr(e),
        t
      ];
    },
    useSyncExternalStore: oh,
    useId: jh,
    useHostTransitionStatus: yc,
    useFormState: Sh,
    useActionState: Sh,
    useOptimistic: function(e, t) {
      var a = lt();
      return ph(a, ke, e, t);
    },
    useMemoCache: uc,
    useCacheRefresh: kh
  };
  bc.useEffectEvent = Rh;
  var qh = {
    readContext: Rt,
    use: No,
    useCallback: wh,
    useContext: Rt,
    useEffect: pc,
    useImperativeHandle: zh,
    useInsertionEffect: Ah,
    useLayoutEffect: Mh,
    useMemo: Dh,
    useReducer: cc,
    useRef: Eh,
    useState: function() {
      return cc(ea);
    },
    useDebugValue: hc,
    useDeferredValue: function(e, t) {
      var a = lt();
      return ke === null ? mc(a, e, t) : _h(
        a,
        ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = cc(ea)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : Fr(e),
        t
      ];
    },
    useSyncExternalStore: oh,
    useId: jh,
    useHostTransitionStatus: yc,
    useFormState: Ch,
    useActionState: Ch,
    useOptimistic: function(e, t) {
      var a = lt();
      return ke !== null ? ph(a, ke, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: uc,
    useCacheRefresh: kh
  };
  qh.useEffectEvent = Rh;
  function Sc(e, t, a, r) {
    t = e.memoizedState, a = a(r, t), a = a == null ? t : b({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var xc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var r = ln(), u = Ra(r);
      u.payload = t, a != null && (u.callback = a), t = Aa(e, u, r), t !== null && (Xt(t, e, r), Zr(t, e, r));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var r = ln(), u = Ra(r);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = Aa(e, u, r), t !== null && (Xt(t, e, r), Zr(t, e, r));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = ln(), r = Ra(a);
      r.tag = 2, t != null && (r.callback = t), t = Aa(e, r, a), t !== null && (Xt(t, e, a), Zr(t, e, a));
    }
  };
  function Vh(e, t, a, r, u, c, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, c, m) : t.prototype && t.prototype.isPureReactComponent ? !Hr(a, r) || !Hr(u, c) : !0;
  }
  function Gh(e, t, a, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, r), t.state !== e && xc.enqueueReplaceState(t, t.state, null);
  }
  function pl(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var r in t)
        r !== "ref" && (a[r] = t[r]);
    }
    if (e = e.defaultProps) {
      a === t && (a = b({}, a));
      for (var u in e)
        a[u] === void 0 && (a[u] = e[u]);
    }
    return a;
  }
  function Xh(e) {
    mo(e);
  }
  function Qh(e) {
    console.error(e);
  }
  function Kh(e) {
    mo(e);
  }
  function Uo(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Zh(e, t, a) {
    try {
      var r = e.onCaughtError;
      r(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Cc(e, t, a) {
    return a = Ra(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Uo(e, t);
    }, a;
  }
  function Jh(e) {
    return e = Ra(e), e.tag = 3, e;
  }
  function Ph(e, t, a, r) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = r.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Zh(t, a, r);
      };
    }
    var m = a.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      Zh(t, a, r), typeof u != "function" && (_a === null ? _a = /* @__PURE__ */ new Set([this]) : _a.add(this));
      var S = r.stack;
      this.componentDidCatch(r.value, {
        componentStack: S !== null ? S : ""
      });
    });
  }
  function Xb(e, t, a, r, u) {
    if (a.flags |= 32768, r !== null && typeof r == "object" && typeof r.then == "function") {
      if (t = a.alternate, t !== null && Yl(
        t,
        a,
        u,
        !0
      ), a = en.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return gn === null ? Po() : a.alternate === null && We === 0 && (We = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, r === Ro ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Kc(e, r, u)), !1;
          case 22:
            return a.flags |= 65536, r === Ro ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([r])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : a.add(r)), Kc(e, r, u)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return Kc(e, r, u), Po(), !1;
    }
    if (Oe)
      return t = en.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, r !== Ys && (e = Error(o(422), { cause: r }), Vr(dn(e, a)))) : (r !== Ys && (t = Error(o(423), {
        cause: r
      }), Vr(
        dn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, r = dn(r, a), u = Cc(
        e.stateNode,
        r,
        u
      ), Fs(e, u), We !== 4 && (We = 2)), !1;
    var c = Error(o(520), { cause: r });
    if (c = dn(c, a), ui === null ? ui = [c] : ui.push(c), We !== 4 && (We = 2), t === null) return !0;
    r = dn(r, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = u & -u, a.lanes |= e, e = Cc(a.stateNode, r, e), Fs(a, e), !1;
        case 1:
          if (t = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (_a === null || !_a.has(c))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = Jh(u), Ph(
              u,
              e,
              a,
              r
            ), Fs(a, u), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Ec = Error(o(461)), ct = !1;
  function At(e, t, a, r) {
    t.child = e === null ? eh(t, null, a, r) : fl(
      t,
      e.child,
      a,
      r
    );
  }
  function Ih(e, t, a, r, u) {
    a = a.render;
    var c = t.ref;
    if ("ref" in r) {
      var m = {};
      for (var S in r)
        S !== "ref" && (m[S] = r[S]);
    } else m = r;
    return ol(t), r = lc(
      e,
      t,
      a,
      m,
      c,
      u
    ), S = rc(), e !== null && !ct ? (ic(e, t, u), ta(e, t, u)) : (Oe && S && Ls(t), t.flags |= 1, At(e, t, r, u), t.child);
  }
  function Fh(e, t, a, r, u) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !js(c) && c.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = c, Wh(
        e,
        t,
        c,
        r,
        u
      )) : (e = bo(
        a.type,
        null,
        r,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Dc(e, u)) {
      var m = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Hr, a(m, r) && e.ref === t.ref)
        return ta(e, t, u);
    }
    return t.flags |= 1, e = Jn(c, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Wh(e, t, a, r, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Hr(c, r) && e.ref === t.ref)
        if (ct = !1, t.pendingProps = r = c, Dc(e, u))
          (e.flags & 131072) !== 0 && (ct = !0);
        else
          return t.lanes = e.lanes, ta(e, t, u);
    }
    return Tc(
      e,
      t,
      a,
      r,
      u
    );
  }
  function em(e, t, a, r) {
    var u = r.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), r.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, e !== null) {
          for (r = t.child = e.child, u = 0; r !== null; )
            u = u | r.lanes | r.childLanes, r = r.sibling;
          r = u & ~c;
        } else r = 0, t.child = null;
        return tm(
          e,
          t,
          c,
          a,
          r
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Eo(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? ah(t, c) : ec(), lh(t);
      else
        return r = t.lanes = 536870912, tm(
          e,
          t,
          c !== null ? c.baseLanes | a : a,
          a,
          r
        );
    } else
      c !== null ? (Eo(t, c.cachePool), ah(t, c), Oa(), t.memoizedState = null) : (e !== null && Eo(t, null), ec(), Oa());
    return At(e, t, u, a), t.child;
  }
  function ti(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function tm(e, t, a, r, u) {
    var c = Zs();
    return c = c === null ? null : { parent: ut._currentValue, pool: c }, t.memoizedState = {
      baseLanes: a,
      cachePool: c
    }, e !== null && Eo(t, null), ec(), lh(t), e !== null && Yl(e, t, r, !0), t.childLanes = u, null;
  }
  function Lo(e, t) {
    return t = Yo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function nm(e, t, a) {
    return fl(t, e.child, null, a), e = Lo(t, t.pendingProps), e.flags |= 2, tn(t), t.memoizedState = null, e;
  }
  function Qb(e, t, a) {
    var r = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Oe) {
        if (r.mode === "hidden")
          return e = Lo(t, r), t.lanes = 536870912, ti(null, e);
        if (nc(t), (e = Xe) ? (e = hg(
          e,
          mn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Sa !== null ? { id: _n, overflow: Nn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Lp(e), a.return = t, t.child = a, Tt = t, Xe = null)) : e = null, e === null) throw Ca(t);
        return t.lanes = 536870912, null;
      }
      return Lo(t, r);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var m = c.dehydrated;
      if (nc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = nm(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (ct || Yl(e, t, a, !1), u = (a & e.childLanes) !== 0, ct || u) {
        if (r = qe, r !== null && (m = Qd(r, a), m !== 0 && m !== c.retryLane))
          throw c.retryLane = m, al(e, m), Xt(r, e, m), Ec;
        Po(), t = nm(
          e,
          t,
          a
        );
      } else
        e = c.treeContext, Xe = yn(m.nextSibling), Tt = t, Oe = !0, xa = null, mn = !1, e !== null && qp(t, e), t = Lo(t, r), t.flags |= 4096;
      return t;
    }
    return e = Jn(e.child, {
      mode: r.mode,
      children: r.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ho(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Tc(e, t, a, r, u) {
    return ol(t), a = lc(
      e,
      t,
      a,
      r,
      void 0,
      u
    ), r = rc(), e !== null && !ct ? (ic(e, t, u), ta(e, t, u)) : (Oe && r && Ls(t), t.flags |= 1, At(e, t, a, u), t.child);
  }
  function am(e, t, a, r, u, c) {
    return ol(t), t.updateQueue = null, a = ih(
      t,
      r,
      a,
      u
    ), rh(e), r = rc(), e !== null && !ct ? (ic(e, t, c), ta(e, t, c)) : (Oe && r && Ls(t), t.flags |= 1, At(e, t, a, c), t.child);
  }
  function lm(e, t, a, r, u) {
    if (ol(t), t.stateNode === null) {
      var c = kl, m = a.contextType;
      typeof m == "object" && m !== null && (c = Rt(m)), c = new a(r, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = xc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = r, c.state = t.memoizedState, c.refs = {}, Ps(t), m = a.contextType, c.context = typeof m == "object" && m !== null ? Rt(m) : kl, c.state = t.memoizedState, m = a.getDerivedStateFromProps, typeof m == "function" && (Sc(
        t,
        a,
        m,
        r
      ), c.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (m = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), m !== c.state && xc.enqueueReplaceState(c, c.state, null), Pr(t, r, c, u), Jr(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
    } else if (e === null) {
      c = t.stateNode;
      var S = t.memoizedProps, A = pl(a, S);
      c.props = A;
      var L = c.context, Z = a.contextType;
      m = kl, typeof Z == "object" && Z !== null && (m = Rt(Z));
      var F = a.getDerivedStateFromProps;
      Z = typeof F == "function" || typeof c.getSnapshotBeforeUpdate == "function", S = t.pendingProps !== S, Z || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (S || L !== m) && Gh(
        t,
        c,
        r,
        m
      ), Ta = !1;
      var q = t.memoizedState;
      c.state = q, Pr(t, r, c, u), Jr(), L = t.memoizedState, S || q !== L || Ta ? (typeof F == "function" && (Sc(
        t,
        a,
        F,
        r
      ), L = t.memoizedState), (A = Ta || Vh(
        t,
        a,
        A,
        r,
        q,
        L,
        m
      )) ? (Z || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = L), c.props = r, c.state = L, c.context = m, r = A) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      c = t.stateNode, Is(e, t), m = t.memoizedProps, Z = pl(a, m), c.props = Z, F = t.pendingProps, q = c.context, L = a.contextType, A = kl, typeof L == "object" && L !== null && (A = Rt(L)), S = a.getDerivedStateFromProps, (L = typeof S == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== F || q !== A) && Gh(
        t,
        c,
        r,
        A
      ), Ta = !1, q = t.memoizedState, c.state = q, Pr(t, r, c, u), Jr();
      var X = t.memoizedState;
      m !== F || q !== X || Ta || e !== null && e.dependencies !== null && xo(e.dependencies) ? (typeof S == "function" && (Sc(
        t,
        a,
        S,
        r
      ), X = t.memoizedState), (Z = Ta || Vh(
        t,
        a,
        Z,
        r,
        q,
        X,
        A
      ) || e !== null && e.dependencies !== null && xo(e.dependencies)) ? (L || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(r, X, A), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        r,
        X,
        A
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && q === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = X), c.props = r, c.state = X, c.context = A, r = Z) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && q === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && q === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return c = r, Ho(e, t), r = (t.flags & 128) !== 0, c || r ? (c = t.stateNode, a = r && typeof a.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && r ? (t.child = fl(
      t,
      e.child,
      null,
      u
    ), t.child = fl(
      t,
      null,
      a,
      u
    )) : At(e, t, a, u), t.memoizedState = c.state, e = t.child) : e = ta(
      e,
      t,
      u
    ), e;
  }
  function rm(e, t, a, r) {
    return rl(), t.flags |= 256, At(e, t, a, r), t.child;
  }
  var Rc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ac(e) {
    return { baseLanes: e, cachePool: Zp() };
  }
  function Mc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= an), e;
  }
  function im(e, t, a) {
    var r = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, m;
    if ((m = c) || (m = e !== null && e.memoizedState === null ? !1 : (at.current & 2) !== 0), m && (u = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Oe) {
        if (u ? Ma(t) : Oa(), (e = Xe) ? (e = hg(
          e,
          mn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Sa !== null ? { id: _n, overflow: Nn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Lp(e), a.return = t, t.child = a, Tt = t, Xe = null)) : e = null, e === null) throw Ca(t);
        return cf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var S = r.children;
      return r = r.fallback, u ? (Oa(), u = t.mode, S = Yo(
        { mode: "hidden", children: S },
        u
      ), r = ll(
        r,
        u,
        a,
        null
      ), S.return = t, r.return = t, S.sibling = r, t.child = S, r = t.child, r.memoizedState = Ac(a), r.childLanes = Mc(
        e,
        m,
        a
      ), t.memoizedState = Rc, ti(null, r)) : (Ma(t), Oc(t, S));
    }
    var A = e.memoizedState;
    if (A !== null && (S = A.dehydrated, S !== null)) {
      if (c)
        t.flags & 256 ? (Ma(t), t.flags &= -257, t = zc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (Oa(), t.child = e.child, t.flags |= 128, t = null) : (Oa(), S = r.fallback, u = t.mode, r = Yo(
          { mode: "visible", children: r.children },
          u
        ), S = ll(
          S,
          u,
          a,
          null
        ), S.flags |= 2, r.return = t, S.return = t, r.sibling = S, t.child = r, fl(
          t,
          e.child,
          null,
          a
        ), r = t.child, r.memoizedState = Ac(a), r.childLanes = Mc(
          e,
          m,
          a
        ), t.memoizedState = Rc, t = ti(null, r));
      else if (Ma(t), cf(S)) {
        if (m = S.nextSibling && S.nextSibling.dataset, m) var L = m.dgst;
        m = L, r = Error(o(419)), r.stack = "", r.digest = m, Vr({ value: r, source: null, stack: null }), t = zc(
          e,
          t,
          a
        );
      } else if (ct || Yl(e, t, a, !1), m = (a & e.childLanes) !== 0, ct || m) {
        if (m = qe, m !== null && (r = Qd(m, a), r !== 0 && r !== A.retryLane))
          throw A.retryLane = r, al(e, r), Xt(m, e, r), Ec;
        sf(S) || Po(), t = zc(
          e,
          t,
          a
        );
      } else
        sf(S) ? (t.flags |= 192, t.child = e.child, t = null) : (e = A.treeContext, Xe = yn(
          S.nextSibling
        ), Tt = t, Oe = !0, xa = null, mn = !1, e !== null && qp(t, e), t = Oc(
          t,
          r.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (Oa(), S = r.fallback, u = t.mode, A = e.child, L = A.sibling, r = Jn(A, {
      mode: "hidden",
      children: r.children
    }), r.subtreeFlags = A.subtreeFlags & 65011712, L !== null ? S = Jn(
      L,
      S
    ) : (S = ll(
      S,
      u,
      a,
      null
    ), S.flags |= 2), S.return = t, r.return = t, r.sibling = S, t.child = r, ti(null, r), r = t.child, S = e.child.memoizedState, S === null ? S = Ac(a) : (u = S.cachePool, u !== null ? (A = ut._currentValue, u = u.parent !== A ? { parent: A, pool: A } : u) : u = Zp(), S = {
      baseLanes: S.baseLanes | a,
      cachePool: u
    }), r.memoizedState = S, r.childLanes = Mc(
      e,
      m,
      a
    ), t.memoizedState = Rc, ti(e.child, r)) : (Ma(t), a = e.child, e = a.sibling, a = Jn(a, {
      mode: "visible",
      children: r.children
    }), a.return = t, a.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Oc(e, t) {
    return t = Yo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Yo(e, t) {
    return e = Wt(22, e, null, t), e.lanes = 0, e;
  }
  function zc(e, t, a) {
    return fl(t, e.child, null, a), e = Oc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function om(e, t, a) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Gs(e.return, t, a);
  }
  function wc(e, t, a, r, u, c) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: a,
      tailMode: u,
      treeForkCount: c
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = r, m.tail = a, m.tailMode = u, m.treeForkCount = c);
  }
  function um(e, t, a) {
    var r = t.pendingProps, u = r.revealOrder, c = r.tail;
    r = r.children;
    var m = at.current, S = (m & 2) !== 0;
    if (S ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, re(at, m), At(e, t, r, a), r = Oe ? qr : 0, !S && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && om(e, a, t);
        else if (e.tag === 19)
          om(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "forwards":
        for (a = t.child, u = null; a !== null; )
          e = a.alternate, e !== null && zo(e) === null && (u = a), a = a.sibling;
        a = u, a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), wc(
          t,
          !1,
          u,
          a,
          c,
          r
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && zo(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = a, a = u, u = e;
        }
        wc(
          t,
          !0,
          a,
          null,
          c,
          r
        );
        break;
      case "together":
        wc(
          t,
          !1,
          null,
          null,
          void 0,
          r
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ta(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Da |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Yl(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, a = Jn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Jn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Dc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && xo(e)));
  }
  function Kb(e, t, a) {
    switch (t.tag) {
      case 3:
        Ie(t, t.stateNode.containerInfo), Ea(t, ut, e.memoizedState.cache), rl();
        break;
      case 27:
      case 5:
        En(t);
        break;
      case 4:
        Ie(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ea(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, nc(t), null;
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null)
          return r.dehydrated !== null ? (Ma(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? im(e, t, a) : (Ma(t), e = ta(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        Ma(t);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (r = (a & t.childLanes) !== 0, r || (Yl(
          e,
          t,
          a,
          !1
        ), r = (a & t.childLanes) !== 0), u) {
          if (r)
            return um(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), re(at, at.current), r) break;
        return null;
      case 22:
        return t.lanes = 0, em(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Ea(t, ut, e.memoizedState.cache);
    }
    return ta(e, t, a);
  }
  function sm(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ct = !0;
      else {
        if (!Dc(e, a) && (t.flags & 128) === 0)
          return ct = !1, Kb(
            e,
            t,
            a
          );
        ct = (e.flags & 131072) !== 0;
      }
    else
      ct = !1, Oe && (t.flags & 1048576) !== 0 && Yp(t, qr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var r = t.pendingProps;
          if (e = sl(t.elementType), t.type = e, typeof e == "function")
            js(e) ? (r = pl(e, r), t.tag = 1, t = lm(
              null,
              t,
              e,
              r,
              a
            )) : (t.tag = 0, t = Tc(
              null,
              t,
              e,
              r,
              a
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === B) {
                t.tag = 11, t = Ih(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              } else if (u === Y) {
                t.tag = 14, t = Fh(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              }
            }
            throw t = ae(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Tc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return r = t.type, u = pl(
          r,
          t.pendingProps
        ), lm(
          e,
          t,
          r,
          u,
          a
        );
      case 3:
        e: {
          if (Ie(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          r = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Is(e, t), Pr(t, r, null, a);
          var m = t.memoizedState;
          if (r = m.cache, Ea(t, ut, r), r !== c.cache && Xs(
            t,
            [ut],
            a,
            !0
          ), Jr(), r = m.element, c.isDehydrated)
            if (c = {
              element: r,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = rm(
                e,
                t,
                r,
                a
              );
              break e;
            } else if (r !== u) {
              u = dn(
                Error(o(424)),
                t
              ), Vr(u), t = rm(
                e,
                t,
                r,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Xe = yn(e.firstChild), Tt = t, Oe = !0, xa = null, mn = !0, a = eh(
                t,
                null,
                r,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (rl(), r === u) {
              t = ta(
                e,
                t,
                a
              );
              break e;
            }
            At(e, t, r, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ho(e, t), e === null ? (a = Sg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Oe || (a = t.type, e = t.pendingProps, r = au(
          he.current
        ).createElement(a), r[Et] = t, r[Lt] = e, Mt(r, a, e), bt(r), t.stateNode = r) : t.memoizedState = Sg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return En(t), e === null && Oe && (r = t.stateNode = yg(
          t.type,
          t.pendingProps,
          he.current
        ), Tt = t, mn = !0, u = Xe, ja(t.type) ? (ff = u, Xe = yn(r.firstChild)) : Xe = u), At(
          e,
          t,
          t.pendingProps.children,
          a
        ), Ho(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Oe && ((u = r = Xe) && (r = E1(
          r,
          t.type,
          t.pendingProps,
          mn
        ), r !== null ? (t.stateNode = r, Tt = t, Xe = yn(r.firstChild), mn = !1, u = !0) : u = !1), u || Ca(t)), En(t), u = t.type, c = t.pendingProps, m = e !== null ? e.memoizedProps : null, r = c.children, rf(u, c) ? r = null : m !== null && rf(u, m) && (t.flags |= 32), t.memoizedState !== null && (u = lc(
          e,
          t,
          Ub,
          null,
          null,
          a
        ), gi._currentValue = u), Ho(e, t), At(e, t, r, a), t.child;
      case 6:
        return e === null && Oe && ((e = a = Xe) && (a = T1(
          a,
          t.pendingProps,
          mn
        ), a !== null ? (t.stateNode = a, Tt = t, Xe = null, e = !0) : e = !1), e || Ca(t)), null;
      case 13:
        return im(e, t, a);
      case 4:
        return Ie(
          t,
          t.stateNode.containerInfo
        ), r = t.pendingProps, e === null ? t.child = fl(
          t,
          null,
          r,
          a
        ) : At(e, t, r, a), t.child;
      case 11:
        return Ih(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return At(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return At(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return At(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return r = t.pendingProps, Ea(t, t.type, r.value), At(e, t, r.children, a), t.child;
      case 9:
        return u = t.type._context, r = t.pendingProps.children, ol(t), u = Rt(u), r = r(u), t.flags |= 1, At(e, t, r, a), t.child;
      case 14:
        return Fh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Wh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return um(e, t, a);
      case 31:
        return Qb(e, t, a);
      case 22:
        return em(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return ol(t), r = Rt(ut), e === null ? (u = Zs(), u === null && (u = qe, c = Qs(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= a), u = c), t.memoizedState = { parent: r, cache: u }, Ps(t), Ea(t, ut, u)) : ((e.lanes & a) !== 0 && (Is(e, t), Pr(t, null, null, a), Jr()), u = e.memoizedState, c = t.memoizedState, u.parent !== r ? (u = { parent: r, cache: r }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ea(t, ut, r)) : (r = c.cache, Ea(t, ut, r), r !== u.cache && Xs(
          t,
          [ut],
          a,
          !0
        ))), At(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function na(e) {
    e.flags |= 4;
  }
  function _c(e, t, a, r, u) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (jm()) e.flags |= 8192;
        else
          throw cl = Ro, Js;
    } else e.flags &= -16777217;
  }
  function cm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Rg(t))
      if (jm()) e.flags |= 8192;
      else
        throw cl = Ro, Js;
  }
  function qo(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Vd() : 536870912, e.lanes |= t, Wl |= t);
  }
  function ni(e, t) {
    if (!Oe)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var r = null; a !== null; )
            a.alternate !== null && (r = a), a = a.sibling;
          r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, r = 0;
    if (t)
      for (var u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, r |= u.subtreeFlags & 65011712, r |= u.flags & 65011712, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, r |= u.subtreeFlags, r |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= r, e.childLanes = a, t;
  }
  function Zb(e, t, a) {
    var r = t.pendingProps;
    switch (Hs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return a = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Fn(ut), Ye(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Hl(t) ? na(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, qs())), Qe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (na(t), c !== null ? (Qe(t), cm(t, c)) : (Qe(t), _c(
          t,
          u,
          null,
          r,
          a
        ))) : c ? c !== e.memoizedState ? (na(t), Qe(t), cm(t, c)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== r && na(t), Qe(t), _c(
          t,
          u,
          e,
          r,
          a
        )), null;
      case 27:
        if (Ct(t), a = he.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && na(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), null;
          }
          e = ie.current, Hl(t) ? Vp(t) : (e = yg(u, r, a), t.stateNode = e, na(t));
        }
        return Qe(t), null;
      case 5:
        if (Ct(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && na(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), null;
          }
          if (c = ie.current, Hl(t))
            Vp(t);
          else {
            var m = au(
              he.current
            );
            switch (c) {
              case 1:
                c = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = m.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof r.is == "string" ? m.createElement("select", {
                      is: r.is
                    }) : m.createElement("select"), r.multiple ? c.multiple = !0 : r.size && (c.size = r.size);
                    break;
                  default:
                    c = typeof r.is == "string" ? m.createElement(u, { is: r.is }) : m.createElement(u);
                }
            }
            c[Et] = t, c[Lt] = r;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                c.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = c;
            e: switch (Mt(c, u, r), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
            r && na(t);
          }
        }
        return Qe(t), _c(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== r && na(t);
        else {
          if (typeof r != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = he.current, Hl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, r = null, u = Tt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  r = u.memoizedProps;
              }
            e[Et] = t, e = !!(e.nodeValue === a || r !== null && r.suppressHydrationWarning === !0 || ig(e.nodeValue, a)), e || Ca(t, !0);
          } else
            e = au(e).createTextNode(
              r
            ), e[Et] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (r = Hl(t), a !== null) {
            if (e === null) {
              if (!r) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[Et] = t;
            } else
              rl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            a = qs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (tn(t), t) : (tn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Qe(t), null;
      case 13:
        if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Hl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Et] = t;
            } else
              rl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), u = !1;
          } else
            u = qs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (tn(t), t) : (tn(t), null);
        }
        return tn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = r !== null, e = e !== null && e.memoizedState !== null, a && (r = t.child, u = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (u = r.alternate.memoizedState.cachePool.pool), c = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (c = r.memoizedState.cachePool.pool), c !== u && (r.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), qo(t, t.updateQueue), Qe(t), null);
      case 4:
        return Ye(), e === null && ef(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return Fn(t.type), Qe(t), null;
      case 19:
        if (Q(at), r = t.memoizedState, r === null) return Qe(t), null;
        if (u = (t.flags & 128) !== 0, c = r.rendering, c === null)
          if (u) ni(r, !1);
          else {
            if (We !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = zo(e), c !== null) {
                  for (t.flags |= 128, ni(r, !1), e = c.updateQueue, t.updateQueue = e, qo(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Up(a, e), a = a.sibling;
                  return re(
                    at,
                    at.current & 1 | 2
                  ), Oe && Pn(t, r.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            r.tail !== null && zt() > Ko && (t.flags |= 128, u = !0, ni(r, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = zo(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, qo(t, e), ni(r, !0), r.tail === null && r.tailMode === "hidden" && !c.alternate && !Oe)
                return Qe(t), null;
            } else
              2 * zt() - r.renderingStartTime > Ko && a !== 536870912 && (t.flags |= 128, u = !0, ni(r, !1), t.lanes = 4194304);
          r.isBackwards ? (c.sibling = t.child, t.child = c) : (e = r.last, e !== null ? e.sibling = c : t.child = c, r.last = c);
        }
        return r.tail !== null ? (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = zt(), e.sibling = null, a = at.current, re(
          at,
          u ? a & 1 | 2 : a & 1
        ), Oe && Pn(t, r.treeForkCount), e) : (Qe(t), null);
      case 22:
      case 23:
        return tn(t), tc(), r = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== r && (t.flags |= 8192) : r && (t.flags |= 8192), r ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), a = t.updateQueue, a !== null && qo(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== a && (t.flags |= 2048), e !== null && Q(ul), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Fn(ut), Qe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Jb(e, t) {
    switch (Hs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Fn(ut), Ye(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ct(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (tn(t), t.alternate === null)
            throw Error(o(340));
          rl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (tn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          rl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Q(at), null;
      case 4:
        return Ye(), null;
      case 10:
        return Fn(t.type), null;
      case 22:
      case 23:
        return tn(t), tc(), e !== null && Q(ul), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Fn(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function fm(e, t) {
    switch (Hs(t), t.tag) {
      case 3:
        Fn(ut), Ye();
        break;
      case 26:
      case 27:
      case 5:
        Ct(t);
        break;
      case 4:
        Ye();
        break;
      case 31:
        t.memoizedState !== null && tn(t);
        break;
      case 13:
        tn(t);
        break;
      case 19:
        Q(at);
        break;
      case 10:
        Fn(t.type);
        break;
      case 22:
      case 23:
        tn(t), tc(), e !== null && Q(ul);
        break;
      case 24:
        Fn(ut);
    }
  }
  function ai(e, t) {
    try {
      var a = t.updateQueue, r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            r = void 0;
            var c = a.create, m = a.inst;
            r = c(), m.destroy = r;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (S) {
      je(t, t.return, S);
    }
  }
  function za(e, t, a) {
    try {
      var r = t.updateQueue, u = r !== null ? r.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        r = c;
        do {
          if ((r.tag & e) === e) {
            var m = r.inst, S = m.destroy;
            if (S !== void 0) {
              m.destroy = void 0, u = t;
              var A = a, L = S;
              try {
                L();
              } catch (Z) {
                je(
                  u,
                  A,
                  Z
                );
              }
            }
          }
          r = r.next;
        } while (r !== c);
      }
    } catch (Z) {
      je(t, t.return, Z);
    }
  }
  function dm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        nh(t, a);
      } catch (r) {
        je(e, e.return, r);
      }
    }
  }
  function pm(e, t, a) {
    a.props = pl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (r) {
      je(e, t, r);
    }
  }
  function li(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var r = e.stateNode;
            break;
          case 30:
            r = e.stateNode;
            break;
          default:
            r = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(r) : a.current = r;
      }
    } catch (u) {
      je(e, t, u);
    }
  }
  function Bn(e, t) {
    var a = e.ref, r = e.refCleanup;
    if (a !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (u) {
          je(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          je(e, t, u);
        }
      else a.current = null;
  }
  function hm(e) {
    var t = e.type, a = e.memoizedProps, r = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && r.focus();
          break e;
        case "img":
          a.src ? r.src = a.src : a.srcSet && (r.srcset = a.srcSet);
      }
    } catch (u) {
      je(e, e.return, u);
    }
  }
  function Nc(e, t, a) {
    try {
      var r = e.stateNode;
      y1(r, e.type, a, t), r[Lt] = t;
    } catch (u) {
      je(e, e.return, u);
    }
  }
  function mm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ja(e.type) || e.tag === 4;
  }
  function Bc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || mm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ja(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function $c(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Kn));
    else if (r !== 4 && (r === 27 && ja(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for ($c(e, t, a), e = e.sibling; e !== null; )
        $c(e, t, a), e = e.sibling;
  }
  function Vo(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (r !== 4 && (r === 27 && ja(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (Vo(e, t, a), e = e.sibling; e !== null; )
        Vo(e, t, a), e = e.sibling;
  }
  function gm(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var r = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Mt(t, r, a), t[Et] = e, t[Lt] = a;
    } catch (c) {
      je(e, e.return, c);
    }
  }
  var aa = !1, ft = !1, jc = !1, ym = typeof WeakSet == "function" ? WeakSet : Set, St = null;
  function Pb(e, t) {
    if (e = e.containerInfo, af = cu, e = zp(e), zs(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var u = r.anchorOffset, c = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var m = 0, S = -1, A = -1, L = 0, Z = 0, F = e, q = null;
            t: for (; ; ) {
              for (var X; F !== a || u !== 0 && F.nodeType !== 3 || (S = m + u), F !== c || r !== 0 && F.nodeType !== 3 || (A = m + r), F.nodeType === 3 && (m += F.nodeValue.length), (X = F.firstChild) !== null; )
                q = F, F = X;
              for (; ; ) {
                if (F === e) break t;
                if (q === a && ++L === u && (S = m), q === c && ++Z === r && (A = m), (X = F.nextSibling) !== null) break;
                F = q, q = F.parentNode;
              }
              F = X;
            }
            a = S === -1 || A === -1 ? null : { start: S, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lf = { focusedElem: e, selectionRange: a }, cu = !1, St = t; St !== null; )
      if (t = St, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, St = e;
      else
        for (; St !== null; ) {
          switch (t = St, c = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  u = e[a], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                e = void 0, a = t, u = c.memoizedProps, c = c.memoizedState, r = a.stateNode;
                try {
                  var ue = pl(
                    a.type,
                    u
                  );
                  e = r.getSnapshotBeforeUpdate(
                    ue,
                    c
                  ), r.__reactInternalSnapshotBeforeUpdate = e;
                } catch (pe) {
                  je(
                    a,
                    a.return,
                    pe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  uf(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      uf(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, St = e;
            break;
          }
          St = t.return;
        }
  }
  function vm(e, t, a) {
    var r = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ra(e, a), r & 4 && ai(5, a);
        break;
      case 1:
        if (ra(e, a), r & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              je(a, a.return, m);
            }
          else {
            var u = pl(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              je(
                a,
                a.return,
                m
              );
            }
          }
        r & 64 && dm(a), r & 512 && li(a, a.return);
        break;
      case 3:
        if (ra(e, a), r & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            nh(e, t);
          } catch (m) {
            je(a, a.return, m);
          }
        }
        break;
      case 27:
        t === null && r & 4 && gm(a);
      case 26:
      case 5:
        ra(e, a), t === null && r & 4 && hm(a), r & 512 && li(a, a.return);
        break;
      case 12:
        ra(e, a);
        break;
      case 31:
        ra(e, a), r & 4 && xm(e, a);
        break;
      case 13:
        ra(e, a), r & 4 && Cm(e, a), r & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = r1.bind(
          null,
          a
        ), R1(e, a))));
        break;
      case 22:
        if (r = a.memoizedState !== null || aa, !r) {
          t = t !== null && t.memoizedState !== null || ft, u = aa;
          var c = ft;
          aa = r, (ft = t) && !c ? ia(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : ra(e, a), aa = u, ft = c;
        }
        break;
      case 30:
        break;
      default:
        ra(e, a);
    }
  }
  function bm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, bm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ds(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ze = null, Yt = !1;
  function la(e, t, a) {
    for (a = a.child; a !== null; )
      Sm(e, t, a), a = a.sibling;
  }
  function Sm(e, t, a) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount($t, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        ft || Bn(a, t), la(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ft || Bn(a, t);
        var r = Ze, u = Yt;
        ja(a.type) && (Ze = a.stateNode, Yt = !1), la(
          e,
          t,
          a
        ), pi(a.stateNode), Ze = r, Yt = u;
        break;
      case 5:
        ft || Bn(a, t);
      case 6:
        if (r = Ze, u = Yt, Ze = null, la(
          e,
          t,
          a
        ), Ze = r, Yt = u, Ze !== null)
          if (Yt)
            try {
              (Ze.nodeType === 9 ? Ze.body : Ze.nodeName === "HTML" ? Ze.ownerDocument.body : Ze).removeChild(a.stateNode);
            } catch (c) {
              je(
                a,
                t,
                c
              );
            }
          else
            try {
              Ze.removeChild(a.stateNode);
            } catch (c) {
              je(
                a,
                t,
                c
              );
            }
        break;
      case 18:
        Ze !== null && (Yt ? (e = Ze, dg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), or(e)) : dg(Ze, a.stateNode));
        break;
      case 4:
        r = Ze, u = Yt, Ze = a.stateNode.containerInfo, Yt = !0, la(
          e,
          t,
          a
        ), Ze = r, Yt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        za(2, a, t), ft || za(4, a, t), la(
          e,
          t,
          a
        );
        break;
      case 1:
        ft || (Bn(a, t), r = a.stateNode, typeof r.componentWillUnmount == "function" && pm(
          a,
          t,
          r
        )), la(
          e,
          t,
          a
        );
        break;
      case 21:
        la(
          e,
          t,
          a
        );
        break;
      case 22:
        ft = (r = ft) || a.memoizedState !== null, la(
          e,
          t,
          a
        ), ft = r;
        break;
      default:
        la(
          e,
          t,
          a
        );
    }
  }
  function xm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        or(e);
      } catch (a) {
        je(t, t.return, a);
      }
    }
  }
  function Cm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        or(e);
      } catch (a) {
        je(t, t.return, a);
      }
  }
  function Ib(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new ym()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ym()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Go(e, t) {
    var a = Ib(e);
    t.forEach(function(r) {
      if (!a.has(r)) {
        a.add(r);
        var u = i1.bind(null, e, r);
        r.then(u, u);
      }
    });
  }
  function qt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var u = a[r], c = e, m = t, S = m;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (ja(S.type)) {
                Ze = S.stateNode, Yt = !1;
                break e;
              }
              break;
            case 5:
              Ze = S.stateNode, Yt = !1;
              break e;
            case 3:
            case 4:
              Ze = S.stateNode.containerInfo, Yt = !0;
              break e;
          }
          S = S.return;
        }
        if (Ze === null) throw Error(o(160));
        Sm(c, m, u), Ze = null, Yt = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Em(t, e), t = t.sibling;
  }
  var An = null;
  function Em(e, t) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        qt(t, e), Vt(e), r & 4 && (za(3, e, e.return), ai(3, e), za(5, e, e.return));
        break;
      case 1:
        qt(t, e), Vt(e), r & 512 && (ft || a === null || Bn(a, a.return)), r & 64 && aa && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? r : a.concat(r))));
        break;
      case 26:
        var u = An;
        if (qt(t, e), Vt(e), r & 512 && (ft || a === null || Bn(a, a.return)), r & 4) {
          var c = a !== null ? a.memoizedState : null;
          if (r = e.memoizedState, a === null)
            if (r === null)
              if (e.stateNode === null) {
                e: {
                  r = e.type, a = e.memoizedProps, u = u.ownerDocument || u;
                  t: switch (r) {
                    case "title":
                      c = u.getElementsByTagName("title")[0], (!c || c[Dr] || c[Et] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = u.createElement(r), u.head.insertBefore(
                        c,
                        u.querySelector("head > title")
                      )), Mt(c, r, a), c[Et] = e, bt(c), r = c;
                      break e;
                    case "link":
                      var m = Eg(
                        "link",
                        "href",
                        u
                      ).get(r + (a.href || ""));
                      if (m) {
                        for (var S = 0; S < m.length; S++)
                          if (c = m[S], c.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && c.getAttribute("rel") === (a.rel == null ? null : a.rel) && c.getAttribute("title") === (a.title == null ? null : a.title) && c.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            m.splice(S, 1);
                            break t;
                          }
                      }
                      c = u.createElement(r), Mt(c, r, a), u.head.appendChild(c);
                      break;
                    case "meta":
                      if (m = Eg(
                        "meta",
                        "content",
                        u
                      ).get(r + (a.content || ""))) {
                        for (S = 0; S < m.length; S++)
                          if (c = m[S], c.getAttribute("content") === (a.content == null ? null : "" + a.content) && c.getAttribute("name") === (a.name == null ? null : a.name) && c.getAttribute("property") === (a.property == null ? null : a.property) && c.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && c.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            m.splice(S, 1);
                            break t;
                          }
                      }
                      c = u.createElement(r), Mt(c, r, a), u.head.appendChild(c);
                      break;
                    default:
                      throw Error(o(468, r));
                  }
                  c[Et] = e, bt(c), r = c;
                }
                e.stateNode = r;
              } else
                Tg(
                  u,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Cg(
                u,
                r,
                e.memoizedProps
              );
          else
            c !== r ? (c === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : c.count--, r === null ? Tg(
              u,
              e.type,
              e.stateNode
            ) : Cg(
              u,
              r,
              e.memoizedProps
            )) : r === null && e.stateNode !== null && Nc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        qt(t, e), Vt(e), r & 512 && (ft || a === null || Bn(a, a.return)), a !== null && r & 4 && Nc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (qt(t, e), Vt(e), r & 512 && (ft || a === null || Bn(a, a.return)), e.flags & 32) {
          u = e.stateNode;
          try {
            wl(u, "");
          } catch (ue) {
            je(e, e.return, ue);
          }
        }
        r & 4 && e.stateNode != null && (u = e.memoizedProps, Nc(
          e,
          u,
          a !== null ? a.memoizedProps : u
        )), r & 1024 && (jc = !0);
        break;
      case 6:
        if (qt(t, e), Vt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          r = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = r;
          } catch (ue) {
            je(e, e.return, ue);
          }
        }
        break;
      case 3:
        if (iu = null, u = An, An = lu(t.containerInfo), qt(t, e), An = u, Vt(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            or(t.containerInfo);
          } catch (ue) {
            je(e, e.return, ue);
          }
        jc && (jc = !1, Tm(e));
        break;
      case 4:
        r = An, An = lu(
          e.stateNode.containerInfo
        ), qt(t, e), Vt(e), An = r;
        break;
      case 12:
        qt(t, e), Vt(e);
        break;
      case 31:
        qt(t, e), Vt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Go(e, r)));
        break;
      case 13:
        qt(t, e), Vt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Qo = zt()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Go(e, r)));
        break;
      case 22:
        u = e.memoizedState !== null;
        var A = a !== null && a.memoizedState !== null, L = aa, Z = ft;
        if (aa = L || u, ft = Z || A, qt(t, e), ft = Z, aa = L, Vt(e), r & 8192)
          e: for (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (a === null || A || aa || ft || hl(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                A = a = t;
                try {
                  if (c = A.stateNode, u)
                    m = c.style, typeof m.setProperty == "function" ? m.setProperty("display", "none", "important") : m.display = "none";
                  else {
                    S = A.stateNode;
                    var F = A.memoizedProps.style, q = F != null && F.hasOwnProperty("display") ? F.display : null;
                    S.style.display = q == null || typeof q == "boolean" ? "" : ("" + q).trim();
                  }
                } catch (ue) {
                  je(A, A.return, ue);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                A = t;
                try {
                  A.stateNode.nodeValue = u ? "" : A.memoizedProps;
                } catch (ue) {
                  je(A, A.return, ue);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                A = t;
                try {
                  var X = A.stateNode;
                  u ? pg(X, !0) : pg(A.stateNode, !1);
                } catch (ue) {
                  je(A, A.return, ue);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        r & 4 && (r = e.updateQueue, r !== null && (a = r.retryQueue, a !== null && (r.retryQueue = null, Go(e, a))));
        break;
      case 19:
        qt(t, e), Vt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Go(e, r)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        qt(t, e), Vt(e);
    }
  }
  function Vt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, r = e.return; r !== null; ) {
          if (mm(r)) {
            a = r;
            break;
          }
          r = r.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode, c = Bc(e);
            Vo(e, c, u);
            break;
          case 5:
            var m = a.stateNode;
            a.flags & 32 && (wl(m, ""), a.flags &= -33);
            var S = Bc(e);
            Vo(e, S, m);
            break;
          case 3:
          case 4:
            var A = a.stateNode.containerInfo, L = Bc(e);
            $c(
              e,
              L,
              A
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (Z) {
        je(e, e.return, Z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Tm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Tm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function ra(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        vm(e, t.alternate, t), t = t.sibling;
  }
  function hl(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          za(4, t, t.return), hl(t);
          break;
        case 1:
          Bn(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && pm(
            t,
            t.return,
            a
          ), hl(t);
          break;
        case 27:
          pi(t.stateNode);
        case 26:
        case 5:
          Bn(t, t.return), hl(t);
          break;
        case 22:
          t.memoizedState === null && hl(t);
          break;
        case 30:
          hl(t);
          break;
        default:
          hl(t);
      }
      e = e.sibling;
    }
  }
  function ia(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var r = t.alternate, u = e, c = t, m = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ia(
            u,
            c,
            a
          ), ai(4, c);
          break;
        case 1:
          if (ia(
            u,
            c,
            a
          ), r = c, u = r.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (L) {
              je(r, r.return, L);
            }
          if (r = c, u = r.updateQueue, u !== null) {
            var S = r.stateNode;
            try {
              var A = u.shared.hiddenCallbacks;
              if (A !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < A.length; u++)
                  th(A[u], S);
            } catch (L) {
              je(r, r.return, L);
            }
          }
          a && m & 64 && dm(c), li(c, c.return);
          break;
        case 27:
          gm(c);
        case 26:
        case 5:
          ia(
            u,
            c,
            a
          ), a && r === null && m & 4 && hm(c), li(c, c.return);
          break;
        case 12:
          ia(
            u,
            c,
            a
          );
          break;
        case 31:
          ia(
            u,
            c,
            a
          ), a && m & 4 && xm(u, c);
          break;
        case 13:
          ia(
            u,
            c,
            a
          ), a && m & 4 && Cm(u, c);
          break;
        case 22:
          c.memoizedState === null && ia(
            u,
            c,
            a
          ), li(c, c.return);
          break;
        case 30:
          break;
        default:
          ia(
            u,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function kc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Gr(a));
  }
  function Uc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gr(e));
  }
  function Mn(e, t, a, r) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Rm(
          e,
          t,
          a,
          r
        ), t = t.sibling;
  }
  function Rm(e, t, a, r) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mn(
          e,
          t,
          a,
          r
        ), u & 2048 && ai(9, t);
        break;
      case 1:
        Mn(
          e,
          t,
          a,
          r
        );
        break;
      case 3:
        Mn(
          e,
          t,
          a,
          r
        ), u & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gr(e)));
        break;
      case 12:
        if (u & 2048) {
          Mn(
            e,
            t,
            a,
            r
          ), e = t.stateNode;
          try {
            var c = t.memoizedProps, m = c.id, S = c.onPostCommit;
            typeof S == "function" && S(
              m,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (A) {
            je(t, t.return, A);
          }
        } else
          Mn(
            e,
            t,
            a,
            r
          );
        break;
      case 31:
        Mn(
          e,
          t,
          a,
          r
        );
        break;
      case 13:
        Mn(
          e,
          t,
          a,
          r
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, m = t.alternate, t.memoizedState !== null ? c._visibility & 2 ? Mn(
          e,
          t,
          a,
          r
        ) : ri(e, t) : c._visibility & 2 ? Mn(
          e,
          t,
          a,
          r
        ) : (c._visibility |= 2, Pl(
          e,
          t,
          a,
          r,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && kc(m, t);
        break;
      case 24:
        Mn(
          e,
          t,
          a,
          r
        ), u & 2048 && Uc(t.alternate, t);
        break;
      default:
        Mn(
          e,
          t,
          a,
          r
        );
    }
  }
  function Pl(e, t, a, r, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, m = t, S = a, A = r, L = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Pl(
            c,
            m,
            S,
            A,
            u
          ), ai(8, m);
          break;
        case 23:
          break;
        case 22:
          var Z = m.stateNode;
          m.memoizedState !== null ? Z._visibility & 2 ? Pl(
            c,
            m,
            S,
            A,
            u
          ) : ri(
            c,
            m
          ) : (Z._visibility |= 2, Pl(
            c,
            m,
            S,
            A,
            u
          )), u && L & 2048 && kc(
            m.alternate,
            m
          );
          break;
        case 24:
          Pl(
            c,
            m,
            S,
            A,
            u
          ), u && L & 2048 && Uc(m.alternate, m);
          break;
        default:
          Pl(
            c,
            m,
            S,
            A,
            u
          );
      }
      t = t.sibling;
    }
  }
  function ri(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, r = t, u = r.flags;
        switch (r.tag) {
          case 22:
            ri(a, r), u & 2048 && kc(
              r.alternate,
              r
            );
            break;
          case 24:
            ri(a, r), u & 2048 && Uc(r.alternate, r);
            break;
          default:
            ri(a, r);
        }
        t = t.sibling;
      }
  }
  var ii = 8192;
  function Il(e, t, a) {
    if (e.subtreeFlags & ii)
      for (e = e.child; e !== null; )
        Am(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Am(e, t, a) {
    switch (e.tag) {
      case 26:
        Il(
          e,
          t,
          a
        ), e.flags & ii && e.memoizedState !== null && k1(
          a,
          An,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Il(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var r = An;
        An = lu(e.stateNode.containerInfo), Il(
          e,
          t,
          a
        ), An = r;
        break;
      case 22:
        e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = ii, ii = 16777216, Il(
          e,
          t,
          a
        ), ii = r) : Il(
          e,
          t,
          a
        ));
        break;
      default:
        Il(
          e,
          t,
          a
        );
    }
  }
  function Mm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function oi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          St = r, zm(
            r,
            e
          );
        }
      Mm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Om(e), e = e.sibling;
  }
  function Om(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        oi(e), e.flags & 2048 && za(9, e, e.return);
        break;
      case 3:
        oi(e);
        break;
      case 12:
        oi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xo(e)) : oi(e);
        break;
      default:
        oi(e);
    }
  }
  function Xo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          St = r, zm(
            r,
            e
          );
        }
      Mm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          za(8, t, t.return), Xo(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Xo(t));
          break;
        default:
          Xo(t);
      }
      e = e.sibling;
    }
  }
  function zm(e, t) {
    for (; St !== null; ) {
      var a = St;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          za(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var r = a.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          Gr(a.memoizedState.cache);
      }
      if (r = a.child, r !== null) r.return = a, St = r;
      else
        e: for (a = e; St !== null; ) {
          r = St;
          var u = r.sibling, c = r.return;
          if (bm(r), r === a) {
            St = null;
            break e;
          }
          if (u !== null) {
            u.return = c, St = u;
            break e;
          }
          St = c;
        }
    }
  }
  var Fb = {
    getCacheForType: function(e) {
      var t = Rt(ut), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Rt(ut).controller.signal;
    }
  }, Wb = typeof WeakMap == "function" ? WeakMap : Map, De = 0, qe = null, Ee = null, Ae = 0, $e = 0, nn = null, wa = !1, Fl = !1, Lc = !1, oa = 0, We = 0, Da = 0, ml = 0, Hc = 0, an = 0, Wl = 0, ui = null, Gt = null, Yc = !1, Qo = 0, wm = 0, Ko = 1 / 0, Zo = null, _a = null, pt = 0, Na = null, er = null, ua = 0, qc = 0, Vc = null, Dm = null, si = 0, Gc = null;
  function ln() {
    return (De & 2) !== 0 && Ae !== 0 ? Ae & -Ae : z.T !== null ? Pc() : Kd();
  }
  function _m() {
    if (an === 0)
      if ((Ae & 536870912) === 0 || Oe) {
        var e = to;
        to <<= 1, (to & 3932160) === 0 && (to = 262144), an = e;
      } else an = 536870912;
    return e = en.current, e !== null && (e.flags |= 32), an;
  }
  function Xt(e, t, a) {
    (e === qe && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null) && (tr(e, 0), Ba(
      e,
      Ae,
      an,
      !1
    )), wr(e, a), ((De & 2) === 0 || e !== qe) && (e === qe && ((De & 2) === 0 && (ml |= a), We === 4 && Ba(
      e,
      Ae,
      an,
      !1
    )), $n(e));
  }
  function Nm(e, t, a) {
    if ((De & 6) !== 0) throw Error(o(327));
    var r = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || zr(e, t), u = r ? n1(e, t) : Qc(e, t, !0), c = r;
    do {
      if (u === 0) {
        Fl && !r && Ba(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, c && !e1(a)) {
          u = Qc(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var S = e;
              u = ui;
              var A = S.current.memoizedState.isDehydrated;
              if (A && (tr(S, m).flags |= 256), m = Qc(
                S,
                m,
                !1
              ), m !== 2) {
                if (Lc && !A) {
                  S.errorRecoveryDisabledLanes |= c, ml |= c, u = 4;
                  break e;
                }
                c = Gt, Gt = u, c !== null && (Gt === null ? Gt = c : Gt.push.apply(
                  Gt,
                  c
                ));
              }
              u = m;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          tr(e, 0), Ba(e, t, 0, !0);
          break;
        }
        e: {
          switch (r = e, c = u, c) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ba(
                r,
                t,
                an,
                !wa
              );
              break e;
            case 2:
              Gt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = Qo + 300 - zt(), 10 < u)) {
            if (Ba(
              r,
              t,
              an,
              !wa
            ), ao(r, 0, !0) !== 0) break e;
            ua = t, r.timeoutHandle = cg(
              Bm.bind(
                null,
                r,
                a,
                Gt,
                Zo,
                Yc,
                t,
                an,
                ml,
                Wl,
                wa,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Bm(
            r,
            a,
            Gt,
            Zo,
            Yc,
            t,
            an,
            ml,
            Wl,
            wa,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    $n(e);
  }
  function Bm(e, t, a, r, u, c, m, S, A, L, Z, F, q, X) {
    if (e.timeoutHandle = -1, F = t.subtreeFlags, F & 8192 || (F & 16785408) === 16785408) {
      F = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Kn
      }, Am(
        t,
        c,
        F
      );
      var ue = (c & 62914560) === c ? Qo - zt() : (c & 4194048) === c ? wm - zt() : 0;
      if (ue = U1(
        F,
        ue
      ), ue !== null) {
        ua = c, e.cancelPendingCommit = ue(
          qm.bind(
            null,
            e,
            t,
            c,
            a,
            r,
            u,
            m,
            S,
            A,
            Z,
            F,
            null,
            q,
            X
          )
        ), Ba(e, c, m, !L);
        return;
      }
    }
    qm(
      e,
      t,
      c,
      a,
      r,
      u,
      m,
      S,
      A
    );
  }
  function e1(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var r = 0; r < a.length; r++) {
          var u = a[r], c = u.getSnapshot;
          u = u.value;
          try {
            if (!Ft(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ba(e, t, a, r) {
    t &= ~Hc, t &= ~ml, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - It(u), m = 1 << c;
      r[c] = -1, u &= ~m;
    }
    a !== 0 && Gd(e, a, t);
  }
  function Jo() {
    return (De & 6) === 0 ? (ci(0), !1) : !0;
  }
  function Xc() {
    if (Ee !== null) {
      if ($e === 0)
        var e = Ee.return;
      else
        e = Ee, In = il = null, oc(e), Xl = null, Qr = 0, e = Ee;
      for (; e !== null; )
        fm(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function tr(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, S1(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ua = 0, Xc(), qe = e, Ee = a = Jn(e.current, null), Ae = t, $e = 0, nn = null, wa = !1, Fl = zr(e, t), Lc = !1, Wl = an = Hc = ml = Da = We = 0, Gt = ui = null, Yc = !1, (t & 8) !== 0 && (t |= t & 32);
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r; ) {
        var u = 31 - It(r), c = 1 << u;
        t |= e[u], r &= ~c;
      }
    return oa = t, go(), a;
  }
  function $m(e, t) {
    ve = null, z.H = ei, t === Gl || t === To ? (t = Ip(), $e = 3) : t === Js ? (t = Ip(), $e = 4) : $e = t === Ec ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, nn = t, Ee === null && (We = 1, Uo(
      e,
      dn(t, e.current)
    ));
  }
  function jm() {
    var e = en.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? gn === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === gn : !1;
  }
  function km() {
    var e = z.H;
    return z.H = ei, e === null ? ei : e;
  }
  function Um() {
    var e = z.A;
    return z.A = Fb, e;
  }
  function Po() {
    We = 4, wa || (Ae & 4194048) !== Ae && en.current !== null || (Fl = !0), (Da & 134217727) === 0 && (ml & 134217727) === 0 || qe === null || Ba(
      qe,
      Ae,
      an,
      !1
    );
  }
  function Qc(e, t, a) {
    var r = De;
    De |= 2;
    var u = km(), c = Um();
    (qe !== e || Ae !== t) && (Zo = null, tr(e, t)), t = !1;
    var m = We;
    e: do
      try {
        if ($e !== 0 && Ee !== null) {
          var S = Ee, A = nn;
          switch ($e) {
            case 8:
              Xc(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              en.current === null && (t = !0);
              var L = $e;
              if ($e = 0, nn = null, nr(e, S, A, L), a && Fl) {
                m = 0;
                break e;
              }
              break;
            default:
              L = $e, $e = 0, nn = null, nr(e, S, A, L);
          }
        }
        t1(), m = We;
        break;
      } catch (Z) {
        $m(e, Z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, In = il = null, De = r, z.H = u, z.A = c, Ee === null && (qe = null, Ae = 0, go()), m;
  }
  function t1() {
    for (; Ee !== null; ) Lm(Ee);
  }
  function n1(e, t) {
    var a = De;
    De |= 2;
    var r = km(), u = Um();
    qe !== e || Ae !== t ? (Zo = null, Ko = zt() + 500, tr(e, t)) : Fl = zr(
      e,
      t
    );
    e: do
      try {
        if ($e !== 0 && Ee !== null) {
          t = Ee;
          var c = nn;
          t: switch ($e) {
            case 1:
              $e = 0, nn = null, nr(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Jp(c)) {
                $e = 0, nn = null, Hm(t);
                break;
              }
              t = function() {
                $e !== 2 && $e !== 9 || qe !== e || ($e = 7), $n(e);
              }, c.then(t, t);
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              Jp(c) ? ($e = 0, nn = null, Hm(t)) : ($e = 0, nn = null, nr(e, t, c, 7));
              break;
            case 5:
              var m = null;
              switch (Ee.tag) {
                case 26:
                  m = Ee.memoizedState;
                case 5:
                case 27:
                  var S = Ee;
                  if (m ? Rg(m) : S.stateNode.complete) {
                    $e = 0, nn = null;
                    var A = S.sibling;
                    if (A !== null) Ee = A;
                    else {
                      var L = S.return;
                      L !== null ? (Ee = L, Io(L)) : Ee = null;
                    }
                    break t;
                  }
              }
              $e = 0, nn = null, nr(e, t, c, 5);
              break;
            case 6:
              $e = 0, nn = null, nr(e, t, c, 6);
              break;
            case 8:
              Xc(), We = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        a1();
        break;
      } catch (Z) {
        $m(e, Z);
      }
    while (!0);
    return In = il = null, z.H = r, z.A = u, De = a, Ee !== null ? 0 : (qe = null, Ae = 0, go(), We);
  }
  function a1() {
    for (; Ee !== null && !ge(); )
      Lm(Ee);
  }
  function Lm(e) {
    var t = sm(e.alternate, e, oa);
    e.memoizedProps = e.pendingProps, t === null ? Io(e) : Ee = t;
  }
  function Hm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = am(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = am(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        oc(t);
      default:
        fm(a, t), t = Ee = Up(t, oa), t = sm(a, t, oa);
    }
    e.memoizedProps = e.pendingProps, t === null ? Io(e) : Ee = t;
  }
  function nr(e, t, a, r) {
    In = il = null, oc(t), Xl = null, Qr = 0;
    var u = t.return;
    try {
      if (Xb(
        e,
        u,
        t,
        a,
        Ae
      )) {
        We = 1, Uo(
          e,
          dn(a, e.current)
        ), Ee = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Ee = u, c;
      We = 1, Uo(
        e,
        dn(a, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Oe || r === 1 ? e = !0 : Fl || (Ae & 536870912) !== 0 ? e = !1 : (wa = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = en.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Ym(t, e)) : Io(t);
  }
  function Io(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ym(
          t,
          wa
        );
        return;
      }
      e = t.return;
      var a = Zb(
        t.alternate,
        t,
        oa
      );
      if (a !== null) {
        Ee = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    We === 0 && (We = 5);
  }
  function Ym(e, t) {
    do {
      var a = Jb(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ee = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = a;
    } while (e !== null);
    We = 6, Ee = null;
  }
  function qm(e, t, a, r, u, c, m, S, A) {
    e.cancelPendingCommit = null;
    do
      Fo();
    while (pt !== 0);
    if ((De & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (c = t.lanes | t.childLanes, c |= Bs, jv(
        e,
        a,
        c,
        m,
        S,
        A
      ), e === qe && (Ee = qe = null, Ae = 0), er = t, Na = e, ua = a, qc = c, Vc = u, Dm = r, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, o1(ot, function() {
        return Km(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || r) {
        r = z.T, z.T = null, u = K.p, K.p = 2, m = De, De |= 4;
        try {
          Pb(e, t, a);
        } finally {
          De = m, K.p = u, z.T = r;
        }
      }
      pt = 1, Vm(), Gm(), Xm();
    }
  }
  function Vm() {
    if (pt === 1) {
      pt = 0;
      var e = Na, t = er, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null;
        var r = K.p;
        K.p = 2;
        var u = De;
        De |= 4;
        try {
          Em(t, e);
          var c = lf, m = zp(e.containerInfo), S = c.focusedElem, A = c.selectionRange;
          if (m !== S && S && S.ownerDocument && Op(
            S.ownerDocument.documentElement,
            S
          )) {
            if (A !== null && zs(S)) {
              var L = A.start, Z = A.end;
              if (Z === void 0 && (Z = L), "selectionStart" in S)
                S.selectionStart = L, S.selectionEnd = Math.min(
                  Z,
                  S.value.length
                );
              else {
                var F = S.ownerDocument || document, q = F && F.defaultView || window;
                if (q.getSelection) {
                  var X = q.getSelection(), ue = S.textContent.length, pe = Math.min(A.start, ue), Le = A.end === void 0 ? pe : Math.min(A.end, ue);
                  !X.extend && pe > Le && (m = Le, Le = pe, pe = m);
                  var k = Mp(
                    S,
                    pe
                  ), D = Mp(
                    S,
                    Le
                  );
                  if (k && D && (X.rangeCount !== 1 || X.anchorNode !== k.node || X.anchorOffset !== k.offset || X.focusNode !== D.node || X.focusOffset !== D.offset)) {
                    var U = F.createRange();
                    U.setStart(k.node, k.offset), X.removeAllRanges(), pe > Le ? (X.addRange(U), X.extend(D.node, D.offset)) : (U.setEnd(D.node, D.offset), X.addRange(U));
                  }
                }
              }
            }
            for (F = [], X = S; X = X.parentNode; )
              X.nodeType === 1 && F.push({
                element: X,
                left: X.scrollLeft,
                top: X.scrollTop
              });
            for (typeof S.focus == "function" && S.focus(), S = 0; S < F.length; S++) {
              var I = F[S];
              I.element.scrollLeft = I.left, I.element.scrollTop = I.top;
            }
          }
          cu = !!af, lf = af = null;
        } finally {
          De = u, K.p = r, z.T = a;
        }
      }
      e.current = t, pt = 2;
    }
  }
  function Gm() {
    if (pt === 2) {
      pt = 0;
      var e = Na, t = er, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = z.T, z.T = null;
        var r = K.p;
        K.p = 2;
        var u = De;
        De |= 4;
        try {
          vm(e, t.alternate, t);
        } finally {
          De = u, K.p = r, z.T = a;
        }
      }
      pt = 3;
    }
  }
  function Xm() {
    if (pt === 4 || pt === 3) {
      pt = 0, Fi();
      var e = Na, t = er, a = ua, r = Dm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? pt = 5 : (pt = 0, er = Na = null, Qm(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (u === 0 && (_a = null), cs(a), t = t.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            $t,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        t = z.T, u = K.p, K.p = 2, z.T = null;
        try {
          for (var c = e.onRecoverableError, m = 0; m < r.length; m++) {
            var S = r[m];
            c(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          z.T = t, K.p = u;
        }
      }
      (ua & 3) !== 0 && Fo(), $n(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Gc ? si++ : (si = 0, Gc = e) : si = 0, ci(0);
    }
  }
  function Qm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Gr(t)));
  }
  function Fo() {
    return Vm(), Gm(), Xm(), Km();
  }
  function Km() {
    if (pt !== 5) return !1;
    var e = Na, t = qc;
    qc = 0;
    var a = cs(ua), r = z.T, u = K.p;
    try {
      K.p = 32 > a ? 32 : a, z.T = null, a = Vc, Vc = null;
      var c = Na, m = ua;
      if (pt = 0, er = Na = null, ua = 0, (De & 6) !== 0) throw Error(o(331));
      var S = De;
      if (De |= 4, Om(c.current), Rm(
        c,
        c.current,
        m,
        a
      ), De = S, ci(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot($t, c);
        } catch {
        }
      return !0;
    } finally {
      K.p = u, z.T = r, Qm(e, t);
    }
  }
  function Zm(e, t, a) {
    t = dn(a, t), t = Cc(e.stateNode, t, 2), e = Aa(e, t, 2), e !== null && (wr(e, 2), $n(e));
  }
  function je(e, t, a) {
    if (e.tag === 3)
      Zm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Zm(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (_a === null || !_a.has(r))) {
            e = dn(a, e), a = Jh(2), r = Aa(t, a, 2), r !== null && (Ph(
              a,
              r,
              t,
              e
            ), wr(r, 2), $n(r));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kc(e, t, a) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Wb();
      var u = /* @__PURE__ */ new Set();
      r.set(t, u);
    } else
      u = r.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), r.set(t, u));
    u.has(a) || (Lc = !0, u.add(a), e = l1.bind(null, e, t, a), t.then(e, e));
  }
  function l1(e, t, a) {
    var r = e.pingCache;
    r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, qe === e && (Ae & a) === a && (We === 4 || We === 3 && (Ae & 62914560) === Ae && 300 > zt() - Qo ? (De & 2) === 0 && tr(e, 0) : Hc |= a, Wl === Ae && (Wl = 0)), $n(e);
  }
  function Jm(e, t) {
    t === 0 && (t = Vd()), e = al(e, t), e !== null && (wr(e, t), $n(e));
  }
  function r1(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Jm(e, a);
  }
  function i1(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var r = e.stateNode, u = e.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      case 22:
        r = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    r !== null && r.delete(t), Jm(e, a);
  }
  function o1(e, t) {
    return un(e, t);
  }
  var Wo = null, ar = null, Zc = !1, eu = !1, Jc = !1, $a = 0;
  function $n(e) {
    e !== ar && e.next === null && (ar === null ? Wo = ar = e : ar = ar.next = e), eu = !0, Zc || (Zc = !0, s1());
  }
  function ci(e, t) {
    if (!Jc && eu) {
      Jc = !0;
      do
        for (var a = !1, r = Wo; r !== null; ) {
          if (e !== 0) {
            var u = r.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var m = r.suspendedLanes, S = r.pingedLanes;
              c = (1 << 31 - It(42 | e) + 1) - 1, c &= u & ~(m & ~S), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = !0, Wm(r, c));
          } else
            c = Ae, c = ao(
              r,
              r === qe ? c : 0,
              r.cancelPendingCommit !== null || r.timeoutHandle !== -1
            ), (c & 3) === 0 || zr(r, c) || (a = !0, Wm(r, c));
          r = r.next;
        }
      while (a);
      Jc = !1;
    }
  }
  function u1() {
    Pm();
  }
  function Pm() {
    eu = Zc = !1;
    var e = 0;
    $a !== 0 && b1() && (e = $a);
    for (var t = zt(), a = null, r = Wo; r !== null; ) {
      var u = r.next, c = Im(r, t);
      c === 0 ? (r.next = null, a === null ? Wo = u : a.next = u, u === null && (ar = a)) : (a = r, (e !== 0 || (c & 3) !== 0) && (eu = !0)), r = u;
    }
    pt !== 0 && pt !== 5 || ci(e), $a !== 0 && ($a = 0);
  }
  function Im(e, t) {
    for (var a = e.suspendedLanes, r = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var m = 31 - It(c), S = 1 << m, A = u[m];
      A === -1 ? ((S & a) === 0 || (S & r) !== 0) && (u[m] = $v(S, t)) : A <= t && (e.expiredLanes |= S), c &= ~S;
    }
    if (t = qe, a = Ae, a = ao(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r = e.callbackNode, a === 0 || e === t && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null)
      return r !== null && r !== null && Pa(r), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || zr(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (r !== null && Pa(r), cs(a)) {
        case 2:
        case 8:
          a = Or;
          break;
        case 32:
          a = ot;
          break;
        case 268435456:
          a = Dt;
          break;
        default:
          a = ot;
      }
      return r = Fm.bind(null, e), a = un(a, r), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return r !== null && r !== null && Pa(r), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Fm(e, t) {
    if (pt !== 0 && pt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (Fo() && e.callbackNode !== a)
      return null;
    var r = Ae;
    return r = ao(
      e,
      e === qe ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r === 0 ? null : (Nm(e, r, t), Im(e, zt()), e.callbackNode != null && e.callbackNode === a ? Fm.bind(null, e) : null);
  }
  function Wm(e, t) {
    if (Fo()) return null;
    Nm(e, t, !0);
  }
  function s1() {
    x1(function() {
      (De & 6) !== 0 ? un(
        Mr,
        u1
      ) : Pm();
    });
  }
  function Pc() {
    if ($a === 0) {
      var e = ql;
      e === 0 && (e = eo, eo <<= 1, (eo & 261888) === 0 && (eo = 256)), $a = e;
    }
    return $a;
  }
  function eg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : oo("" + e);
  }
  function tg(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function c1(e, t, a, r, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var c = eg(
        (u[Lt] || null).action
      ), m = r.submitter;
      m && (t = (t = m[Lt] || null) ? eg(t.formAction) : m.getAttribute("formAction"), t !== null && (c = t, m = null));
      var S = new fo(
        "action",
        "action",
        null,
        r,
        u
      );
      e.push({
        event: S,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (r.defaultPrevented) {
                if ($a !== 0) {
                  var A = m ? tg(u, m) : new FormData(u);
                  gc(
                    a,
                    {
                      pending: !0,
                      data: A,
                      method: u.method,
                      action: c
                    },
                    null,
                    A
                  );
                }
              } else
                typeof c == "function" && (S.preventDefault(), A = m ? tg(u, m) : new FormData(u), gc(
                  a,
                  {
                    pending: !0,
                    data: A,
                    method: u.method,
                    action: c
                  },
                  c,
                  A
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Ic = 0; Ic < Ns.length; Ic++) {
    var Fc = Ns[Ic], f1 = Fc.toLowerCase(), d1 = Fc[0].toUpperCase() + Fc.slice(1);
    Rn(
      f1,
      "on" + d1
    );
  }
  Rn(_p, "onAnimationEnd"), Rn(Np, "onAnimationIteration"), Rn(Bp, "onAnimationStart"), Rn("dblclick", "onDoubleClick"), Rn("focusin", "onFocus"), Rn("focusout", "onBlur"), Rn(Ob, "onTransitionRun"), Rn(zb, "onTransitionStart"), Rn(wb, "onTransitionCancel"), Rn($p, "onTransitionEnd"), Ol("onMouseEnter", ["mouseout", "mouseover"]), Ol("onMouseLeave", ["mouseout", "mouseover"]), Ol("onPointerEnter", ["pointerout", "pointerover"]), Ol("onPointerLeave", ["pointerout", "pointerover"]), Wa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Wa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Wa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Wa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Wa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Wa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var fi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), p1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fi)
  );
  function ng(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var r = e[a], u = r.event;
      r = r.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var m = r.length - 1; 0 <= m; m--) {
            var S = r[m], A = S.instance, L = S.currentTarget;
            if (S = S.listener, A !== c && u.isPropagationStopped())
              break e;
            c = S, u.currentTarget = L;
            try {
              c(u);
            } catch (Z) {
              mo(Z);
            }
            u.currentTarget = null, c = A;
          }
        else
          for (m = 0; m < r.length; m++) {
            if (S = r[m], A = S.instance, L = S.currentTarget, S = S.listener, A !== c && u.isPropagationStopped())
              break e;
            c = S, u.currentTarget = L;
            try {
              c(u);
            } catch (Z) {
              mo(Z);
            }
            u.currentTarget = null, c = A;
          }
      }
    }
  }
  function Te(e, t) {
    var a = t[fs];
    a === void 0 && (a = t[fs] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    a.has(r) || (ag(t, e, 2, !1), a.add(r));
  }
  function Wc(e, t, a) {
    var r = 0;
    t && (r |= 4), ag(
      a,
      e,
      r,
      t
    );
  }
  var tu = "_reactListening" + Math.random().toString(36).slice(2);
  function ef(e) {
    if (!e[tu]) {
      e[tu] = !0, Pd.forEach(function(a) {
        a !== "selectionchange" && (p1.has(a) || Wc(a, !1, e), Wc(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[tu] || (t[tu] = !0, Wc("selectionchange", !1, t));
    }
  }
  function ag(e, t, a, r) {
    switch (_g(t)) {
      case 2:
        var u = Y1;
        break;
      case 8:
        u = q1;
        break;
      default:
        u = gf;
    }
    a = u.bind(
      null,
      t,
      a,
      e
    ), u = void 0, !Ss || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), r ? u !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, a, !0) : u !== void 0 ? e.addEventListener(t, a, {
      passive: u
    }) : e.addEventListener(t, a, !1);
  }
  function tf(e, t, a, r, u) {
    var c = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (; ; ) {
        if (r === null) return;
        var m = r.tag;
        if (m === 3 || m === 4) {
          var S = r.stateNode.containerInfo;
          if (S === u) break;
          if (m === 4)
            for (m = r.return; m !== null; ) {
              var A = m.tag;
              if ((A === 3 || A === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; S !== null; ) {
            if (m = Rl(S), m === null) return;
            if (A = m.tag, A === 5 || A === 6 || A === 26 || A === 27) {
              r = c = m;
              continue e;
            }
            S = S.parentNode;
          }
        }
        r = r.return;
      }
    up(function() {
      var L = c, Z = vs(a), F = [];
      e: {
        var q = jp.get(e);
        if (q !== void 0) {
          var X = fo, ue = e;
          switch (e) {
            case "keypress":
              if (so(a) === 0) break e;
            case "keydown":
            case "keyup":
              X = ib;
              break;
            case "focusin":
              ue = "focus", X = Ts;
              break;
            case "focusout":
              ue = "blur", X = Ts;
              break;
            case "beforeblur":
            case "afterblur":
              X = Ts;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              X = fp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              X = Zv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              X = sb;
              break;
            case _p:
            case Np:
            case Bp:
              X = Iv;
              break;
            case $p:
              X = fb;
              break;
            case "scroll":
            case "scrollend":
              X = Qv;
              break;
            case "wheel":
              X = pb;
              break;
            case "copy":
            case "cut":
            case "paste":
              X = Wv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              X = pp;
              break;
            case "toggle":
            case "beforetoggle":
              X = mb;
          }
          var pe = (t & 4) !== 0, Le = !pe && (e === "scroll" || e === "scrollend"), k = pe ? q !== null ? q + "Capture" : null : q;
          pe = [];
          for (var D = L, U; D !== null; ) {
            var I = D;
            if (U = I.stateNode, I = I.tag, I !== 5 && I !== 26 && I !== 27 || U === null || k === null || (I = Nr(D, k), I != null && pe.push(
              di(D, I, U)
            )), Le) break;
            D = D.return;
          }
          0 < pe.length && (q = new X(
            q,
            ue,
            null,
            a,
            Z
          ), F.push({ event: q, listeners: pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (q = e === "mouseover" || e === "pointerover", X = e === "mouseout" || e === "pointerout", q && a !== ys && (ue = a.relatedTarget || a.fromElement) && (Rl(ue) || ue[Tl]))
            break e;
          if ((X || q) && (q = Z.window === Z ? Z : (q = Z.ownerDocument) ? q.defaultView || q.parentWindow : window, X ? (ue = a.relatedTarget || a.toElement, X = L, ue = ue ? Rl(ue) : null, ue !== null && (Le = f(ue), pe = ue.tag, ue !== Le || pe !== 5 && pe !== 27 && pe !== 6) && (ue = null)) : (X = null, ue = L), X !== ue)) {
            if (pe = fp, I = "onMouseLeave", k = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (pe = pp, I = "onPointerLeave", k = "onPointerEnter", D = "pointer"), Le = X == null ? q : _r(X), U = ue == null ? q : _r(ue), q = new pe(
              I,
              D + "leave",
              X,
              a,
              Z
            ), q.target = Le, q.relatedTarget = U, I = null, Rl(Z) === L && (pe = new pe(
              k,
              D + "enter",
              ue,
              a,
              Z
            ), pe.target = U, pe.relatedTarget = Le, I = pe), Le = I, X && ue)
              t: {
                for (pe = h1, k = X, D = ue, U = 0, I = k; I; I = pe(I))
                  U++;
                I = 0;
                for (var ce = D; ce; ce = pe(ce))
                  I++;
                for (; 0 < U - I; )
                  k = pe(k), U--;
                for (; 0 < I - U; )
                  D = pe(D), I--;
                for (; U--; ) {
                  if (k === D || D !== null && k === D.alternate) {
                    pe = k;
                    break t;
                  }
                  k = pe(k), D = pe(D);
                }
                pe = null;
              }
            else pe = null;
            X !== null && lg(
              F,
              q,
              X,
              pe,
              !1
            ), ue !== null && Le !== null && lg(
              F,
              Le,
              ue,
              pe,
              !0
            );
          }
        }
        e: {
          if (q = L ? _r(L) : window, X = q.nodeName && q.nodeName.toLowerCase(), X === "select" || X === "input" && q.type === "file")
            var ze = xp;
          else if (bp(q))
            if (Cp)
              ze = Rb;
            else {
              ze = Eb;
              var se = Cb;
            }
          else
            X = q.nodeName, !X || X.toLowerCase() !== "input" || q.type !== "checkbox" && q.type !== "radio" ? L && gs(L.elementType) && (ze = xp) : ze = Tb;
          if (ze && (ze = ze(e, L))) {
            Sp(
              F,
              ze,
              a,
              Z
            );
            break e;
          }
          se && se(e, q, L), e === "focusout" && L && q.type === "number" && L.memoizedProps.value != null && ms(q, "number", q.value);
        }
        switch (se = L ? _r(L) : window, e) {
          case "focusin":
            (bp(se) || se.contentEditable === "true") && (Bl = se, ws = L, Yr = null);
            break;
          case "focusout":
            Yr = ws = Bl = null;
            break;
          case "mousedown":
            Ds = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ds = !1, wp(F, a, Z);
            break;
          case "selectionchange":
            if (Mb) break;
          case "keydown":
          case "keyup":
            wp(F, a, Z);
        }
        var Se;
        if (As)
          e: {
            switch (e) {
              case "compositionstart":
                var Me = "onCompositionStart";
                break e;
              case "compositionend":
                Me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Me = "onCompositionUpdate";
                break e;
            }
            Me = void 0;
          }
        else
          Nl ? yp(e, a) && (Me = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Me = "onCompositionStart");
        Me && (hp && a.locale !== "ko" && (Nl || Me !== "onCompositionStart" ? Me === "onCompositionEnd" && Nl && (Se = sp()) : (ba = Z, xs = "value" in ba ? ba.value : ba.textContent, Nl = !0)), se = nu(L, Me), 0 < se.length && (Me = new dp(
          Me,
          e,
          null,
          a,
          Z
        ), F.push({ event: Me, listeners: se }), Se ? Me.data = Se : (Se = vp(a), Se !== null && (Me.data = Se)))), (Se = yb ? vb(e, a) : bb(e, a)) && (Me = nu(L, "onBeforeInput"), 0 < Me.length && (se = new dp(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          Z
        ), F.push({
          event: se,
          listeners: Me
        }), se.data = Se)), c1(
          F,
          e,
          L,
          a,
          Z
        );
      }
      ng(F, t);
    });
  }
  function di(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function nu(e, t) {
    for (var a = t + "Capture", r = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Nr(e, a), u != null && r.unshift(
        di(e, u, c)
      ), u = Nr(e, t), u != null && r.push(
        di(e, u, c)
      )), e.tag === 3) return r;
      e = e.return;
    }
    return [];
  }
  function h1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function lg(e, t, a, r, u) {
    for (var c = t._reactName, m = []; a !== null && a !== r; ) {
      var S = a, A = S.alternate, L = S.stateNode;
      if (S = S.tag, A !== null && A === r) break;
      S !== 5 && S !== 26 && S !== 27 || L === null || (A = L, u ? (L = Nr(a, c), L != null && m.unshift(
        di(a, L, A)
      )) : u || (L = Nr(a, c), L != null && m.push(
        di(a, L, A)
      ))), a = a.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var m1 = /\r\n?/g, g1 = /\u0000|\uFFFD/g;
  function rg(e) {
    return (typeof e == "string" ? e : "" + e).replace(m1, `
`).replace(g1, "");
  }
  function ig(e, t) {
    return t = rg(t), rg(e) === t;
  }
  function Ue(e, t, a, r, u, c) {
    switch (a) {
      case "children":
        typeof r == "string" ? t === "body" || t === "textarea" && r === "" || wl(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && wl(e, "" + r);
        break;
      case "className":
        ro(e, "class", r);
        break;
      case "tabIndex":
        ro(e, "tabindex", r);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ro(e, a, r);
        break;
      case "style":
        ip(e, r, c);
        break;
      case "data":
        if (t !== "object") {
          ro(e, "data", r);
          break;
        }
      case "src":
      case "href":
        if (r === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = oo("" + r), e.setAttribute(a, r);
        break;
      case "action":
      case "formAction":
        if (typeof r == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (a === "formAction" ? (t !== "input" && Ue(e, t, "name", u.name, u, null), Ue(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ue(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ue(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ue(e, t, "encType", u.encType, u, null), Ue(e, t, "method", u.method, u, null), Ue(e, t, "target", u.target, u, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = oo("" + r), e.setAttribute(a, r);
        break;
      case "onClick":
        r != null && (e.onclick = Kn);
        break;
      case "onScroll":
        r != null && Te("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Te("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(o(61));
          if (a = r.__html, a != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "muted":
        e.muted = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = oo("" + r), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, "" + r) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        r === !0 ? e.setAttribute(a, "") : r !== !1 && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, r) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(a, r) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(a) : e.setAttribute(a, r);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), lo(e, "popover", r);
        break;
      case "xlinkActuate":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          r
        );
        break;
      case "xlinkArcrole":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          r
        );
        break;
      case "xlinkRole":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          r
        );
        break;
      case "xlinkShow":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          r
        );
        break;
      case "xlinkTitle":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          r
        );
        break;
      case "xlinkType":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          r
        );
        break;
      case "xmlBase":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          r
        );
        break;
      case "xmlLang":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          r
        );
        break;
      case "xmlSpace":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          r
        );
        break;
      case "is":
        lo(e, "is", r);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Gv.get(a) || a, lo(e, a, r));
    }
  }
  function nf(e, t, a, r, u, c) {
    switch (a) {
      case "style":
        ip(e, r, c);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(o(61));
          if (a = r.__html, a != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof r == "string" ? wl(e, r) : (typeof r == "number" || typeof r == "bigint") && wl(e, "" + r);
        break;
      case "onScroll":
        r != null && Te("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Te("scrollend", e);
        break;
      case "onClick":
        r != null && (e.onclick = Kn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Id.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), t = a.slice(2, u ? a.length - 7 : void 0), c = e[Lt] || null, c = c != null ? c[a] : null, typeof c == "function" && e.removeEventListener(t, c, u), typeof r == "function")) {
              typeof c != "function" && c !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, r, u);
              break e;
            }
            a in e ? e[a] = r : r === !0 ? e.setAttribute(a, "") : lo(e, a, r);
          }
    }
  }
  function Mt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Te("error", e), Te("load", e);
        var r = !1, u = !1, c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var m = a[c];
            if (m != null)
              switch (c) {
                case "src":
                  r = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Ue(e, t, c, m, a, null);
              }
          }
        u && Ue(e, t, "srcSet", a.srcSet, a, null), r && Ue(e, t, "src", a.src, a, null);
        return;
      case "input":
        Te("invalid", e);
        var S = c = m = u = null, A = null, L = null;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var Z = a[r];
            if (Z != null)
              switch (r) {
                case "name":
                  u = Z;
                  break;
                case "type":
                  m = Z;
                  break;
                case "checked":
                  A = Z;
                  break;
                case "defaultChecked":
                  L = Z;
                  break;
                case "value":
                  c = Z;
                  break;
                case "defaultValue":
                  S = Z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Z != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Ue(e, t, r, Z, a, null);
              }
          }
        np(
          e,
          c,
          S,
          A,
          L,
          m,
          u,
          !1
        );
        return;
      case "select":
        Te("invalid", e), r = m = c = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (S = a[u], S != null))
            switch (u) {
              case "value":
                c = S;
                break;
              case "defaultValue":
                m = S;
                break;
              case "multiple":
                r = S;
              default:
                Ue(e, t, u, S, a, null);
            }
        t = c, a = m, e.multiple = !!r, t != null ? zl(e, !!r, t, !1) : a != null && zl(e, !!r, a, !0);
        return;
      case "textarea":
        Te("invalid", e), c = u = r = null;
        for (m in a)
          if (a.hasOwnProperty(m) && (S = a[m], S != null))
            switch (m) {
              case "value":
                r = S;
                break;
              case "defaultValue":
                u = S;
                break;
              case "children":
                c = S;
                break;
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(o(91));
                break;
              default:
                Ue(e, t, m, S, a, null);
            }
        lp(e, r, u, c);
        return;
      case "option":
        for (A in a)
          if (a.hasOwnProperty(A) && (r = a[A], r != null))
            switch (A) {
              case "selected":
                e.selected = r && typeof r != "function" && typeof r != "symbol";
                break;
              default:
                Ue(e, t, A, r, a, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (r = 0; r < fi.length; r++)
          Te(fi[r], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (L in a)
          if (a.hasOwnProperty(L) && (r = a[L], r != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ue(e, t, L, r, a, null);
            }
        return;
      default:
        if (gs(t)) {
          for (Z in a)
            a.hasOwnProperty(Z) && (r = a[Z], r !== void 0 && nf(
              e,
              t,
              Z,
              r,
              a,
              void 0
            ));
          return;
        }
    }
    for (S in a)
      a.hasOwnProperty(S) && (r = a[S], r != null && Ue(e, t, S, r, a, null));
  }
  function y1(e, t, a, r) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, c = null, m = null, S = null, A = null, L = null, Z = null;
        for (X in a) {
          var F = a[X];
          if (a.hasOwnProperty(X) && F != null)
            switch (X) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                A = F;
              default:
                r.hasOwnProperty(X) || Ue(e, t, X, null, r, F);
            }
        }
        for (var q in r) {
          var X = r[q];
          if (F = a[q], r.hasOwnProperty(q) && (X != null || F != null))
            switch (q) {
              case "type":
                c = X;
                break;
              case "name":
                u = X;
                break;
              case "checked":
                L = X;
                break;
              case "defaultChecked":
                Z = X;
                break;
              case "value":
                m = X;
                break;
              case "defaultValue":
                S = X;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (X != null)
                  throw Error(o(137, t));
                break;
              default:
                X !== F && Ue(
                  e,
                  t,
                  q,
                  X,
                  r,
                  F
                );
            }
        }
        hs(
          e,
          m,
          S,
          A,
          L,
          Z,
          c,
          u
        );
        return;
      case "select":
        X = m = S = q = null;
        for (c in a)
          if (A = a[c], a.hasOwnProperty(c) && A != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                X = A;
              default:
                r.hasOwnProperty(c) || Ue(
                  e,
                  t,
                  c,
                  null,
                  r,
                  A
                );
            }
        for (u in r)
          if (c = r[u], A = a[u], r.hasOwnProperty(u) && (c != null || A != null))
            switch (u) {
              case "value":
                q = c;
                break;
              case "defaultValue":
                S = c;
                break;
              case "multiple":
                m = c;
              default:
                c !== A && Ue(
                  e,
                  t,
                  u,
                  c,
                  r,
                  A
                );
            }
        t = S, a = m, r = X, q != null ? zl(e, !!a, q, !1) : !!r != !!a && (t != null ? zl(e, !!a, t, !0) : zl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        X = q = null;
        for (S in a)
          if (u = a[S], a.hasOwnProperty(S) && u != null && !r.hasOwnProperty(S))
            switch (S) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ue(e, t, S, null, r, u);
            }
        for (m in r)
          if (u = r[m], c = a[m], r.hasOwnProperty(m) && (u != null || c != null))
            switch (m) {
              case "value":
                q = u;
                break;
              case "defaultValue":
                X = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== c && Ue(e, t, m, u, r, c);
            }
        ap(e, q, X);
        return;
      case "option":
        for (var ue in a)
          if (q = a[ue], a.hasOwnProperty(ue) && q != null && !r.hasOwnProperty(ue))
            switch (ue) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ue(
                  e,
                  t,
                  ue,
                  null,
                  r,
                  q
                );
            }
        for (A in r)
          if (q = r[A], X = a[A], r.hasOwnProperty(A) && q !== X && (q != null || X != null))
            switch (A) {
              case "selected":
                e.selected = q && typeof q != "function" && typeof q != "symbol";
                break;
              default:
                Ue(
                  e,
                  t,
                  A,
                  q,
                  r,
                  X
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var pe in a)
          q = a[pe], a.hasOwnProperty(pe) && q != null && !r.hasOwnProperty(pe) && Ue(e, t, pe, null, r, q);
        for (L in r)
          if (q = r[L], X = a[L], r.hasOwnProperty(L) && q !== X && (q != null || X != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(o(137, t));
                break;
              default:
                Ue(
                  e,
                  t,
                  L,
                  q,
                  r,
                  X
                );
            }
        return;
      default:
        if (gs(t)) {
          for (var Le in a)
            q = a[Le], a.hasOwnProperty(Le) && q !== void 0 && !r.hasOwnProperty(Le) && nf(
              e,
              t,
              Le,
              void 0,
              r,
              q
            );
          for (Z in r)
            q = r[Z], X = a[Z], !r.hasOwnProperty(Z) || q === X || q === void 0 && X === void 0 || nf(
              e,
              t,
              Z,
              q,
              r,
              X
            );
          return;
        }
    }
    for (var k in a)
      q = a[k], a.hasOwnProperty(k) && q != null && !r.hasOwnProperty(k) && Ue(e, t, k, null, r, q);
    for (F in r)
      q = r[F], X = a[F], !r.hasOwnProperty(F) || q === X || q == null && X == null || Ue(e, t, F, q, r, X);
  }
  function og(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function v1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), r = 0; r < a.length; r++) {
        var u = a[r], c = u.transferSize, m = u.initiatorType, S = u.duration;
        if (c && S && og(m)) {
          for (m = 0, S = u.responseEnd, r += 1; r < a.length; r++) {
            var A = a[r], L = A.startTime;
            if (L > S) break;
            var Z = A.transferSize, F = A.initiatorType;
            Z && og(F) && (A = A.responseEnd, m += Z * (A < S ? 1 : (S - L) / (A - L)));
          }
          if (--r, t += 8 * (c + m) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var af = null, lf = null;
  function au(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ug(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function sg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function rf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var of = null;
  function b1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === of ? !1 : (of = e, !0) : (of = null, !1);
  }
  var cg = typeof setTimeout == "function" ? setTimeout : void 0, S1 = typeof clearTimeout == "function" ? clearTimeout : void 0, fg = typeof Promise == "function" ? Promise : void 0, x1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof fg < "u" ? function(e) {
    return fg.resolve(null).then(e).catch(C1);
  } : cg;
  function C1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ja(e) {
    return e === "head";
  }
  function dg(e, t) {
    var a = t, r = 0;
    do {
      var u = a.nextSibling;
      if (e.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (r === 0) {
            e.removeChild(u), or(t);
            return;
          }
          r--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          r++;
        else if (a === "html")
          pi(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, pi(a);
          for (var c = a.firstChild; c; ) {
            var m = c.nextSibling, S = c.nodeName;
            c[Dr] || S === "SCRIPT" || S === "STYLE" || S === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = m;
          }
        } else
          a === "body" && pi(e.ownerDocument.body);
      a = u;
    } while (a);
    or(t);
  }
  function pg(e, t) {
    var a = e;
    e = 0;
    do {
      var r = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), r && r.nodeType === 8)
        if (a = r.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = r;
    } while (a);
  }
  function uf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          uf(a), ds(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function E1(e, t, a, r) {
    for (; e.nodeType === 1; ) {
      var u = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (r) {
        if (!e[Dr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = yn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function T1(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = yn(e.nextSibling), e === null)) return null;
    return e;
  }
  function hg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = yn(e.nextSibling), e === null)) return null;
    return e;
  }
  function sf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function cf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function R1(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var r = function() {
        t(), a.removeEventListener("DOMContentLoaded", r);
      };
      a.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
    }
  }
  function yn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var ff = null;
  function mg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return yn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function gg(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function yg(e, t, a) {
    switch (t = au(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function pi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ds(e);
  }
  var vn = /* @__PURE__ */ new Map(), vg = /* @__PURE__ */ new Set();
  function lu(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var sa = K.d;
  K.d = {
    f: A1,
    r: M1,
    D: O1,
    C: z1,
    L: w1,
    m: D1,
    X: N1,
    S: _1,
    M: B1
  };
  function A1() {
    var e = sa.f(), t = Jo();
    return e || t;
  }
  function M1(e) {
    var t = Al(e);
    t !== null && t.tag === 5 && t.type === "form" ? $h(t) : sa.r(e);
  }
  var lr = typeof document > "u" ? null : document;
  function bg(e, t, a) {
    var r = lr;
    if (r && typeof t == "string" && t) {
      var u = cn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), vg.has(u) || (vg.add(u), e = { rel: e, crossOrigin: a, href: t }, r.querySelector(u) === null && (t = r.createElement("link"), Mt(t, "link", e), bt(t), r.head.appendChild(t)));
    }
  }
  function O1(e) {
    sa.D(e), bg("dns-prefetch", e, null);
  }
  function z1(e, t) {
    sa.C(e, t), bg("preconnect", e, t);
  }
  function w1(e, t, a) {
    sa.L(e, t, a);
    var r = lr;
    if (r && e && t) {
      var u = 'link[rel="preload"][as="' + cn(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + cn(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + cn(
        a.imageSizes
      ) + '"]')) : u += '[href="' + cn(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = rr(e);
          break;
        case "script":
          c = ir(e);
      }
      vn.has(c) || (e = b(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), vn.set(c, e), r.querySelector(u) !== null || t === "style" && r.querySelector(hi(c)) || t === "script" && r.querySelector(mi(c)) || (t = r.createElement("link"), Mt(t, "link", e), bt(t), r.head.appendChild(t)));
    }
  }
  function D1(e, t) {
    sa.m(e, t);
    var a = lr;
    if (a && e) {
      var r = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + cn(r) + '"][href="' + cn(e) + '"]', c = u;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = ir(e);
      }
      if (!vn.has(c) && (e = b({ rel: "modulepreload", href: e }, t), vn.set(c, e), a.querySelector(u) === null)) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(mi(c)))
              return;
        }
        r = a.createElement("link"), Mt(r, "link", e), bt(r), a.head.appendChild(r);
      }
    }
  }
  function _1(e, t, a) {
    sa.S(e, t, a);
    var r = lr;
    if (r && e) {
      var u = Ml(r).hoistableStyles, c = rr(e);
      t = t || "default";
      var m = u.get(c);
      if (!m) {
        var S = { loading: 0, preload: null };
        if (m = r.querySelector(
          hi(c)
        ))
          S.loading = 5;
        else {
          e = b(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = vn.get(c)) && df(e, a);
          var A = m = r.createElement("link");
          bt(A), Mt(A, "link", e), A._p = new Promise(function(L, Z) {
            A.onload = L, A.onerror = Z;
          }), A.addEventListener("load", function() {
            S.loading |= 1;
          }), A.addEventListener("error", function() {
            S.loading |= 2;
          }), S.loading |= 4, ru(m, t, r);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: S
        }, u.set(c, m);
      }
    }
  }
  function N1(e, t) {
    sa.X(e, t);
    var a = lr;
    if (a && e) {
      var r = Ml(a).hoistableScripts, u = ir(e), c = r.get(u);
      c || (c = a.querySelector(mi(u)), c || (e = b({ src: e, async: !0 }, t), (t = vn.get(u)) && pf(e, t), c = a.createElement("script"), bt(c), Mt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, r.set(u, c));
    }
  }
  function B1(e, t) {
    sa.M(e, t);
    var a = lr;
    if (a && e) {
      var r = Ml(a).hoistableScripts, u = ir(e), c = r.get(u);
      c || (c = a.querySelector(mi(u)), c || (e = b({ src: e, async: !0, type: "module" }, t), (t = vn.get(u)) && pf(e, t), c = a.createElement("script"), bt(c), Mt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, r.set(u, c));
    }
  }
  function Sg(e, t, a, r) {
    var u = (u = he.current) ? lu(u) : null;
    if (!u) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = rr(a.href), a = Ml(
          u
        ).hoistableStyles, r = a.get(t), r || (r = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = rr(a.href);
          var c = Ml(
            u
          ).hoistableStyles, m = c.get(e);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, m), (c = u.querySelector(
            hi(e)
          )) && !c._p && (m.instance = c, m.state.loading = 5), vn.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, vn.set(e, a), c || $1(
            u,
            e,
            a,
            m.state
          ))), t && r === null)
            throw Error(o(528, ""));
          return m;
        }
        if (t && r !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = ir(a), a = Ml(
          u
        ).hoistableScripts, r = a.get(t), r || (r = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function rr(e) {
    return 'href="' + cn(e) + '"';
  }
  function hi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function xg(e) {
    return b({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function $1(e, t, a, r) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
      return r.loading |= 1;
    }), t.addEventListener("error", function() {
      return r.loading |= 2;
    }), Mt(t, "link", a), bt(t), e.head.appendChild(t));
  }
  function ir(e) {
    return '[src="' + cn(e) + '"]';
  }
  function mi(e) {
    return "script[async]" + e;
  }
  function Cg(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var r = e.querySelector(
            'style[data-href~="' + cn(a.href) + '"]'
          );
          if (r)
            return t.instance = r, bt(r), r;
          var u = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return r = (e.ownerDocument || e).createElement(
            "style"
          ), bt(r), Mt(r, "style", u), ru(r, a.precedence, e), t.instance = r;
        case "stylesheet":
          u = rr(a.href);
          var c = e.querySelector(
            hi(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, bt(c), c;
          r = xg(a), (u = vn.get(u)) && df(r, u), c = (e.ownerDocument || e).createElement("link"), bt(c);
          var m = c;
          return m._p = new Promise(function(S, A) {
            m.onload = S, m.onerror = A;
          }), Mt(c, "link", r), t.state.loading |= 4, ru(c, a.precedence, e), t.instance = c;
        case "script":
          return c = ir(a.src), (u = e.querySelector(
            mi(c)
          )) ? (t.instance = u, bt(u), u) : (r = a, (u = vn.get(c)) && (r = b({}, a), pf(r, u)), e = e.ownerDocument || e, u = e.createElement("script"), bt(u), Mt(u, "link", r), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (r = t.instance, t.state.loading |= 4, ru(r, a.precedence, e));
    return t.instance;
  }
  function ru(e, t, a) {
    for (var r = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = r.length ? r[r.length - 1] : null, c = u, m = 0; m < r.length; m++) {
      var S = r[m];
      if (S.dataset.precedence === t) c = S;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function df(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function pf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var iu = null;
  function Eg(e, t, a) {
    if (iu === null) {
      var r = /* @__PURE__ */ new Map(), u = iu = /* @__PURE__ */ new Map();
      u.set(a, r);
    } else
      u = iu, r = u.get(a), r || (r = /* @__PURE__ */ new Map(), u.set(a, r));
    if (r.has(e)) return r;
    for (r.set(e, null), a = a.getElementsByTagName(e), u = 0; u < a.length; u++) {
      var c = a[u];
      if (!(c[Dr] || c[Et] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = c.getAttribute(t) || "";
        m = e + m;
        var S = r.get(m);
        S ? S.push(c) : r.set(m, [c]);
      }
    }
    return r;
  }
  function Tg(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function j1(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Rg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function k1(e, t, a, r) {
    if (a.type === "stylesheet" && (typeof r.media != "string" || matchMedia(r.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = rr(r.href), c = t.querySelector(
          hi(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ou.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = c, bt(c);
          return;
        }
        c = t.ownerDocument || t, r = xg(r), (u = vn.get(u)) && df(r, u), c = c.createElement("link"), bt(c);
        var m = c;
        m._p = new Promise(function(S, A) {
          m.onload = S, m.onerror = A;
        }), Mt(c, "link", r), a.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = ou.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var hf = 0;
  function U1(e, t) {
    return e.stylesheets && e.count === 0 && su(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var r = setTimeout(function() {
        if (e.stylesheets && su(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && hf === 0 && (hf = 62500 * v1());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && su(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > hf ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(r), clearTimeout(u);
      };
    } : null;
  }
  function ou() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) su(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var uu = null;
  function su(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, uu = /* @__PURE__ */ new Map(), t.forEach(L1, e), uu = null, ou.call(e));
  }
  function L1(e, t) {
    if (!(t.state.loading & 4)) {
      var a = uu.get(e);
      if (a) var r = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), uu.set(e, a);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var m = u[c];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (a.set(m.dataset.precedence, m), r = m);
        }
        r && a.set(null, r);
      }
      u = t.instance, m = u.getAttribute("data-precedence"), c = a.get(m) || r, c === r && a.set(null, u), a.set(m, u), this.count++, r = ou.bind(this), u.addEventListener("load", r), u.addEventListener("error", r), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var gi = {
    $$typeof: N,
    Provider: null,
    Consumer: null,
    _currentValue: ne,
    _currentValue2: ne,
    _threadCount: 0
  };
  function H1(e, t, a, r, u, c, m, S, A) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = us(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = us(0), this.hiddenUpdates = us(null), this.identifierPrefix = r, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = A, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ag(e, t, a, r, u, c, m, S, A, L, Z, F) {
    return e = new H1(
      e,
      t,
      a,
      m,
      A,
      L,
      Z,
      F,
      S
    ), t = 1, c === !0 && (t |= 24), c = Wt(3, null, null, t), e.current = c, c.stateNode = e, t = Qs(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: r,
      isDehydrated: a,
      cache: t
    }, Ps(c), e;
  }
  function Mg(e) {
    return e ? (e = kl, e) : kl;
  }
  function Og(e, t, a, r, u, c) {
    u = Mg(u), r.context === null ? r.context = u : r.pendingContext = u, r = Ra(t), r.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (r.callback = c), a = Aa(e, r, t), a !== null && (Xt(a, e, t), Zr(a, e, t));
  }
  function zg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function mf(e, t) {
    zg(e, t), (e = e.alternate) && zg(e, t);
  }
  function wg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = al(e, 67108864);
      t !== null && Xt(t, e, 67108864), mf(e, 67108864);
    }
  }
  function Dg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ln();
      t = ss(t);
      var a = al(e, t);
      a !== null && Xt(a, e, t), mf(e, t);
    }
  }
  var cu = !0;
  function Y1(e, t, a, r) {
    var u = z.T;
    z.T = null;
    var c = K.p;
    try {
      K.p = 2, gf(e, t, a, r);
    } finally {
      K.p = c, z.T = u;
    }
  }
  function q1(e, t, a, r) {
    var u = z.T;
    z.T = null;
    var c = K.p;
    try {
      K.p = 8, gf(e, t, a, r);
    } finally {
      K.p = c, z.T = u;
    }
  }
  function gf(e, t, a, r) {
    if (cu) {
      var u = yf(r);
      if (u === null)
        tf(
          e,
          t,
          r,
          fu,
          a
        ), Ng(e, r);
      else if (G1(
        u,
        e,
        t,
        a,
        r
      ))
        r.stopPropagation();
      else if (Ng(e, r), t & 4 && -1 < V1.indexOf(e)) {
        for (; u !== null; ) {
          var c = Al(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var m = Fa(c.pendingLanes);
                  if (m !== 0) {
                    var S = c;
                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; m; ) {
                      var A = 1 << 31 - It(m);
                      S.entanglements[1] |= A, m &= ~A;
                    }
                    $n(c), (De & 6) === 0 && (Ko = zt() + 500, ci(0));
                  }
                }
                break;
              case 31:
              case 13:
                S = al(c, 2), S !== null && Xt(S, c, 2), Jo(), mf(c, 2);
            }
          if (c = yf(r), c === null && tf(
            e,
            t,
            r,
            fu,
            a
          ), c === u) break;
          u = c;
        }
        u !== null && r.stopPropagation();
      } else
        tf(
          e,
          t,
          r,
          null,
          a
        );
    }
  }
  function yf(e) {
    return e = vs(e), vf(e);
  }
  var fu = null;
  function vf(e) {
    if (fu = null, e = Rl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return fu = e, null;
  }
  function _g(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Wi()) {
          case Mr:
            return 2;
          case Or:
            return 8;
          case ot:
          case wt:
            return 32;
          case Dt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bf = !1, ka = null, Ua = null, La = null, yi = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), Ha = [], V1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ng(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ka = null;
        break;
      case "dragenter":
      case "dragleave":
        Ua = null;
        break;
      case "mouseover":
      case "mouseout":
        La = null;
        break;
      case "pointerover":
      case "pointerout":
        yi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vi.delete(t.pointerId);
    }
  }
  function bi(e, t, a, r, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: r,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Al(t), t !== null && wg(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function G1(e, t, a, r, u) {
    switch (t) {
      case "focusin":
        return ka = bi(
          ka,
          e,
          t,
          a,
          r,
          u
        ), !0;
      case "dragenter":
        return Ua = bi(
          Ua,
          e,
          t,
          a,
          r,
          u
        ), !0;
      case "mouseover":
        return La = bi(
          La,
          e,
          t,
          a,
          r,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return yi.set(
          c,
          bi(
            yi.get(c) || null,
            e,
            t,
            a,
            r,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, vi.set(
          c,
          bi(
            vi.get(c) || null,
            e,
            t,
            a,
            r,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Bg(e) {
    var t = Rl(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Zd(e.priority, function() {
              Dg(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, Zd(e.priority, function() {
              Dg(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function du(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = yf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var r = new a.constructor(
          a.type,
          a
        );
        ys = r, a.target.dispatchEvent(r), ys = null;
      } else
        return t = Al(a), t !== null && wg(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function $g(e, t, a) {
    du(e) && a.delete(t);
  }
  function X1() {
    bf = !1, ka !== null && du(ka) && (ka = null), Ua !== null && du(Ua) && (Ua = null), La !== null && du(La) && (La = null), yi.forEach($g), vi.forEach($g);
  }
  function pu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, bf || (bf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      X1
    )));
  }
  var hu = null;
  function jg(e) {
    hu !== e && (hu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        hu === e && (hu = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], r = e[t + 1], u = e[t + 2];
          if (typeof r != "function") {
            if (vf(r || a) === null)
              continue;
            break;
          }
          var c = Al(a);
          c !== null && (e.splice(t, 3), t -= 3, gc(
            c,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: r
            },
            r,
            u
          ));
        }
      }
    ));
  }
  function or(e) {
    function t(A) {
      return pu(A, e);
    }
    ka !== null && pu(ka, e), Ua !== null && pu(Ua, e), La !== null && pu(La, e), yi.forEach(t), vi.forEach(t);
    for (var a = 0; a < Ha.length; a++) {
      var r = Ha[a];
      r.blockedOn === e && (r.blockedOn = null);
    }
    for (; 0 < Ha.length && (a = Ha[0], a.blockedOn === null); )
      Bg(a), a.blockedOn === null && Ha.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (r = 0; r < a.length; r += 3) {
        var u = a[r], c = a[r + 1], m = u[Lt] || null;
        if (typeof c == "function")
          m || jg(a);
        else if (m) {
          var S = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, m = c[Lt] || null)
              S = m.formAction;
            else if (vf(u) !== null) continue;
          } else S = m.action;
          typeof S == "function" ? a[r + 1] = S : (a.splice(r, 3), r -= 3), jg(a);
        }
      }
  }
  function kg() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(m) {
            return u = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), r || setTimeout(a, 20);
    }
    function a() {
      if (!r && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var r = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Sf(e) {
    this._internalRoot = e;
  }
  mu.prototype.render = Sf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var a = t.current, r = ln();
    Og(a, r, e, t, null, null);
  }, mu.prototype.unmount = Sf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Og(e.current, 2, null, e, null, null), Jo(), t[Tl] = null;
    }
  };
  function mu(e) {
    this._internalRoot = e;
  }
  mu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Kd();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ha.length && t !== 0 && t < Ha[a].priority; a++) ;
      Ha.splice(a, 0, e), a === 0 && Bg(e);
    }
  };
  var Ug = l.version;
  if (Ug !== "19.2.8")
    throw Error(
      o(
        527,
        Ug,
        "19.2.8"
      )
    );
  K.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = g(t), e = e !== null ? y(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Q1 = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gu.isDisabled && gu.supportsFiber)
      try {
        $t = gu.inject(
          Q1
        ), Pt = gu;
      } catch {
      }
  }
  return Ri.createRoot = function(e, t) {
    if (!s(e)) throw Error(o(299));
    var a = !1, r = "", u = Xh, c = Qh, m = Kh;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = Ag(
      e,
      1,
      !1,
      null,
      null,
      a,
      r,
      null,
      u,
      c,
      m,
      kg
    ), e[Tl] = t.current, ef(e), new Sf(t);
  }, Ri.hydrateRoot = function(e, t, a) {
    if (!s(e)) throw Error(o(299));
    var r = !1, u = "", c = Xh, m = Qh, S = Kh, A = null;
    return a != null && (a.unstable_strictMode === !0 && (r = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (m = a.onCaughtError), a.onRecoverableError !== void 0 && (S = a.onRecoverableError), a.formState !== void 0 && (A = a.formState)), t = Ag(
      e,
      1,
      !0,
      t,
      a ?? null,
      r,
      u,
      A,
      c,
      m,
      S,
      kg
    ), t.context = Mg(null), a = t.current, r = ln(), r = ss(r), u = Ra(r), u.callback = null, Aa(a, u, r), a = r, t.current.lanes = a, wr(t, a), $n(t), e[Tl] = t.current, ef(e), new mu(t);
  }, Ri.version = "19.2.8", Ri;
}
var e0;
function lA() {
  if (e0) return Vf.exports;
  e0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), Vf.exports = aA(), Vf.exports;
}
var rA = lA();
const iA = /* @__PURE__ */ sd(rA), oA = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"
}), "Add"), t0 = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"
}), "FilterList"), uA = Vn([/* @__PURE__ */ j.jsx("path", {
  d: "M15.5 5H11l5 7-5 7h4.5l5-7z"
}, "0"), /* @__PURE__ */ j.jsx("path", {
  d: "M8.5 5H4l5 7-5 7h4.5l5-7z"
}, "1")], "DoubleArrow"), sA = Vn(/* @__PURE__ */ j.jsx("path", {
  d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), "Close");
function Yu() {
  return Yu = Object.assign ? Object.assign.bind() : function(n) {
    for (var l = 1; l < arguments.length; l++) {
      var i = arguments[l];
      for (var o in i) ({}).hasOwnProperty.call(i, o) && (n[o] = i[o]);
    }
    return n;
  }, Yu.apply(null, arguments);
}
const cA = { default: { palette: { mode: "light" }, typography: {}, shape: { borderRadius: 12 } }, light: { components: { MuiTableRow: { styleOverrides: { head: { background: "#EEEEEE" } } } }, palette: { primary: { main: "#F05F40" }, secondary: { main: "#40f0bb" }, mode: "light", background: { default: "#F5F5F5", cardContainer: "#fafafa" }, customShadow: "0px 6px 9px 0px #00000014" }, typography: {}, shape: { borderRadius: 12 } }, dark: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#303030", paper: "#424242", cardContainer: "#424242" }, customShadow: "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)" }, typography: {}, shape: { borderRadius: 12 } }, lightsOut: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#000", paper: "#000", cardContainer: "#000" } }, shadows: Array(25).fill("0px 4px 12px #888888"), typography: {}, shape: { borderRadius: 12 } } };
let Qf = null;
function n0(n, l, i, o, s) {
  const f = document.getElementById("root");
  Qf || (Qf = iA.createRoot(f));
  const d = location.pathname.indexOf(l) < 0 ? "" : location.pathname.slice(0, location.pathname.indexOf(l));
  Qf.render(fe.createElement(n, { baseURL: l, basename: d, searchData: i, UIOptions: o, deployedBackendURL: s }));
}
function fA(n, l, i) {
  window.onmessage = function(f) {
    if (f.data.type === "dataRefresh") {
      const d = f.data.searchData && f.data.searchData[0];
      n0(n, l, d, f.data.UIOptions, i);
    }
  }, n0(n, l, {}, {}, i);
  const o = new ResizeObserver((f) => {
    if (f.length > 0) {
      const d = f[0].target.clientHeight;
      window.parent.postMessage({ type: "resizeIframe", height: d }, "*");
    }
  }), s = document.getElementById("root");
  s && o.observe(s);
}
const dA = xe(hR)(({ theme: n }) => ({ zIndex: "5", position: "fixed", bottom: 58, right: 10, opacity: 0.8, width: "48px", height: "48px", [n.breakpoints.up("lg")]: { bottom: 58, right: "calc(100% - 1140px)" } })), a0 = xe("div")(({ theme: n }) => ({ display: "flex", justifyContent: "space-evenly", cursor: "pointer", position: "sticky", bottom: 0, backgroundColor: n.palette.background.default, zIndex: 1e3 }));
var pA = x.memo((n) => {
  var N;
  const { isMdUp: l } = n, [i, o] = x.useState(l), [s, f] = x.useState(!1);
  x.useEffect(() => {
    o(l);
  }, [l]);
  const { menu: d, componentFullWidth: p, fullHeight: h, applyBtnMdUp: g, applyBtnMdUpOnClick: y, applyBtnSmDown: b, applyBtnSmDownOnClick: E, filters: R, noOfFilters: T, preventAutoClose: C } = n.secondaryMenu, M = () => {
    o(!i), f(!s);
  }, _ = (B) => {
    M(), B();
  }, V = () => {
    M();
  };
  return x.useEffect(() => {
    var B;
    if ((B = n.secondaryMenu) != null && B.menu && document.getElementById("secondaryMenu")) {
      const w = document.getElementById("secondaryMenu").clientHeight > window.innerHeight;
      n.setHeightOverflow(w);
    }
  }, [(N = n.secondaryMenu) == null ? void 0 : N.menu]), fe.createElement(fe.Fragment, null, !i && fe.createElement(dA, { onClick: M, color: "primary", className: p ? "fabButtonClose" : "fabButton" }, R ? T ? fe.createElement(hT, { badgeContent: T, color: "primary" }, fe.createElement(t0, null)) : fe.createElement(t0, null) : fe.createElement(oA, null)), l && i && fe.createElement(Yy, { variant: "persistent", anchor: "right", open: i, PaperProps: { elevation: 1, id: "secondaryMenu", sx: { boxSizing: "border-box", paddingTop: "4px", width: i ? "100%" : 0, position: "static", height: h ? "inherit" : "auto" } } }, d, g && y ? fe.createElement(a0, null, fe.createElement(Cu, { variant: "outlined", sx: { width: "50%" }, color: "primary", onClick: V }, "Close"), fe.createElement(Cu, { variant: "contained", sx: { width: "50%" }, color: "primary", onClick: () => _(y) }, "Apply")) : fe.createElement(ht, { sx: { display: "flex", padding: "16px", cursor: "pointer" }, onClick: M }, fe.createElement(Ke, { variant: "caption" }, "Hide Menu"), fe.createElement(uA, { sx: { color: "grey", width: 16, height: 20 } }))), !l && fe.createElement(Yy, { anchor: "right", open: s, onClose: M, PaperProps: { sx: { width: "80%" } } }, fe.createElement("div", { tabIndex: 0, role: "button", onClick: b && E || C ? void 0 : M, onKeyDown: b && E || C ? void 0 : M }, C && fe.createElement(ht, { sx: { display: "flex", justifyContent: "flex-start", padding: "10px" } }, fe.createElement(av, { onClick: M, edge: "end", "aria-label": "close", size: "large" }, fe.createElement(sA, null))), d, b && E && fe.createElement(a0, null, fe.createElement(Cu, { variant: "outlined", color: "primary", style: { width: "50%" }, onClick: V }, "Close"), fe.createElement(Cu, { variant: "contained", color: "primary", style: { width: "50%" }, onClick: () => _(E) }, "Apply")))));
});
const hA = ({ secondaryMenuProps: n, isMdUp: l }) => {
  const [i, o] = x.useState(!1), [s, f] = x.useState({ scrollPos: 0, top: 0 }), d = x.useRef(null);
  return x.useEffect(() => {
    const p = () => {
      var y;
      const h = (y = d == null ? void 0 : d.current) == null ? void 0 : y.offsetHeight, g = window.innerHeight;
      f((b) => {
        const E = b.scrollPos - window.scrollY;
        let R = b.top + E;
        return R > 0 && (R = 0), R < g - h && (R = g - h), { top: R, scrollPos: window.scrollY };
      });
    };
    return window.addEventListener("scroll", p), () => {
      window.removeEventListener("scroll", p);
    };
  }, []), n && n !== "" && n.menu !== "" ? fe.createElement("div", { ref: d, style: { position: "sticky", top: 0, bottom: "auto", display: "flex", flexDirection: "column", top: i ? s == null ? void 0 : s.top : 0, width: l ? "240px" : 0, height: "100%" } }, fe.createElement(pA, { setHeightOverflow: o, secondaryMenu: n, isMdUp: l })) : null;
}, l0 = (n) => ({ MuiCard: { styleOverrides: { root: ({ theme: l }) => {
  var i, o;
  return { backgroundColor: l.palette.mode === "dark" ? ((o = (i = n.palette) == null ? void 0 : i.background) == null ? void 0 : o.cardContainer) || "#424242" : void 0, backgroundImage: "none" };
} } }, MuiPaper: { styleOverrides: { root: ({ theme: l }) => {
  var i, o;
  return { backgroundColor: l.palette.mode === "dark" ? ((o = (i = n.palette) == null ? void 0 : i.background) == null ? void 0 : o.paper) || "#424242" : void 0, backgroundImage: "none" };
} } } });
class mA extends x.Component {
  constructor(l) {
    super(l), this.state = { themeName: l.themeName || "light" }, this.themeSource = l.theme || cA;
    const i = this.themeSource[this.state.themeName];
    this.theme = Li({ ...xy(i), components: { ...l0(i) } });
  }
  componentDidUpdate(l) {
    if (this.props.themeName !== l.themeName) {
      const i = this.themeSource[this.props.themeName];
      this.theme = Li({ ...xy(i), components: { ...l0(i) } }), this.setState({ themeName: this.props.themeName });
    }
  }
  render() {
    return fe.createElement(WS, { injectFirst: !0 }, fe.createElement(VC, { theme: this.theme }, this.props.children));
  }
}
const r0 = (n) => {
  var N, B;
  const l = x.useRef(!1), i = Tv(), o = Xn(), s = ha(), f = mR(s.breakpoints.up("md")), [d, p] = x.useState(null), { format: h, UIOptions: g, searchData: y, baseURL: b = "", basename: E = "" } = n, R = h === "fullscreen", T = E + b, { componentStyles: C, ...M } = g || {};
  let _ = { setWebsearchHeader: (w) => {
    window.parent.postMessage({ type: "setWebsearchHeader", header: w }, "*");
  }, secondaryMenu: (w) => {
    p(w);
  }, searchQuery: (w) => {
    window.parent.postMessage({ type: "searchQuery", query: w }, "*");
  }, switchFullScreen: (w = !0, G = !1) => {
    window.parent.postMessage({ type: "switchFullScreen", fullScreen: w, navigatedViaRoute: G }, "*");
  }, componentLoaded: () => {
    window.parent.postMessage({ type: "componentLoaded" });
  }, loadAiGeneratedResponse: (w) => new Promise((G, Y) => {
    const W = Date.now();
    window.addEventListener("message", function ee(v) {
      var $, H;
      (($ = v.data) == null ? void 0 : $.type) === "loadAiGeneratedResponseResult" && ((H = v.data) == null ? void 0 : H.requestId) === W && (window.removeEventListener("message", ee), v.data.error ? Y(new Error(v.data.error)) : G(v.data.response));
    }), window.parent.postMessage({ type: "loadAiGeneratedResponse", payload: w, requestId: W }, "*");
  }), unload: (w = "") => {
    window.parent.postMessage({ type: "unload", message: w });
  } };
  x.useEffect(() => {
    if (!R) return;
    const w = (G) => {
      G.key !== "/" && G.code !== "Slash" || window.parent.postMessage({ type: "searchShortcutPressed", event: { key: G.key, code: G.code } }, "*");
    };
    return document.addEventListener("keydown", w), () => {
      document.removeEventListener("keydown", w);
    };
  }, [R]), x.useEffect(() => {
    if (n.searchData && n.searchData.componentPath) {
      const w = n.searchData.componentPath, G = w.startsWith(T) ? w.substring(T.length) : w;
      i(G, { replace: !0 });
    }
  }, [(N = n == null ? void 0 : n.searchData) == null ? void 0 : N.componentPath]), x.useEffect(() => {
    const w = T + o.pathname + o.search;
    o.pathname, o.search, l.current ? w && (!n.searchData || !n.searchData.componentPath || n.searchData && n.searchData.componentPath && w !== n.searchData.componentPath) && window.parent.postMessage({ type: "updateComponentPath", componentPath: w }, "*") : l.current = !0;
  }, [o == null ? void 0 : o.pathname, o == null ? void 0 : o.search]);
  const V = y && typeof y == "object" && "componentPath" in y ? (({ componentPath: w, ...G }) => Object.keys(G).length > 0 ? G : {})(y) : y;
  return fe.createElement("div", { style: { display: "flex", position: "relative", flexDirection: "row", width: "100%" } }, fe.createElement("div", { style: { width: f && R && d && d.menu !== "" ? "calc(100% - 400px)" : "100%", maxWidth: f && R && d && d.menu !== "" ? "966px" : "1160px", margin: f && R && ((B = g == null ? void 0 : g.componentStyles) == null ? void 0 : B.margin) || "" } }, fe.createElement(n.comp, Yu({}, n, { UIOptions: M, searchData: V, messageHandlers: _ }))), R ? ((w, G) => fe.createElement(hA, { secondaryMenuProps: w, isMdUp: G }))(d, f) : null);
}, gA = (n) => {
  const l = (i) => {
    let { quickPanel: o, basename: s, searchData: f, UIOptions: d, ...p } = i ? { ...i } : {};
    o = o || !0, s = s || "", p.search = p.search || ((y) => console.log("New query = ", y));
    const h = f && (typeof f == "object" || Array.isArray(f) && f.length > 0);
    let g = !0;
    try {
      g = window.self !== window.top;
    } catch {
      g = !0;
    }
    return fe.createElement(x.Fragment, null, h || d && d.sandbox || !g ? i.match ? fe.createElement(r0, i) : fe.createElement(X5, { basename: s + i.baseURL }, fe.createElement(mA, { themeName: d && d.themeName, theme: d && d.theme }, fe.createElement(x5, null, fe.createElement(Ov, { path: "*", element: fe.createElement(r0, Yu({}, i, { comp: n, quickPanel: o, format: d.format })) })))) : fe.createElement(fe.Fragment, null), !h && d && d.sandbox ? fe.createElement("div", { style: { position: "fixed", top: 0, width: "100%", display: "flex", justifyContent: "center", backgroundColor: "red", color: "white" } }, fe.createElement("h6", { style: { margin: "5px" } }, " No search data received. Component will not be loaded... ")) : fe.createElement(fe.Fragment, null));
  };
  return l.initHD = fA, l;
};
(function(n, l) {
  l === void 0 && (l = {});
  var i = l.insertAt;
  if (typeof document < "u") {
    var o = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
    s.type = "text/css", i === "top" && o.firstChild ? o.insertBefore(s, o.firstChild) : o.appendChild(s), s.styleSheet ? s.styleSheet.cssText = n : s.appendChild(document.createTextNode(n));
  }
})(`/* placeholder animations */
.imgComponentStyles_placeholder__GXJke {
    margin: 0 auto;
    width: 100%;
    height: 18px;
    border-radius: 8px;
    background-color: #eee;
}

@keyframes imgComponentStyles_placeHolderShimmer__5-fnD {
    0% {
        background-position: -468px 0
    }

    100% {
        background-position: 468px 0
    }
}

.imgComponentStyles_animated-background__vGXc6 {
    animation-duration: 1s;
    animation-fill-mode: forwards;
    animation-iteration-count: infinite;
    animation-name: imgComponentStyles_placeHolderShimmer__5-fnD;
    animation-timing-function: linear;
    background: darkgray;
    background: linear-gradient(to right, #eeeeee 15%, #b2b2b2 18%, #eeeeee 33%);
    background-size: 800px 104px;
    height: 100%;
    border-radius: 20px;
    position: relative;
}

/* blinking dot */
@keyframes imgComponentStyles_up-right__Y-xzl {
    0% {
        transform: scale(1);
        opacity: .25
    }

    50% {
        transform: scale (1, 5);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: .25;
    }
}

.imgComponentStyles_border__Lvjsc {
    border-radius: 50%;
    width: 8px;
    height: 8px;
    opacity: .25;
}

.imgComponentStyles_dot-animation__T9Onq {
    background-color: white;
    position: relative;
    top: -12px;
    left: 30px;
    -webkit-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -moz-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -o-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
}`);
const vA = gA(yR);
export {
  vA as default
};

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import { useState } from "react";
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
function Counter(props) {
  var $ = _c(10);
  var _useState = useState(0),
    _useState2 = _slicedToArray(_useState, 2),
    count = _useState2[0],
    setCount = _useState2[1];
  var t0;
  if ($[0] !== props.name) {
    t0 = /*#__PURE__*/_jsxs("h1", {
      children: ["Hello, ", props.name, "!"]
    });
    $[0] = props.name;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  var t1;
  if ($[2] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = /*#__PURE__*/_jsx("img", {
      className: "logo",
      alt: "logo",
      src: "https://livecodes.io/livecodes/assets/templates/react.svg"
    });
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  var t2;
  var t3;
  if ($[3] !== count) {
    t2 = /*#__PURE__*/_jsxs("p", {
      children: ["You clicked ", count, " times."]
    });
    t3 = /*#__PURE__*/_jsx("button", {
      onClick: function onClick() {
        return setCount(count + 1);
      },
      children: "Click me"
    });
    $[3] = count;
    $[4] = t2;
    $[5] = t3;
  } else {
    t2 = $[4];
    t3 = $[5];
  }
  var t4;
  if ($[6] !== t0 || $[7] !== t2 || $[8] !== t3) {
    t4 = /*#__PURE__*/_jsxs("div", {
      className: "container",
      children: [t0, t1, t2, t3]
    });
    $[6] = t0;
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
export default function App() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx(Counter, {
      name: "React"
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
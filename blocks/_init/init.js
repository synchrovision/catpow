(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // react-global:react
  var react_exports = {};
  __export(react_exports, {
    Fragment: () => Fragment,
    cloneElement: () => cloneElement,
    createContext: () => createContext,
    createElement: () => createElement,
    default: () => react_default,
    forwardRef: () => forwardRef,
    isValidElement: () => isValidElement,
    useCallback: () => useCallback,
    useContext: () => useContext,
    useEffect: () => useEffect,
    useLayoutEffect: () => useLayoutEffect,
    useMemo: () => useMemo,
    useReducer: () => useReducer,
    useRef: () => useRef,
    useState: () => useState,
    version: () => version
  });
  var react_default, version, useState, useEffect, useLayoutEffect, useRef, forwardRef, useMemo, useCallback, createContext, useContext, useReducer, createElement, cloneElement, isValidElement, Fragment;
  var init_react = __esm({
    "react-global:react"() {
      react_default = window.wp.element;
      version = "18.0.0";
      useState = wp.element.useState;
      useEffect = wp.element.useEffect;
      useLayoutEffect = wp.element.useLayoutEffect;
      useRef = wp.element.useRef;
      forwardRef = wp.element.forwardRef;
      useMemo = wp.element.useMemo;
      useCallback = wp.element.useCallback;
      createContext = wp.element.createContext;
      useContext = wp.element.useContext;
      useReducer = wp.element.useReducer;
      createElement = wp.element.createElement;
      cloneElement = wp.element.cloneElement;
      isValidElement = wp.element.isValidElement;
      Fragment = wp.element.Fragment;
    }
  });

  // node_modules/tslib/tslib.es6.js
  var tslib_es6_exports = {};
  __export(tslib_es6_exports, {
    __addDisposableResource: () => __addDisposableResource,
    __assign: () => __assign,
    __asyncDelegator: () => __asyncDelegator,
    __asyncGenerator: () => __asyncGenerator,
    __asyncValues: () => __asyncValues,
    __await: () => __await,
    __awaiter: () => __awaiter,
    __classPrivateFieldGet: () => __classPrivateFieldGet,
    __classPrivateFieldIn: () => __classPrivateFieldIn,
    __classPrivateFieldSet: () => __classPrivateFieldSet,
    __createBinding: () => __createBinding,
    __decorate: () => __decorate,
    __disposeResources: () => __disposeResources,
    __esDecorate: () => __esDecorate,
    __exportStar: () => __exportStar,
    __extends: () => __extends,
    __generator: () => __generator,
    __importDefault: () => __importDefault,
    __importStar: () => __importStar,
    __makeTemplateObject: () => __makeTemplateObject,
    __metadata: () => __metadata,
    __param: () => __param,
    __propKey: () => __propKey,
    __read: () => __read,
    __rest: () => __rest,
    __rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
    __runInitializers: () => __runInitializers,
    __setFunctionName: () => __setFunctionName,
    __spread: () => __spread,
    __spreadArray: () => __spreadArray,
    __spreadArrays: () => __spreadArrays,
    __values: () => __values,
    default: () => tslib_es6_default
  });
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __26() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__26.prototype = b.prototype, new __26());
  }
  function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  }
  function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r2 = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r2 = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r2 = (c < 3 ? d(r2) : c > 3 ? d(target, key, r2) : d(target, key)) || r2;
    return c > 3 && r2 && Object.defineProperty(target, key, r2), r2;
  }
  function __param(paramIndex, decorator) {
    return function(target, key) {
      decorator(target, key, paramIndex);
    };
  }
  function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) {
      if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
      return f;
    }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _2, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
      var context = {};
      for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
      for (var p in contextIn.access) context.access[p] = contextIn.access[p];
      context.addInitializer = function(f) {
        if (done) throw new TypeError("Cannot add initializers after decoration has completed");
        extraInitializers.push(accept(f || null));
      };
      var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
      if (kind === "accessor") {
        if (result === void 0) continue;
        if (result === null || typeof result !== "object") throw new TypeError("Object expected");
        if (_2 = accept(result.get)) descriptor.get = _2;
        if (_2 = accept(result.set)) descriptor.set = _2;
        if (_2 = accept(result.init)) initializers.unshift(_2);
      } else if (_2 = accept(result)) {
        if (kind === "field") initializers.unshift(_2);
        else descriptor[key] = _2;
      }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
  }
  function __runInitializers(thisArg, initializers, value2) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
      value2 = useValue ? initializers[i].call(thisArg, value2) : initializers[i].call(thisArg);
    }
    return useValue ? value2 : void 0;
  }
  function __propKey(x) {
    return typeof x === "symbol" ? x : "".concat(x);
  }
  function __setFunctionName(f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
  }
  function __metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
  }
  function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value2) {
      return value2 instanceof P ? value2 : new P(function(resolve) {
        resolve(value2);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value2) {
        try {
          step(generator.next(value2));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value2) {
        try {
          step(generator["throw"](value2));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  function __generator(thisArg, body) {
    var _2 = { label: 0, sent: function() {
      if (t[0] & 1) throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_2 = 0)), _2) try {
        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
        if (y = 0, t) op = [op[0] & 2, t.value];
        switch (op[0]) {
          case 0:
          case 1:
            t = op;
            break;
          case 4:
            _2.label++;
            return { value: op[1], done: false };
          case 5:
            _2.label++;
            y = op[1];
            op = [0];
            continue;
          case 7:
            op = _2.ops.pop();
            _2.trys.pop();
            continue;
          default:
            if (!(t = _2.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
              _2 = 0;
              continue;
            }
            if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
              _2.label = op[1];
              break;
            }
            if (op[0] === 6 && _2.label < t[1]) {
              _2.label = t[1];
              t = op;
              break;
            }
            if (t && _2.label < t[2]) {
              _2.label = t[2];
              _2.ops.push(op);
              break;
            }
            if (t[2]) _2.ops.pop();
            _2.trys.pop();
            continue;
        }
        op = body.call(thisArg, _2);
      } catch (e) {
        op = [6, e];
        y = 0;
      } finally {
        f = t = 0;
      }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  }
  function __exportStar(m, o) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
  }
  function __values(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
      next: function() {
        if (o && i >= o.length) o = void 0;
        return { value: o && o[i++], done: !o };
      }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }
  function __read(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r2, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r2 = i.next()).done) ar.push(r2.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r2 && !r2.done && (m = i["return"])) m.call(i);
      } finally {
        if (e) throw e.error;
      }
    }
    return ar;
  }
  function __spread() {
    for (var ar = [], i = 0; i < arguments.length; i++)
      ar = ar.concat(__read(arguments[i]));
    return ar;
  }
  function __spreadArrays() {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r2 = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
        r2[k] = a[j];
    return r2;
  }
  function __spreadArray(to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
        if (!ar) ar = Array.prototype.slice.call(from, 0, i);
        ar[i] = from[i];
      }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
  }
  function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
  }
  function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function awaitReturn(f) {
      return function(v) {
        return Promise.resolve(v).then(f, reject);
      };
    }
    function verb(n, f) {
      if (g[n]) {
        i[n] = function(v) {
          return new Promise(function(a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
        if (f) i[n] = f(i[n]);
      }
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r2) {
      r2.value instanceof __await ? Promise.resolve(r2.value.v).then(fulfill, reject) : settle(q[0][2], r2);
    }
    function fulfill(value2) {
      resume("next", value2);
    }
    function reject(value2) {
      resume("throw", value2);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
    }
  }
  function __asyncDelegator(o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function(e) {
      throw e;
    }), verb("return"), i[Symbol.iterator] = function() {
      return this;
    }, i;
    function verb(n, f) {
      i[n] = o[n] ? function(v) {
        return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v;
      } : f;
    }
  }
  function __asyncValues(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  }
  function __makeTemplateObject(cooked, raw) {
    if (Object.defineProperty) {
      Object.defineProperty(cooked, "raw", { value: raw });
    } else {
      cooked.raw = raw;
    }
    return cooked;
  }
  function __importStar(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
    }
    __setModuleDefault(result, mod);
    return result;
  }
  function __importDefault(mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  }
  function __classPrivateFieldGet(receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
  }
  function __classPrivateFieldSet(receiver, state, value2, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return kind === "a" ? f.call(receiver, value2) : f ? f.value = value2 : state.set(receiver, value2), value2;
  }
  function __classPrivateFieldIn(state, receiver) {
    if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
    return typeof state === "function" ? receiver === state : state.has(receiver);
  }
  function __addDisposableResource(env, value2, async) {
    if (value2 !== null && value2 !== void 0) {
      if (typeof value2 !== "object" && typeof value2 !== "function") throw new TypeError("Object expected.");
      var dispose, inner;
      if (async) {
        if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
        dispose = value2[Symbol.asyncDispose];
      }
      if (dispose === void 0) {
        if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
        dispose = value2[Symbol.dispose];
        if (async) inner = dispose;
      }
      if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
      if (inner) dispose = function() {
        try {
          inner.call(this);
        } catch (e) {
          return Promise.reject(e);
        }
      };
      env.stack.push({ value: value2, dispose, async });
    } else if (async) {
      env.stack.push({ async: true });
    }
    return value2;
  }
  function __disposeResources(env) {
    function fail(e) {
      env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
      env.hasError = true;
    }
    var r2, s = 0;
    function next() {
      while (r2 = env.stack.pop()) {
        try {
          if (!r2.async && s === 1) return s = 0, env.stack.push(r2), Promise.resolve().then(next);
          if (r2.dispose) {
            var result = r2.dispose.call(r2.value);
            if (r2.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
              fail(e);
              return next();
            });
          } else s |= 1;
        } catch (e) {
          fail(e);
        }
      }
      if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
      if (env.hasError) throw env.error;
    }
    return next();
  }
  function __rewriteRelativeImportExtension(path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
      return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
        return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
      });
    }
    return path;
  }
  var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
  var init_tslib_es6 = __esm({
    "node_modules/tslib/tslib.es6.js"() {
      extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      __assign = function() {
        __assign = Object.assign || function __assign2(t) {
          for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
        return __assign.apply(this, arguments);
      };
      __createBinding = Object.create ? function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
          desc = { enumerable: true, get: function() {
            return m[k];
          } };
        }
        Object.defineProperty(o, k2, desc);
      } : function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        o[k2] = m[k];
      };
      __setModuleDefault = Object.create ? function(o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      } : function(o, v) {
        o["default"] = v;
      };
      ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
      };
      tslib_es6_default = {
        __extends,
        __assign,
        __rest,
        __decorate,
        __param,
        __esDecorate,
        __runInitializers,
        __propKey,
        __setFunctionName,
        __metadata,
        __awaiter,
        __generator,
        __createBinding,
        __exportStar,
        __values,
        __read,
        __spread,
        __spreadArrays,
        __spreadArray,
        __await,
        __asyncGenerator,
        __asyncDelegator,
        __asyncValues,
        __makeTemplateObject,
        __importStar,
        __importDefault,
        __classPrivateFieldGet,
        __classPrivateFieldSet,
        __classPrivateFieldIn,
        __addDisposableResource,
        __disposeResources,
        __rewriteRelativeImportExtension
      };
    }
  });

  // node_modules/react-universal-interface/lib/render.js
  var require_render = __commonJS({
    "node_modules/react-universal-interface/lib/render.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var react_1 = (init_react(), __toCommonJS(react_exports));
      var isReact16Plus = parseInt(react_1.version.substr(0, react_1.version.indexOf("."))) > 15;
      var isFn = function(fn) {
        return typeof fn === "function";
      };
      var render2 = function(props, data) {
        var more = [];
        for (var _i = 2; _i < arguments.length; _i++) {
          more[_i - 2] = arguments[_i];
        }
        if (true) {
          if (typeof props !== "object") {
            throw new TypeError("renderChildren(props, data) first argument must be a props object.");
          }
          var children_1 = props.children, render_1 = props.render;
          if (isFn(children_1) && isFn(render_1)) {
            console.warn('Both "render" and "children" are specified for in a universal interface component. Children will be used.');
            console.trace();
          }
          if (typeof data !== "object") {
            console.warn("Universal component interface normally expects data to be an object, " + ('"' + typeof data + '" received.'));
            console.trace();
          }
        }
        var render3 = props.render, _a = props.children, children = _a === void 0 ? render3 : _a, component = props.component, _b = props.comp, comp = _b === void 0 ? component : _b;
        if (isFn(children))
          return children.apply(void 0, tslib_1.__spreadArrays([data], more));
        if (comp) {
          return react_1.createElement(comp, data);
        }
        if (children instanceof Array)
          return isReact16Plus ? children : react_1.createElement.apply(void 0, tslib_1.__spreadArrays(["div", null], children));
        if (children && children instanceof Object) {
          if (true) {
            if (!children.type || typeof children.type !== "string" && typeof children.type !== "function" && typeof children.type !== "symbol") {
              console.warn('Universal component interface received object as children, expected React element, but received unexpected React "type".');
              console.trace();
            }
            if (typeof children.type === "string")
              return children;
            return react_1.cloneElement(children, Object.assign({}, children.props, data));
          } else {
            if (typeof children.type === "string")
              return children;
            return react_1.cloneElement(children, Object.assign({}, children.props, data));
          }
        }
        return children || null;
      };
      exports.default = render2;
    }
  });

  // node_modules/react-universal-interface/lib/wrapInStatefulComponent.js
  var require_wrapInStatefulComponent = __commonJS({
    "node_modules/react-universal-interface/lib/wrapInStatefulComponent.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var React = tslib_1.__importStar((init_react(), __toCommonJS(react_exports)));
      var wrapInStatefulComponent = function(Comp) {
        var Decorated = function(_super) {
          tslib_1.__extends(class_1, _super);
          function class_1() {
            return _super !== null && _super.apply(this, arguments) || this;
          }
          class_1.prototype.render = function() {
            return Comp(this.props, this.context);
          };
          return class_1;
        }(React.Component);
        if (true) {
          Decorated.displayName = "Decorated(" + (Comp.displayName || Comp.name) + ")";
        }
        return Decorated;
      };
      exports.default = wrapInStatefulComponent;
    }
  });

  // node_modules/react-universal-interface/lib/addClassDecoratorSupport.js
  var require_addClassDecoratorSupport = __commonJS({
    "node_modules/react-universal-interface/lib/addClassDecoratorSupport.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var wrapInStatefulComponent_1 = tslib_1.__importDefault(require_wrapInStatefulComponent());
      var addClassDecoratorSupport = function(Comp) {
        var isSFC = !Comp.prototype;
        return !isSFC ? Comp : wrapInStatefulComponent_1.default(Comp);
      };
      exports.default = addClassDecoratorSupport;
    }
  });

  // node_modules/react-universal-interface/lib/createEnhancer.js
  var require_createEnhancer = __commonJS({
    "node_modules/react-universal-interface/lib/createEnhancer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.divWrapper = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var React = tslib_1.__importStar((init_react(), __toCommonJS(react_exports)));
      var addClassDecoratorSupport_1 = tslib_1.__importDefault(require_addClassDecoratorSupport());
      var h = React.createElement;
      var noWrap = function(Comp, propName, props, state) {
        var _a;
        return h(Comp, propName ? tslib_1.__assign((_a = {}, _a[propName] = state, _a), props) : tslib_1.__assign(tslib_1.__assign({}, state), props));
      };
      exports.divWrapper = function(Comp, propName, props, state) {
        return h("div", null, noWrap(Comp, propName, props, state));
      };
      var createEnhancer = function(Facc, prop, wrapper) {
        if (wrapper === void 0) {
          wrapper = noWrap;
        }
        var enhancer = function(Comp, propName, faccProps) {
          if (propName === void 0) {
            propName = prop;
          }
          if (faccProps === void 0) {
            faccProps = null;
          }
          var isClassDecoratorMethodCall = typeof Comp === "string";
          if (isClassDecoratorMethodCall) {
            return function(Klass) {
              return enhancer(Klass, Comp || prop, propName);
            };
          }
          var Enhanced = function(props) {
            return h(Facc, faccProps, function(state) {
              return wrapper(Comp, propName, props, state);
            });
          };
          if (true) {
            Enhanced.displayName = (Facc.displayName || Facc.name) + "(" + (Comp.displayName || Comp.name) + ")";
          }
          return isClassDecoratorMethodCall ? addClassDecoratorSupport_1.default(Enhanced) : Enhanced;
        };
        return enhancer;
      };
      exports.default = createEnhancer;
    }
  });

  // node_modules/react-universal-interface/lib/hookToRenderProp.js
  var require_hookToRenderProp = __commonJS({
    "node_modules/react-universal-interface/lib/hookToRenderProp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var render_1 = tslib_1.__importDefault(require_render());
      var defaultMapPropsToArgs = function(props) {
        return [props];
      };
      var hookToRenderProp = function(hook, mapPropsToArgs) {
        if (mapPropsToArgs === void 0) {
          mapPropsToArgs = defaultMapPropsToArgs;
        }
        return function(props) {
          return render_1.default(props, hook.apply(void 0, mapPropsToArgs(props)));
        };
      };
      exports.default = hookToRenderProp;
    }
  });

  // node_modules/react-universal-interface/lib/index.js
  var require_lib = __commonJS({
    "node_modules/react-universal-interface/lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.hookToRenderProp = exports.createEnhancer = exports.render = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var render_1 = tslib_1.__importDefault(require_render());
      exports.render = render_1.default;
      var createEnhancer_1 = tslib_1.__importDefault(require_createEnhancer());
      exports.createEnhancer = createEnhancer_1.default;
      var hookToRenderProp_1 = tslib_1.__importDefault(require_hookToRenderProp());
      exports.hookToRenderProp = hookToRenderProp_1.default;
    }
  });

  // react-global:react-dom
  var react_dom_default, createPortal, flushSync;
  var init_react_dom = __esm({
    "react-global:react-dom"() {
      react_dom_default = window.wp.element;
      createPortal = wp.element.createPortal;
      flushSync = wp.element.flushSync;
    }
  });

  // ../blocks/_init/init/CP/index.js
  var CP_exports = {};
  __export(CP_exports, {
    AlignClassToolbar: () => AlignClassToolbar,
    AlignmentIcon: () => AlignmentIcon,
    Bem: () => Bem,
    BoundingBox: () => BoundingBox,
    Button: () => Button,
    Collapsible: () => Collapsible,
    ColorVarTracer: () => ColorVarTracer,
    ConfigIcon: () => ConfigIcon,
    CustomColorVars: () => CustomColorVars,
    DataInputTable: () => DataInputTable,
    DataSetInput: () => DataSetInput,
    DataStructure: () => DataStructure,
    DataStructureItem: () => DataStructureItem,
    DummyImage: () => DummyImage,
    DynamicInput: () => DynamicInput,
    EditItemsTable: () => EditItemsTable,
    EventInputCards: () => EventInputCards,
    ImagePositionClassToolbar: () => ImagePositionClassToolbar,
    ImporterCSVPanel: () => ImporterCSVPanel,
    InputBackgroundImage: () => InputBackgroundImage,
    InputIcon: () => InputIcon,
    Item: () => Item,
    ItemControl: () => ItemControl,
    ItemControlInfoPanel: () => ItemControlInfoPanel,
    Label: () => Label,
    Link: () => Link,
    Loop: () => Loop,
    Message: () => Message,
    NavBar: () => NavBar,
    OutputIcon: () => OutputIcon,
    PlacedPictures: () => PlacedPictures,
    PositionInput: () => PositionInput2,
    RTF: () => RTF,
    ResponsiveImage: () => ResponsiveImage,
    ResponsiveImageBody: () => ResponsiveImageBody,
    ResponsiveItemSizeInput: () => ResponsiveItemSizeInput,
    ResponsiveSizeInput: () => ResponsiveSizeInput,
    SelectBlendMode: () => SelectBlendMode,
    SelectBreakPointToolbar: () => SelectBreakPointToolbar,
    SelectButtons: () => SelectButtons,
    SelectClassPanel: () => SelectClassPanel,
    SelectClassPanelContext: () => SelectClassPanelContext,
    SelectColorClass: () => SelectColorClass,
    SelectColors: () => SelectColors,
    SelectDeviceToolbar: () => SelectDeviceToolbar,
    SelectGridButtons: () => SelectGridButtons,
    SelectModeToolbar: () => SelectModeToolbar,
    SelectPatternClass: () => SelectPatternClass,
    SelectPictureSources: () => SelectPictureSources,
    SelectPositionClass: () => SelectPositionClass,
    SelectResponsiveImage: () => SelectResponsiveImage,
    SelectSize: () => SelectSize,
    SelectThemeColor: () => SelectThemeColor,
    ServerSideRender: () => ServerSideRender,
    ServerSideRenderPart: () => ServerSideRenderPart,
    StandardIcon: () => StandardIcon,
    TextAlignClassToolbar: () => TextAlignClassToolbar,
    ToggleVisible: () => ToggleVisible,
    VerticalAlignClassToolbar: () => VerticalAlignClassToolbar,
    addAllClassFlags: () => addAllClassFlags,
    addBindClassFlags: () => addBindClassFlags,
    cache: () => cache,
    classNamesToFlags: () => classNamesToFlags,
    cloneItem: () => cloneItem,
    colorClassPattern: () => colorClassPattern,
    colorClassProxy: () => colorClassProxy,
    colorClassProxyHandler: () => colorClassProxyHandler,
    colorStatePattern: () => colorStatePattern,
    colorToneClassPattern: () => colorToneClassPattern,
    colorToneValuePattern: () => colorToneValuePattern,
    colorToneValueToClasses: () => colorToneValueToClasses,
    config: () => config,
    convertCssVarsForPreview: () => convertCssVarsForPreview,
    convertRowsToItems: () => convertRowsToItems,
    createBlocks: () => createBlocks,
    createGridItemStyleCode: () => createGridItemStyleCode,
    createGridItemStyleCodeData: () => createGridItemStyleCodeData,
    createGridStyleCode: () => createGridStyleCode,
    createGridStyleCodeData: () => createGridStyleCodeData,
    createStyleCode: () => createStyleCode,
    createStyleCodeWithMediaQuery: () => createStyleCodeWithMediaQuery,
    createStyleString: () => createStyleString,
    dataListPresets: () => dataListPresets,
    deleteItem: () => deleteItem,
    devices: () => devices,
    downItem: () => downItem,
    dummyText: () => dummyText,
    example: () => example,
    extractColorToneValue: () => extractColorToneValue,
    extractColorToneValues: () => extractColorToneValues,
    extractEventDispatcherAttributes: () => extractEventDispatcherAttributes,
    filterArrayWithFlags: () => filterArrayWithFlags,
    filterFlags: () => filterFlags,
    filters: () => filters,
    finderProxy: () => finderProxy,
    flagsToClassNames: () => flagsToClassNames,
    flagsToWords: () => flagsToWords,
    generateColorClass: () => generateColorClass,
    generateColorToneClasses: () => generateColorToneClasses,
    generateColorToneValue: () => generateColorToneValue,
    generateToneClass: () => generateToneClass,
    getAllClassFlags: () => getAllClassFlags,
    getBindClassFlagsByValue: () => getBindClassFlagsByValue,
    getClassFlagsByValue: () => getClassFlagsByValue,
    getClosestBlockAttributesComputed: () => getClosestBlockAttributesComputed,
    getColorNumber: () => getColorNumber,
    getDataListId: () => getDataListId,
    getImageSizesForDevices: () => getImageSizesForDevices,
    getJsonValue: () => getJsonValue,
    getMediaQueryKeyForDevice: () => getMediaQueryKeyForDevice,
    getPictureSoucesAttributes: () => getPictureSoucesAttributes,
    getPictureSoucesAttributesDefaultValueForDevices: () => getPictureSoucesAttributesDefaultValueForDevices,
    getPictureSoucesAttributesForDevices: () => getPictureSoucesAttributesForDevices,
    getSelecedFormatElement: () => getSelecedFormatElement,
    getSelectiveClass: () => getSelectiveClass,
    getSelectiveClassLabel: () => getSelectiveClassLabel,
    getTheItem: () => getTheItem,
    getTheItemIndex: () => getTheItemIndex,
    getTheItems: () => getTheItems,
    getUpdatesFromStatesAndClasssFlags: () => getUpdatesFromStatesAndClasssFlags,
    getUrlInStyleCode: () => getUrlInStyleCode,
    hasClass: () => hasClass,
    hasJsonValue: () => hasJsonValue,
    imageSrcOrDummy: () => imageSrcOrDummy,
    isRowsConvertibleToItems: () => isRowsConvertibleToItems,
    listedConvertibles: () => listedConvertibles,
    mailContentsContainers: () => mailContentsContainers,
    parseCSV: () => parseCSV,
    parseColorClass: () => parseColorClass,
    parseColorToneValue: () => parseColorToneValue,
    parseGradientStyleValue: () => parseGradientStyleValue,
    parseSelections: () => parseSelections,
    parseStyleCode: () => parseStyleCode,
    parseStyleCodeWithMediaQuery: () => parseStyleCodeWithMediaQuery,
    parseStyleString: () => parseStyleString,
    parseToneClass: () => parseToneClass,
    resolveSelectiveClassesPresets: () => resolveSelectiveClassesPresets,
    saveItem: () => saveItem,
    selectImage: () => selectImage,
    selectNextItem: () => selectNextItem,
    selectPrevItem: () => selectPrevItem,
    selectiveClassesPresets: () => selectiveClassesPresets,
    setJsonValue: () => setJsonValue,
    setJsonValues: () => setJsonValues,
    switchJsonValue: () => switchJsonValue,
    switchSelectiveClass: () => switchSelectiveClass,
    tableConvertibles: () => tableConvertibles,
    testFlags: () => testFlags,
    toggleClass: () => toggleClass,
    toneClassPattern: () => toneClassPattern,
    toneStatePattern: () => toneStatePattern,
    translateCssVal: () => translateCssVal,
    upItem: () => upItem,
    updateBlockAttributesColor: () => updateBlockAttributesColor,
    updateItem: () => updateItem,
    useColorNumber: () => useColorNumber,
    useInheritColor: () => useInheritColor,
    useManageStyleData: () => useManageStyleData,
    walkBlocksRecursive: () => walkBlocksRecursive,
    wordsToFlags: () => wordsToFlags
  });

  // ../blocks/_init/init/CP/components/AlignmentIcon.jsx
  var AlignmentIcon = (props) => {
    const { icon } = props;
    switch (icon) {
      case "top":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "10", y: "3", width: "8", height: "11" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "3", width: "7", height: "15" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "1", width: "18", height: "1" }));
      case "middle":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("polygon", { points: "1.5 17.5 8.5 17.5 8.5 10.5 9.5 10.5 9.5 15.5 17.5 15.5 17.5 10.5 18.5 10.5 18.5 9.5 17.5 9.5 17.5 4.5 9.5 4.5 9.5 9.5 8.5 9.5 8.5 2.5 1.5 2.5 1.5 9.5 .5 9.5 .5 10.5 1.5 10.5 1.5 17.5" }));
      case "bottom":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "10", y: "6", width: "8", height: "11" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "2", width: "7", height: "15" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "18", width: "18", height: "1" }));
      case "left":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "3", y: "2", width: "11", height: "8" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "3", y: "11", width: "15", height: "7" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "1", width: "1", height: "18" }));
      case "center":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("polygon", { points: "9 19 10 19 10 18 17 18 17 11 10 11 10 10 15 10 15 2 10 2 10 1 9 1 9 2 4 2 4 10 9 10 9 11 2 11 2 18 9 18 9 19" }));
      case "right":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "6", y: "2", width: "11", height: "8" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "11", width: "15", height: "7" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "18", y: "1", width: "1", height: "18" }));
      case "evenTop":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "3", y: "3", width: "14", height: "5" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "12", width: "16", height: "7" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "1", width: "18", height: "1" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "10", width: "18", height: "1" }));
      case "evenMiddle":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("polygon", { points: "17 2 3 2 3 4 1 4 1 5 3 5 3 7 17 7 17 5 19 5 19 4 17 4 17 2" }), /* @__PURE__ */ wp.element.createElement("polygon", { points: "18 11 2 11 2 14 1 14 1 15 2 15 2 18 18 18 18 15 19 15 19 14 18 14 18 11" }));
      case "evenBottom":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "3", y: "1", width: "14", height: "5" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "10", width: "16", height: "7" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "7", width: "18", height: "1" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "18", width: "18", height: "1" }));
      case "evenLeft":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "3", y: "3", width: "5", height: "14" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "12", y: "2", width: "7", height: "16" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "1", width: "1", height: "18" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "10", y: "1", width: "1", height: "18" }));
      case "evenCenter":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("polygon", { points: "4 1 4 3 2 3 2 17 4 17 4 19 5 19 5 17 7 17 7 3 5 3 5 1 4 1" }), /* @__PURE__ */ wp.element.createElement("polygon", { points: "15 1 14 1 14 2 11 2 11 18 14 18 14 19 15 19 15 18 18 18 18 2 15 2 15 1" }));
      case "evenRight":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "3", width: "5", height: "14" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "10", y: "2", width: "7", height: "16" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "7", y: "1", width: "1", height: "18" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "18", y: "1", width: "1", height: "18" }));
      case "evenSpaceV":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "4", y: "2", width: "13", height: "6" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "4", y: "11", width: "14", height: "7" }), /* @__PURE__ */ wp.element.createElement("polygon", { points: "3 10 3 9 4 9 4 8 3 8 3 7 2 7 2 8 1 8 1 9 2 9 2 10 1 10 1 11 2 11 2 12 3 12 3 11 4 11 4 10 3 10" }));
      case "evenSpaceH":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "4", width: "6", height: "13" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "11", y: "4", width: "7", height: "14" }), /* @__PURE__ */ wp.element.createElement("polygon", { points: "12 3 12 2 11 2 11 1 10 1 10 2 9 2 9 1 8 1 8 2 7 2 7 3 8 3 8 4 9 4 9 3 10 3 10 4 11 4 11 3 12 3" }));
    }
  };

  // ../blocks/_init/init/CP/components/Collapsible.jsx
  init_react();

  // node_modules/clsx/dist/clsx.mjs
  function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }
  var clsx_default = clsx;

  // ../blocks/_init/init/CP/components/Collapsible.jsx
  var Collapsible = (props) => {
    const { className = "cp-collapsible", icon = "admin-generic", title = "", children, ...otherProps } = props;
    const [isOpen, setIsOpen] = useState(false);
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className: clsx(className, isOpen ? "is-open" : "is-close"), ...otherProps }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label", onClick: () => setIsOpen(!isOpen) }, title), /* @__PURE__ */ wp.element.createElement("div", { className: "_body" }, children)));
  };

  // ../blocks/_init/init/CP/components/ConfigIcon.jsx
  var ConfigIcon = (props) => {
    const { icon } = props;
    switch (icon) {
      case "json":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, " ", /* @__PURE__ */ wp.element.createElement("path", { d: "m.23,11.13v-2.28c.46-.03.81-.1,1.05-.21.23-.11.44-.31.61-.57.17-.27.29-.61.35-1.01.05-.3.08-.83.08-1.59,0-1.23.06-2.09.17-2.57.11-.48.32-.87.62-1.17.3-.29.73-.53,1.3-.7.39-.11.99-.17,1.82-.17h.5v2.27c-.7,0-1.15.04-1.35.12-.2.08-.35.2-.44.36-.1.16-.14.44-.14.83s-.03,1.16-.09,2.27c-.03.63-.11,1.14-.25,1.52-.13.39-.3.71-.51.96-.21.25-.52.52-.95.79.37.21.68.47.92.75.24.29.42.64.55,1.05.13.41.21.96.25,1.65.04,1.05.07,1.72.07,2.01,0,.42.05.71.15.87.1.16.25.29.46.38.21.08.65.13,1.33.13v2.28h-.5c-.85,0-1.51-.07-1.97-.2-.46-.14-.84-.36-1.15-.68s-.52-.71-.63-1.17c-.11-.47-.16-1.2-.16-2.2,0-1.17-.05-1.92-.15-2.27-.14-.51-.35-.87-.63-1.09-.28-.22-.71-.34-1.3-.38Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "m19.56,11.13c-.46.03-.81.1-1.04.21-.23.11-.44.31-.6.58s-.29.61-.36,1.01c-.05.3-.08.83-.08,1.58,0,1.23-.06,2.09-.17,2.57-.11.49-.31.88-.61,1.17-.3.29-.74.53-1.31.7-.39.11-.99.17-1.82.17h-.5v-2.28c.68,0,1.12-.04,1.33-.13.21-.09.36-.21.46-.37.1-.16.15-.44.15-.82,0-.39.03-1.12.08-2.21.03-.66.12-1.19.26-1.58.14-.4.32-.73.56-1.01.23-.28.53-.52.89-.73-.47-.3-.81-.6-1.03-.89-.3-.42-.5-.95-.61-1.6-.07-.44-.12-1.42-.15-2.93,0-.48-.05-.79-.13-.95-.08-.16-.22-.28-.43-.37s-.67-.13-1.38-.13V.86h.5c.86,0,1.51.07,1.97.2s.84.36,1.15.68c.31.32.52.71.63,1.18.11.47.17,1.2.17,2.2,0,1.16.05,1.92.14,2.27.14.51.35.87.64,1.09.29.22.72.34,1.3.38v2.28Z" }));
      case "light":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("path", { d: "m10,5c-2.76,0-5,2.24-5,5s2.24,5,5,5,5-2.24,5-5-2.24-5-5-5Zm0,9c-2.21,0-4-1.79-4-4s1.79-4,4-4,4,1.79,4,4-1.79,4-4,4Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "m3.5,10.5H1c-.28,0-.5-.22-.5-.5s.22-.5.5-.5h2.5c.28,0,.5.22.5.5s-.22.5-.5.5ZM10,.5c-.28,0-.5.22-.5.5v2.5c0,.28.22.5.5.5s.5-.22.5-.5V1c0-.28-.22-.5-.5-.5Zm0,15.5c-.28,0-.5.22-.5.5v2.5c0,.28.22.5.5.5s.5-.22.5-.5v-2.5c0-.28-.22-.5-.5-.5ZM3.99,3.28c-.2-.2-.51-.2-.71,0-.2.2-.2.51,0,.71l1.77,1.77c.2.2.51.2.71,0,.2-.2.2-.51,0-.71l-1.77-1.77Zm10.96,10.96c-.2-.2-.51-.2-.71,0s-.2.51,0,.71l1.77,1.77c.2.2.51.2.71,0s.2-.51,0-.71l-1.77-1.77Zm4.05-4.74h-2.5c-.28,0-.5.22-.5.5s.22.5.5.5h2.5c.28,0,.5-.22.5-.5s-.22-.5-.5-.5Zm-13.95,4.74l-1.77,1.77c-.2.2-.2.51,0,.71.2.2.51.2.71,0l1.77-1.77c.2-.2.2-.51,0-.71-.2-.2-.51-.2-.71,0ZM14.95,5.76l1.77-1.77c.2-.2.2-.51,0-.71s-.51-.2-.71,0l-1.77,1.77c-.2.2-.2.51,0,.71s.51.2.71,0Z" }));
      case "contrast":
        return /* @__PURE__ */ wp.element.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "10", y: "3", width: "8", height: "11" }), /* @__PURE__ */ wp.element.createElement("path", { d: "m10,1C5.03,1,1,5.03,1,10s4.03,9,9,9,9-4.03,9-9S14.97,1,10,1Zm0,17c-4.42,0-8-3.58-8-8S5.58,2,10,2v16Z" }));
    }
  };

  // node_modules-included/catpow/src/util/array/phasedRange.js
  var phasedRange = function* (steps) {
    let i = 0;
    for (let t of Object.keys(steps).sort((a, b) => a - b)) {
      let step = parseFloat(steps[t]);
      let end = parseFloat(t);
      if (step > 0) {
        for (; i < end; i += step) {
          yield i;
        }
      }
      i = end;
    }
    yield i;
  };

  // node_modules-included/catpow/src/util/array/range.js
  var range = function* (start, end, step = 1) {
    if (arguments.length === 1) {
      end = start;
      start = 0;
    }
    for (let i = start; i <= end; i += step) {
      yield i;
    }
  };

  // node_modules-included/catpow/src/util/array/rangeValueConverter.ts
  var RANGE_CONVERTER = Symbol.for("RangeValueConverterApp");
  var rangeValueConverter = function(rawValues, snap = false) {
    if (isRangeValueConverterApp(rawValues)) {
      return rawValues;
    }
    let values;
    if (!Array.isArray(rawValues)) {
      values = [...(typeof rawValues === "number" ? range : phasedRange)(rawValues)];
    } else {
      values = rawValues;
    }
    const len = values.length;
    const lastIndex = len - 1;
    return {
      [RANGE_CONVERTER]: true,
      length: values.length,
      getValue(pos) {
        if (pos < 0) {
          return values[0];
        }
        if (pos >= 1) {
          return values[lastIndex];
        }
        if (snap) {
          return values[Math.round(pos * lastIndex)];
        }
        const p = pos * lastIndex;
        const l = Math.floor(p);
        return values[l] + (values[l + 1] - values[l]) * (p - l);
      },
      getProgress(value2) {
        return this.getPosition(value2) / lastIndex;
      },
      getPosition(value2) {
        let l = 0, r2 = lastIndex, m;
        if (values[0] > value2) {
          return 0;
        }
        if (values[r2] < value2) {
          return r2;
        }
        while (l <= r2) {
          m = l + (r2 - l >> 1);
          if (values[m] === value2) {
            return m;
          }
          if (values[m] > value2) {
            r2 = m - 1;
          } else {
            l = m + 1;
          }
        }
        const p = r2 + (value2 - values[r2]) / (values[l] - values[r2]);
        return snap ? Math.round(p) : p;
      }
    };
  };
  var isRangeValueConverterApp = (maybeApp) => Boolean(maybeApp?.[RANGE_CONVERTER]);

  // node_modules-included/catpow/src/util/bem/bem.js
  var bem = (className) => {
    const children = {};
    const firstClass = className.split(" ")[0];
    return new Proxy(
      function() {
        if (arguments.length > 0) {
          const classes = [];
          let i;
          for (i = 0; i < arguments.length; i++) {
            if (!arguments[i]) {
              continue;
            }
            if (typeof arguments[i] === "string") {
              classes.push(arguments[i]);
              continue;
            }
            classes.push.apply(classes, Array.isArray(arguments[i]) ? arguments[i] : Object.keys(arguments[i]).filter((c) => arguments[i][c]));
          }
          if (classes.length > 0) {
            return (className + " " + classes.join(" ")).replace(" --", " " + firstClass + "--");
          }
        }
        return className;
      },
      {
        get: (target, prop) => {
          if (void 0 === children[prop]) {
            children[prop] = bem(firstClass + (prop[0] === "_" ? "_" : "-") + prop);
          }
          return children[prop];
        }
      }
    );
  };

  // node_modules-included/catpow/src/util/calc/srand.js
  var srand = (w = 88675123) => {
    var x = 123456789, y = 362436069, z = 521288629;
    return function() {
      let t;
      t = x ^ x << 11;
      [x, y, z] = [y, z, w];
      w = w ^ w >>> 19 ^ (t ^ t >>> 8);
      if (arguments.length === 0) {
        return w;
      }
      if (arguments.length === 1) {
        return w % (arguments[0] + 1);
      }
      const [min, max] = arguments;
      return min + Math.abs(w) % (max + 1 - min);
    };
  };

  // node_modules-included/catpow/src/util/data/deepMap.js
  var deepMap = () => {
    const maps = {};
    const getMap = (keys, shift = 0) => {
      const depth = keys.length + shift;
      if (maps[depth] == null) {
        maps[depth] = /* @__PURE__ */ new Map();
      }
      let currentMap = maps[depth];
      for (const key of keys) {
        if (!currentMap.has(key)) {
          currentMap.set(key, /* @__PURE__ */ new Map());
        }
        currentMap = currentMap.get(key);
      }
      return currentMap;
    };
    return {
      getMap(keys, shift = 1) {
        return getMap(keys, shift);
      },
      has(keys) {
        return getMap(keys.slice(0, -1)).has(keys[keys.length - 1]);
      },
      get(keys) {
        return getMap(keys.slice(0, -1)).get(keys[keys.length - 1]);
      },
      set(keys, value2) {
        return getMap(keys.slice(0, -1)).set(keys[keys.length - 1], value2);
      },
      forEach(keys, callback) {
        return getMap(keys).forEach(callback);
      },
      map(keys, callback) {
        return [...getMap(keys)].map(callback);
      }
    };
  };

  // node_modules-included/catpow/src/util/string/case.js
  var camelToKebab = (str) => str.replace(/(?=\w)([A-Z])/g, "-$1").toLowerCase();
  var kebabToCamel = (str) => str.replace(/\-([a-z])/g, (m) => m[1].toUpperCase());

  // node_modules-included/catpow/src/util/string/classNamesToFlags.js
  var classNamesToFlags = (classNames) => classNames && classNames.split(" ").map(kebabToCamel).reduce((p, c) => {
    p[c] = true;
    return p;
  }, {}) || {};

  // node_modules-included/catpow/src/util/string/filterFlags.js
  var filterFlags = (flags, callback) => {
    Object.keys(flags).forEach((key) => {
      if (!callback(key)) {
        delete flags[key];
      }
    });
    return flags;
  };

  // node_modules-included/catpow/src/util/string/flagsToClassNames.js
  var flagsToClassNames = (flags) => flags && Object.keys(flags).filter((f) => flags[f]).map(camelToKebab).join(" ");

  // node_modules-included/catpow/src/util/string/flagsToWords.js
  var flagsToWords = (flags) => flags && Object.keys(flags).filter((word) => flags[word]).join(" ");

  // node_modules-included/catpow/src/util/string/wordsToFlags.js
  var wordsToFlags = (words) => words && words.split(" ").reduce((p, c) => {
    p[c] = true;
    return p;
  }, {});

  // node_modules-included/catpow/src/util/rtf.js
  var rtf = (text, pref = "rtf", level = 3) => {
    if (typeof text !== "string") {
      if (text.toString == null) {
        return "";
      }
      text = text.toString();
    }
    text = replaceBlockFormat(text, pref, level);
    text = joinConsecutiveLists(text, pref);
    text = replaceInlineFormat(text, pref);
    text = replaceLineBreak(text);
    return text;
  };
  var replaceInlineFormat = (text, pref) => {
    const patterns = [
      [/\(\((.+?)\)\)/gu, `<small class="${pref}-small">$1</small>`],
      [/\*\*\*\*(.+?)\*\*\*\*/gu, `<strong class="${pref}-strongest">$1</strong>`],
      [/\*\*\*(.+?)\*\*\*/gu, `<strong class="${pref}-stronger">$1</strong>`],
      [/\*\*(.+?)\*\*/gu, `<strong class="${pref}-strong">$1</strong>`],
      [/##(.+?)##/gu, `<em class="${pref}-em">$1</em>`],
      [/~~(.+?)~~/gu, `<del class="${pref}-del">$1</del>`],
      [/``(.+?)``/gu, `<code class="${pref}-code">$1</code>`],
      [/!\[(.+?)\]\((.+?)\)/gu, `<img class="${pref}-image" src="$2" alt="$1"/>`],
      [/\[tel:(\d+)-(\d+)-(\d+)\]/gu, `<a class="${pref}-tel" href="tel:$1$2$3" target="_blank" rel="noopener">$1-$2-$3</a>`],
      [/\[mail:(.+?@.+?)\]/gu, `<a class="${pref}-mailto" href="mailto:$1" target="_blank" rel="noopener">$1</a>`],
      [/\[\[(.+?)\]\]\((.+?)\)/gu, `<a class="${pref}-button" href="$2" target="_blank" rel="noopener"><span class="${pref}-button__label">$1</span></a>`],
      [/\[\[(.+?):(\w+)\]\]/gu, `<span class="${pref}-tag is-tag-$2"><span class="${pref}-tag__label">$1</span></span>`],
      [/\[\[(.+?)\]\]/gu, `<span class="${pref}-tag"><span class="${pref}-tag__label">$1</span></span>`],
      [/\[(.+?)\]\((.+?\.pdf)\)/gu, `<a class="${pref}-link is-link-pdf" href="$2" target="_blank" rel="noopener">$1</a>`],
      [/\[(.+?)\]\((https?:\/\/.+?)\)/gu, `<a class="${pref}-link is-link-external" href="$2" target="_blank" rel="noopener">$1</a>`],
      [/\[(.+?)\]\((.+?)\)/gu, `<a class="${pref}-link" href="$2" rel="noopener">$1</a>`]
    ];
    patterns.forEach(([regex, replacement]) => {
      text = text.replace(regex, replacement);
    });
    return text;
  };
  var replaceBlockFormat = (text, pref, level = 3, indent = 0) => {
    if (level > 6) return text;
    const h = "^" + (indent > 0 ? `([\u3000\\t]{${indent}})` : "()");
    const t = "(.+((\\n" + (indent > 0 ? "\\1" : "") + "[\u3000\\t]).+)*)$";
    const c = ` is-level${level}` + (indent > 0 ? ` is-indent${indent}` : "");
    const l = level;
    const p = "$2";
    const p2 = "$3";
    if (indent > 0 && !text.match(new RegExp(h, "gum"))) {
      return text;
    }
    if (indent > 0) {
      text = text.replace(new RegExp(`((\\n[\u3000\\t]{${indent}}[^\\n]*)+)`), `<div class="${pref}-indent is-level${level} is-indent${indent}">$1</div>`);
    }
    text = text.replace(
      new RegExp(h + "\\^([^\\s\u3000].{0,20}?) [:\uFF1A] " + t, "gum"),
      `<dl class="${pref}-notes${c}"><dt class="${pref}-notes__dt">$2</dt><dd class="${pref}-notes__dd">${p2}</dd></dl><!--/notes-->`,
      text
    );
    text = text.replace(new RegExp(h + "([^\\s\u3000].{0,20}?) [:\uFF1A] " + t, "gum"), `<dl class="${pref}-dl${c}"><dt class="${pref}-dl__dt">$2</dt><dd class="${pref}-dl__dd">${p2}</dd></dl>`, text);
    text = text.replace(new RegExp(h + "[\u203B*] " + t, "gum"), `<span class="${pref}-annotation${c}">${p}</span>`);
    text = text.replace(new RegExp(h + "[\u25A0#] " + t, "gum"), `<h${l} class="${pref}-title${c}">${p}</h${l}>`);
    text = text.replace(new RegExp(h + "[-\u30FB] " + t, "gum"), `<ul class="${pref}-ul${c}"><li class="${pref}-ul__li">${p}</li></ul>`);
    text = text.replace(new RegExp(h + "\\d{1,2}\\. " + t, "gum"), `<ol class="${pref}-ol${c}"><li class="${pref}-ol__li">${p}</li></ol>`);
    text = text.replace(
      new RegExp(h + "([\u2460-\u2473]|[^\\s\u3000]\\.) " + t, "gum"),
      `<dl class="${pref}-listed${c}"><dt class="${pref}-listed__dt">$2</dt><dd class="${pref}-listed__dd">${p2}</dd></dl><!--/listed-->`
    );
    if (level < 6) {
      return replaceBlockFormat(text, pref, level + 1, indent + 1);
    }
    return text;
  };
  var joinConsecutiveLists = (text, pref) => {
    text = text.replace(new RegExp(`</(dl|ul|ol)>\\s*<\\1 class="${pref}-\\1.*?">`, "gum"), "");
    text = text.replace(new RegExp(`</(dl|ul|ol)><!--/(\\w+?)-->\\s*<\\1 class="${pref}-\\2.*?">`, "gum"), "");
    return text;
  };
  var replaceLineBreak = (text) => {
    text = text.replace(/\s*(<(h\d|div|dl|dt|dd|ul|ol|li) .+?>)\s*/g, "$1");
    text = text.replace(/\s*(<\/(h\d|div|dl|dt|dd|ul|ol|li)>)\s*/g, "$1");
    text = text.replace(/(\n[　\t]*)/g, "<br/>");
    return text;
  };

  // ../blocks/_init/init/CP/components/BoundingBox.jsx
  var BoundingBox = (props) => {
    const { targets, onDeselect, onDuplicate, onDelete, onChange } = props;
    const { useState: useState9, useCallback: useCallback4, useMemo: useMemo12, useEffect: useEffect7, useRef: useRef3 } = wp.element;
    const classes = useMemo12(() => bem("cp-boundingbox"), []);
    const ref = useRef3();
    const [style, setStyle] = useState9({});
    const [action, setAction] = useState9(false);
    const container = useMemo12(() => props.container || document, [props.container]);
    const tracePosition = useCallback4(
      (targets2) => {
        const cBnd = container.getBoundingClientRect();
        const bnd = targets2.length === 1 ? targets2[0].getBoundingClientRect() : targets2.reduce((bnd2, target) => {
          const crrBnd = target.getBoundingClientRect();
          if (bnd2 === false) {
            return crrBnd;
          }
          return {
            left: Math.min(bnd2.left, crrBnd.left),
            right: Math.max(bnd2.right, crrBnd.right),
            top: Math.min(bnd2.top, crrBnd.top),
            bottom: Math.max(bnd2.bottom, crrBnd.bottom)
          };
        }, false);
        setStyle({
          position: "absolute",
          left: bnd.left - cBnd.left + "px",
          top: bnd.top - cBnd.top + "px",
          width: bnd.right - bnd.left + "px",
          height: bnd.bottom - bnd.top + "px"
        });
      },
      [container]
    );
    const getRelBnd = useCallback4(
      (el) => {
        const bnd1 = container.getBoundingClientRect();
        const bnd2 = el.getBoundingClientRect();
        return {
          ...bnd2,
          left: bnd2.left - bnd1.left,
          right: bnd2.right - bnd1.left,
          top: bnd2.top - bnd1.top,
          bottom: bnd2.bottom - bnd1.top
        };
      },
      [container]
    );
    const observer2 = useMemo12(() => {
      return new MutationObserver((mutations) => {
        tracePosition(targets);
      });
    }, [tracePosition, targets]);
    useEffect7(() => {
      if (!targets.length) {
        return;
      }
      tracePosition(targets);
      targets.forEach((target) => {
        observer2.observe(target, {
          attributes: true,
          attributeFilter: ["style"]
        });
      });
      return () => observer2.disconnect();
    }, [targets, observer2]);
    useEffect7(() => {
      if (!targets.length) {
        return;
      }
      tracePosition(targets);
      const cb = () => tracePosition(targets);
      window.addEventListener("resize", cb);
      return () => window.removeEventListener("resize", cb);
    }, [targets, props.viewMode]);
    useEffect7(() => {
      if (!onDeselect) {
        return;
      }
      const cb = (e) => {
        if (ref.current && !e.shiftKey) {
          const bnd = ref.current.getBoundingClientRect();
          const { clientX: x, clientY: y } = e;
          if (x < bnd.left || x > bnd.right || y < bnd.top || y > bnd.bottom) {
            onDeselect();
          }
        }
      };
      container.addEventListener("click", cb);
      return () => container.removeEventListener("click", cb);
    }, [targets, container, onDeselect]);
    useEffect7(() => {
      if (!onDelete) {
        return;
      }
      const cb = (e) => {
        if (e.isComposing || e.target.nodeName === "INPUT" || e.target.nodeName === "TEXTAREA" || e.target.isContentEditable) {
          return;
        }
        if (e.key === "Backspace") {
          onDelete(targets);
        }
      };
      document.addEventListener("keydown", cb);
      return () => document.removeEventListener("keydown", cb);
    }, [targets, onDelete]);
    const controls = useMemo12(() => {
      const controls2 = [];
      ["top", "middle", "bottom"].forEach((v, vi) => {
        ["left", "center", "right"].forEach((h, hi) => {
          const isMove = vi === 1 && hi === 1;
          const d = isMove ? "move" : vi === 1 ? "ew" : hi === 1 ? "ns" : vi === hi ? "nwse" : "nesw";
          controls2.push({
            className: [isMove ? "is-position-control" : "is-size-control", "is-" + v, "is-" + h, "is-" + d],
            action: isMove ? "move" : "resize",
            flags: hi << 2 | vi
          });
        });
      });
      return controls2;
    }, []);
    const onMouseDown = useCallback4(
      (e) => {
        const control = e.target.closest("[data-control-action]");
        if (!control) {
          return setAction(false);
        }
        const action2 = control.dataset.controlAction;
        const flags = parseInt(control.dataset.controlFlags);
        if (onDuplicate && e.altKey && action2 === "move") {
          onDuplicate(targets);
        }
        targets.forEach((target) => {
          target.style.animation = "none";
          target.style.transition = "none";
        });
        const orgBnd = ref.current.getBoundingClientRect();
        const ox = orgBnd.right - (flags & 12) / 8 * orgBnd.width;
        const oy = orgBnd.bottom - (flags & 3) / 2 * orgBnd.height;
        if (action2 === "resize") {
          targets.forEach((target) => {
            const bnd = target.getBoundingClientRect();
            target.style["transform-origin"] = `${ox - bnd.left}px ${oy - bnd.top}px`;
          });
        }
        setAction({
          action: action2,
          flags,
          org: { x: e.clientX, y: e.clientY, ox, oy },
          orgBnd,
          keepAspect: e.shiftKey,
          keepCenter: e.altKey,
          targets
        });
      },
      [ref, targets, onDuplicate]
    );
    const onMouseMove = useCallback4(
      (e) => {
        if (!action) {
          return;
        }
        const dx = e.clientX - action.org.x;
        const dy = e.clientY - action.org.y;
        if (action.action === "move") {
          targets.forEach((target, index) => {
            target.style.transform = `translate(${dx}px,${dy}px)`;
          });
        } else if (action.action === "resize") {
          let s;
          const sx = Math.abs(e.clientX - action.org.ox) / action.orgBnd.width;
          const sy = Math.abs(e.clientY - action.org.oy) / action.orgBnd.height;
          if (action.flags & 1) {
            s = action.keepAspect ? `scale(${sx})` : `scaleX(${sx})`;
          } else if (action.flags & 4) {
            s = action.keepAspect ? `scale(${sy})` : `scaleY(${sy})`;
          } else {
            s = action.keepAspect ? `scale(${Math.min(sx, sy)})` : `scale(${sx},${sy})`;
          }
          targets.forEach((target, index) => {
            target.style.transform = s;
          });
        }
      },
      [action]
    );
    const onMouseUp = useCallback4(
      (e) => {
        if (onChange) {
          onChange(action.targets);
        }
        action.targets.map((target) => {
          target.style.animation = "";
          target.style.transition = "";
          target.style.transform = "";
          target.style["transform-origin"] = "";
        });
        setAction(false);
      },
      [action, onChange]
    );
    const onDoubleClick = useCallback4(
      (e) => {
        targets.forEach((target) => {
          target.style.height = "auto";
          target.style.height = window.getComputedStyle(target).height + "px";
        });
        if (onChange) {
          onChange(targets);
        }
      },
      [targets, onChange]
    );
    if (!targets.length) {
      return false;
    }
    return /* @__PURE__ */ wp.element.createElement("div", { className: classes({ "is-doing-action": !!action }), style, ref, onMouseDown, onMouseMove, onMouseUp, onDoubleClick }, /* @__PURE__ */ wp.element.createElement("div", { className: classes.controls() }, controls.map((props2, i) => /* @__PURE__ */ wp.element.createElement("span", { className: classes.controls.control(props2.className), "data-control-action": props2.action, "data-control-flags": props2.flags, key: i }))));
  };

  // ../blocks/_init/init/CP/components/Button.jsx
  var { __ } = wp.i18n;
  var { RichText } = wp.blockEditor;
  var Button = (props) => {
    const { tag: Tag = "div", blockTypeName, attributes, isLink = true, itemKeys, keys, ...otherProps } = props;
    const item = (itemKeys ? CP.getTheItem(props) : attributes) || {};
    const states = CP.classNamesToFlags(item.buttonClasses);
    const LinkTag = isLink ? "a" : "span";
    const href = item[keys?.href ?? "buttonHref"] || "";
    const linkProps = isLink ? { href } : {};
    if (isLink && /^\w+:\/\//.test(href)) {
      Object.assign(linkProps, { rel: "noopener", target: "_blank" });
    }
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "wp-block-catpow" }, /* @__PURE__ */ wp.element.createElement(Tag, { className: item.buttonClasses }, states.hasMicroCopy && /* @__PURE__ */ wp.element.createElement(RichText.Content, { tagName: "span", className: "_copy cp-button__copy", value: item.buttonCopy }), /* @__PURE__ */ wp.element.createElement(LinkTag, { className: "-button cp-button__link", ...otherProps, ...CP.extractEventDispatcherAttributes(blockTypeName, attributes, itemKeys), ...linkProps }, states.hasIcon && /* @__PURE__ */ wp.element.createElement(CP.OutputIcon, { className: "_icon cp-button__link-icon", item }), /* @__PURE__ */ wp.element.createElement(RichText.Content, { tagName: "span", className: "_text cp-button__link-text", value: item.buttonText })), states.hasCaption && /* @__PURE__ */ wp.element.createElement(RichText.Content, { tagName: "span", className: "_caption cp-button__caption", value: item.buttonCaption })));
  };
  Button.Edit = (props) => {
    const { tag = "div", blockTypeName, setAttributes, attributes, isItem, itemKeys, keys, ...otherProps } = props;
    const { useMemo: useMemo12, useEffect: useEffect7, useState: useState9 } = wp.element;
    const linkKeys = { ...keys, href: keys?.href ?? "buttonHref" };
    const item = useMemo12(() => (itemKeys ? CP.getTheItem(props) : attributes) || {}, [attributes, itemKeys]);
    const states = CP.classNamesToFlags(item.buttonClasses);
    const ItemComponent = isItem ? CP.Item : PlainComponent;
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "wp-block-catpow" }, /* @__PURE__ */ wp.element.createElement(ItemComponent, { tag, className: item.buttonClasses, ...{ setAttributes, attributes, itemKeys } }, states.hasMicroCopy && /* @__PURE__ */ wp.element.createElement(
      RichText,
      {
        tagName: "span",
        className: "_copy cp-button__copy",
        value: item.buttonCopy,
        placeholder: __("\u30DE\u30A4\u30AF\u30ED\u30B3\u30D4\u30FC", "catpow"),
        onChange: (buttonCopy) => CP.updateItem(props, { buttonCopy })
      }
    ), /* @__PURE__ */ wp.element.createElement(CP.Link.Edit, { className: "-button cp-button__link", ...{ setAttributes, attributes, itemKeys }, keys: linkKeys }, states.hasIcon && /* @__PURE__ */ wp.element.createElement(CP.OutputIcon, { className: "_icon cp-button__link-icon", item }), /* @__PURE__ */ wp.element.createElement(RichText, { tagName: "span", className: "_text cp-button__link-text", value: item.buttonText, onChange: (buttonText) => CP.updateItem(props, { buttonText }) })), states.hasCaption && /* @__PURE__ */ wp.element.createElement(
      RichText,
      {
        tagName: "span",
        className: "_caption cp-button__caption",
        value: item.buttonCaption,
        placeholder: __("\u30AD\u30E3\u30D7\u30B7\u30E7\u30F3", "catpow"),
        onChange: (buttonCaption) => CP.updateItem(props, { buttonCaption })
      }
    )));
  };
  var PlainComponent = (props) => {
    const { tag: Tag = "div", setAttributes, attributes, itemKeys = [], children, ...otherProps } = props;
    return /* @__PURE__ */ wp.element.createElement(Tag, { ...otherProps }, children);
  };

  // node_modules/react-use/esm/useMountedState.js
  init_react();
  function useMountedState() {
    var mountedRef = useRef(false);
    var get = useCallback(function() {
      return mountedRef.current;
    }, []);
    useEffect(function() {
      mountedRef.current = true;
      return function() {
        mountedRef.current = false;
      };
    }, []);
    return get;
  }

  // node_modules/react-use/esm/useSetState.js
  init_react();
  var useSetState = function(initialState) {
    if (initialState === void 0) {
      initialState = {};
    }
    var _a = useState(initialState), state = _a[0], set = _a[1];
    var setState = useCallback(function(patch) {
      set(function(prevState) {
        return Object.assign({}, prevState, patch instanceof Function ? patch(prevState) : patch);
      });
    }, []);
    return [state, setState];
  };
  var useSetState_default = useSetState;

  // node_modules/react-use/esm/misc/util.js
  var noop = function() {
  };
  function on(obj) {
    var args = [];
    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }
    if (obj && obj.addEventListener) {
      obj.addEventListener.apply(obj, args);
    }
  }
  function off(obj) {
    var args = [];
    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }
    if (obj && obj.removeEventListener) {
      obj.removeEventListener.apply(obj, args);
    }
  }
  var isBrowser = typeof window !== "undefined";

  // node_modules/react-use/esm/useLatest.js
  init_react();
  var useLatest = function(value2) {
    var ref = useRef(value2);
    ref.current = value2;
    return ref;
  };
  var useLatest_default = useLatest;

  // node_modules/react-use/esm/useScratch.js
  init_tslib_es6();
  init_react();
  var import_react_universal_interface = __toESM(require_lib());
  var useScratch = function(params) {
    if (params === void 0) {
      params = {};
    }
    var disabled = params.disabled;
    var paramsRef = useLatest_default(params);
    var _a = useState({ isScratching: false }), state = _a[0], setState = _a[1];
    var refState = useRef(state);
    var refScratching = useRef(false);
    var refAnimationFrame = useRef(null);
    var _b = useState(null), el = _b[0], setEl = _b[1];
    useEffect(function() {
      if (disabled)
        return;
      if (!el)
        return;
      var onMoveEvent = function(docX, docY) {
        cancelAnimationFrame(refAnimationFrame.current);
        refAnimationFrame.current = requestAnimationFrame(function() {
          var _a2 = el.getBoundingClientRect(), left = _a2.left, top = _a2.top;
          var elX = left + window.scrollX;
          var elY = top + window.scrollY;
          var x = docX - elX;
          var y = docY - elY;
          setState(function(oldState) {
            var newState = __assign(__assign({}, oldState), { dx: x - (oldState.x || 0), dy: y - (oldState.y || 0), end: Date.now(), isScratching: true });
            refState.current = newState;
            (paramsRef.current.onScratch || noop)(newState);
            return newState;
          });
        });
      };
      var onMouseMove = function(event) {
        onMoveEvent(event.pageX, event.pageY);
      };
      var onTouchMove = function(event) {
        onMoveEvent(event.changedTouches[0].pageX, event.changedTouches[0].pageY);
      };
      var onMouseUp;
      var onTouchEnd;
      var stopScratching = function() {
        if (!refScratching.current)
          return;
        refScratching.current = false;
        refState.current = __assign(__assign({}, refState.current), { isScratching: false });
        (paramsRef.current.onScratchEnd || noop)(refState.current);
        setState({ isScratching: false });
        off(window, "mousemove", onMouseMove);
        off(window, "touchmove", onTouchMove);
        off(window, "mouseup", onMouseUp);
        off(window, "touchend", onTouchEnd);
      };
      onMouseUp = stopScratching;
      onTouchEnd = stopScratching;
      var startScratching = function(docX, docY) {
        if (!refScratching.current)
          return;
        var _a2 = el.getBoundingClientRect(), left = _a2.left, top = _a2.top;
        var elX = left + window.scrollX;
        var elY = top + window.scrollY;
        var x = docX - elX;
        var y = docY - elY;
        var time = Date.now();
        var newState = {
          isScratching: true,
          start: time,
          end: time,
          docX,
          docY,
          x,
          y,
          dx: 0,
          dy: 0,
          elH: el.offsetHeight,
          elW: el.offsetWidth,
          elX,
          elY
        };
        refState.current = newState;
        (paramsRef.current.onScratchStart || noop)(newState);
        setState(newState);
        on(window, "mousemove", onMouseMove);
        on(window, "touchmove", onTouchMove);
        on(window, "mouseup", onMouseUp);
        on(window, "touchend", onTouchEnd);
      };
      var onMouseDown = function(event) {
        refScratching.current = true;
        startScratching(event.pageX, event.pageY);
      };
      var onTouchStart = function(event) {
        refScratching.current = true;
        startScratching(event.changedTouches[0].pageX, event.changedTouches[0].pageY);
      };
      on(el, "mousedown", onMouseDown);
      on(el, "touchstart", onTouchStart);
      return function() {
        off(el, "mousedown", onMouseDown);
        off(el, "touchstart", onTouchStart);
        off(window, "mousemove", onMouseMove);
        off(window, "touchmove", onTouchMove);
        off(window, "mouseup", onMouseUp);
        off(window, "touchend", onTouchEnd);
        if (refAnimationFrame.current)
          cancelAnimationFrame(refAnimationFrame.current);
        refAnimationFrame.current = null;
        refScratching.current = false;
        refState.current = { isScratching: false };
        setState(refState.current);
      };
    }, [el, disabled, paramsRef]);
    return [setEl, state];
  };
  var useScratch_default = useScratch;

  // node_modules/react-use/esm/useSlider.js
  init_react();
  var useSlider = function(ref, options3) {
    if (options3 === void 0) {
      options3 = {};
    }
    var isMounted = useMountedState();
    var isSliding = useRef(false);
    var valueRef = useRef(0);
    var frame = useRef(0);
    var _a = useSetState_default({
      isSliding: false,
      value: 0
    }), state = _a[0], setState = _a[1];
    valueRef.current = state.value;
    useEffect(function() {
      if (isBrowser) {
        var styles = options3.styles === void 0 ? true : options3.styles;
        var reverse_1 = options3.reverse === void 0 ? false : options3.reverse;
        if (ref.current && styles) {
          ref.current.style.userSelect = "none";
        }
        var startScrubbing_1 = function() {
          if (!isSliding.current && isMounted()) {
            (options3.onScrubStart || noop)();
            isSliding.current = true;
            setState({ isSliding: true });
            bindEvents_1();
          }
        };
        var stopScrubbing_1 = function() {
          if (isSliding.current && isMounted()) {
            (options3.onScrubStop || noop)(valueRef.current);
            isSliding.current = false;
            setState({ isSliding: false });
            unbindEvents_1();
          }
        };
        var onMouseDown_1 = function(event) {
          startScrubbing_1();
          onMouseMove_1(event);
        };
        var onMouseMove_1 = options3.vertical ? function(event) {
          return onScrub_1(event.clientY);
        } : function(event) {
          return onScrub_1(event.clientX);
        };
        var onTouchStart_1 = function(event) {
          startScrubbing_1();
          onTouchMove_1(event);
        };
        var onTouchMove_1 = options3.vertical ? function(event) {
          return onScrub_1(event.changedTouches[0].clientY);
        } : function(event) {
          return onScrub_1(event.changedTouches[0].clientX);
        };
        var bindEvents_1 = function() {
          on(document, "mousemove", onMouseMove_1);
          on(document, "mouseup", stopScrubbing_1);
          on(document, "touchmove", onTouchMove_1);
          on(document, "touchend", stopScrubbing_1);
        };
        var unbindEvents_1 = function() {
          off(document, "mousemove", onMouseMove_1);
          off(document, "mouseup", stopScrubbing_1);
          off(document, "touchmove", onTouchMove_1);
          off(document, "touchend", stopScrubbing_1);
        };
        var onScrub_1 = function(clientXY) {
          cancelAnimationFrame(frame.current);
          frame.current = requestAnimationFrame(function() {
            if (isMounted() && ref.current) {
              var rect = ref.current.getBoundingClientRect();
              var pos = options3.vertical ? rect.top : rect.left;
              var length_1 = options3.vertical ? rect.height : rect.width;
              if (!length_1) {
                return;
              }
              var value2 = (clientXY - pos) / length_1;
              if (value2 > 1) {
                value2 = 1;
              } else if (value2 < 0) {
                value2 = 0;
              }
              if (reverse_1) {
                value2 = 1 - value2;
              }
              setState({
                value: value2
              });
              (options3.onScrub || noop)(value2);
            }
          });
        };
        on(ref.current, "mousedown", onMouseDown_1);
        on(ref.current, "touchstart", onTouchStart_1);
        return function() {
          off(ref.current, "mousedown", onMouseDown_1);
          off(ref.current, "touchstart", onTouchStart_1);
        };
      } else {
        return void 0;
      }
    }, [ref, options3.vertical]);
    return state;
  };
  var useSlider_default = useSlider;

  // node_modules-included/catpow/src/hooks/useThrottle.jsx
  init_react();
  var { useEffect: useEffect2, useRef: useRef2 } = react_default;
  var useThrottle = (callback, interval, deps) => {
    const ref = useRef2(false);
    useEffect2(() => {
      if (ref.current) {
        const timer = setTimeout(callback, interval);
        return () => clearTimeout(timer);
      }
      ref.current = true;
      callback();
      setTimeout(() => {
        ref.current = false;
      }, interval);
    }, deps);
  };

  // node_modules-included/catpow/src/component/Bem.tsx
  init_react();
  var applyBem = (component, { ...ctx }) => {
    if (Array.isArray(component)) {
      return component.map((child) => applyBem(child, ctx));
    }
    if (!isValidElement(component)) {
      return component;
    }
    if (component.type == react_default.Fragment || component.type == "template") {
      return cloneElement(component, component?.props || {}, applyBem(component.props.children, ctx));
    }
    let newClassName;
    const {
      props: { className, children }
    } = component;
    if (className) {
      newClassName = className.split(" ").map((className2) => {
        if (className2.slice(0, 2) === "--") {
          return ctx.element + className2;
        }
        if (className2[0] === "-") {
          return ctx.block = ctx.element = ctx.block + className2;
        }
        if (className2[0] === "_") {
          return ctx.element = ctx.element + (ctx.element === ctx.block ? "__" : "-") + className2.slice(1);
        }
        if (className2.slice(-1) === "-") {
          return ctx.block = ctx.element = ctx.prefix + "-" + className2.slice(0, -1);
        }
        if (className2.slice(-1) === "_") {
          return ctx.element = ctx.block + "__" + className2.slice(0, -1);
        }
        return className2;
      }).join(" ");
      if (newClassName === className) {
        const matches = ctx.prefix && className.match(new RegExp(`\\b((${ctx.prefix.replaceAll("-", "\\-")})\\-[a-z]+(\\-[a-z]+)*)(__[a-z]+(\\-[a-z]+)*)?\\b`)) || className.match(/\b(([a-z]+)\-[a-z]+(\-[a-z]+)*)(__[a-z]+(\-[a-z]+)*)?\b/);
        if (!matches) {
          return component;
        }
        if (!matches[1].startsWith(ctx.prefix)) {
          ctx.prefix = matches[2];
        }
        ctx.block = matches[1];
        ctx.element = matches[0];
      }
    } else if (typeof component.type === "string") {
      newClassName = ctx.element = ctx.element + (ctx.element === ctx.block ? "__" : "-") + component.type;
    } else {
      return component;
    }
    if (children == null) {
      return cloneElement(component, { ...component.props, className: newClassName });
    }
    return cloneElement(component, { ...component.props, className: newClassName }, applyBem(children, ctx));
  };
  var Bem = ({ prefix = "cp", block, element, children }) => {
    if (element == null && block != null) {
      element = block;
    }
    if (block == null && element != null) {
      block = element.split("__")[0];
    }
    const ctx = { prefix, block, element };
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, applyBem(children, ctx));
  };

  // node_modules-included/catpow/src/component/Input/PositionInput.jsx
  init_react();
  var PositionInput = (props) => {
    const { className = "cp-positioninput", width = 100, height = 100, margin = 10, grid: grid2 = 10, snap = false, r: r2 = 6, onChange, ...otherProps } = props;
    const { x = 50, y = 50 } = props.value || {};
    const [ref, state] = useScratch_default();
    const [pos, setPos] = useState({ x, y });
    useThrottle(() => onChange({ x: pos.x, y: pos.y }), 50, [pos.x, pos.y]);
    useEffect(() => {
      const { x: ox, y: oy, dx, dy, elW, elH } = state;
      if (!state.isScratching) {
        return;
      }
      let x2 = parseInt(Math.max(0, Math.min((width + margin * 2) * (ox + dx) / elW - margin, width)));
      let y2 = parseInt(Math.max(0, Math.min((height + margin * 2) * (oy + dy) / elH - margin, height)));
      if (isNaN(x2) || isNaN(y2)) {
        return;
      }
      if (snap) {
        x2 = Math.round(x2 / grid2) * grid2;
        y2 = Math.round(y2 / grid2) * grid2;
      }
      setPos({ x: x2, y: y2 });
    }, [state.dx, state.dy]);
    return /* @__PURE__ */ wp.element.createElement(Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className, ref, ...otherProps }, /* @__PURE__ */ wp.element.createElement(
      "svg",
      {
        className: "_body",
        width: width + margin * 2,
        height: height + margin * 2,
        viewBox: `0 0 ${width + margin * 2} ${height + margin * 2}`,
        xmlns: "http://www.w3.org/2000/svg",
        style: { cursor: state.isScratching ? "grabbing" : "grab" }
      },
      /* @__PURE__ */ wp.element.createElement("rect", { className: "_bg", x: margin, y: margin, width, height, fill: "none", stroke: "currentColor", strokeOpacity: 0.5 }),
      /* @__PURE__ */ wp.element.createElement("circle", { fill: "none", stroke: "currentColor", strokeOpacity: 0.75, className: "_circle", cx: pos.x + margin, cy: pos.y + margin, r: r2 }),
      /* @__PURE__ */ wp.element.createElement("circle", { fill: "currentColor", className: "_dot", cx: pos.x + margin, cy: pos.y + margin, r: 2 }),
      grid2 > 0 && /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, Array.from({ length: Math.floor(width / grid2) }, (_2, i) => /* @__PURE__ */ wp.element.createElement("line", { key: i, stroke: "currentColor", strokeOpacity: 0.1, className: "_grid", x1: i * grid2 + margin, y1: margin, x2: i * grid2 + margin, y2: height + margin })), Array.from({ length: Math.floor(height / grid2) }, (_2, i) => /* @__PURE__ */ wp.element.createElement("line", { key: i, stroke: "currentColor", strokeOpacity: 0.1, className: "_grid", x1: margin, y1: i * grid2 + margin, x2: width + margin, y2: i * grid2 + margin })), /* @__PURE__ */ wp.element.createElement("line", { stroke: "currentColor", strokeOpacity: 0.2, className: "_grid is-center", x1: width / 2 + margin, y1: margin, x2: width / 2 + margin, y2: height + margin }), /* @__PURE__ */ wp.element.createElement("line", { stroke: "currentColor", strokeOpacity: 0.2, className: "_grid is-center", x1: margin, y1: height / 2 + margin, x2: width + margin, y2: height / 2 + margin }))
    )));
  };

  // node_modules-included/catpow/src/component/Input/RangeInput.jsx
  init_react();
  var RangeInputContext = createContext({});
  var RangeInput = (props) => {
    const { className = "cp-rangeinput", steps = { 100: 1 }, snap = false, showInputs = false, values = { value: props.value }, order = [], onChange, children, ...otherProps } = props;
    const ref = useRef(null);
    const { isSliding, value: value2 } = useSlider_default(ref);
    const [isStart, setIsStart] = useState(false);
    const [targetName, setTargetName] = useState(false);
    const cnv = useMemo(() => rangeValueConverter(steps, snap), [steps]);
    const { gt, lt } = useMemo(() => {
      const orderMap = { gt: {}, lt: {} };
      for (let i = 1; i < order.length; i++) {
        orderMap.lt[order[i - 1]] = order[i];
        orderMap.gt[order[i]] = order[i - 1];
      }
      return orderMap;
    }, [order]);
    const onChageCallback = useCallback(
      (key, val) => {
        if (gt[key] != null) {
          val = Math.max(val, values[gt[key]]);
        }
        if (lt[key] != null) {
          val = Math.min(val, values[lt[key]]);
        }
        onChange({ ...values, [key]: val });
      },
      [values, gt, lt, onChange]
    );
    useEffect(() => {
      if (!isSliding) {
        setTargetName(false);
      }
      setIsStart(isSliding);
    }, [isSliding]);
    useThrottle(
      () => {
        if (isStart) {
          setTargetName(
            Object.keys(values).reduce((p, c) => {
              if (p === null || Math.abs(cnv.getProgress(values[c]) - value2) < Math.abs(cnv.getProgress(values[p]) - value2)) {
                return c;
              }
              return p;
            }, null)
          );
          setIsStart(false);
        }
        if (targetName && onChange) {
          onChageCallback(targetName, cnv.getValue(value2));
        }
      },
      50,
      [value2]
    );
    const positions = Object.keys(values).reduce((p, c) => ({ ...p, ["--pos-" + c]: cnv.getProgress(values[c]) }), {});
    positions["--min-pos"] = Math.min(...Object.values(positions));
    positions["--max-pos"] = Math.max(...Object.values(positions));
    return /* @__PURE__ */ wp.element.createElement(RangeInputContext.Provider, { value: { values } }, /* @__PURE__ */ wp.element.createElement(Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className, style: positions }, /* @__PURE__ */ wp.element.createElement("div", { className: "_bar" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_body", ref }, /* @__PURE__ */ wp.element.createElement("div", { className: "_range" }), Object.keys(values).map((name) => {
      return /* @__PURE__ */ wp.element.createElement("div", { className: clsx_default("_control", `is-control-${name}`), style: { "--pos": positions["--pos-" + name] }, key: name }, /* @__PURE__ */ wp.element.createElement("div", { className: "_value" }, values[name]));
    }))), showInputs && /* @__PURE__ */ wp.element.createElement("div", { className: "_inputs" }, Object.keys(values).map((name) => {
      return /* @__PURE__ */ wp.element.createElement("div", { className: clsx_default("_item", `is-input-${name}`) }, /* @__PURE__ */ wp.element.createElement("input", { type: "number", value: values[name], className: "_input", onChange: (e) => onChageCallback(name, e.target.value) }));
    })))));
  };

  // node_modules-included/catpow/src/component/Portal.jsx
  init_react();
  init_react_dom();
  var Portal = (props) => {
    const { children, trace } = props;
    const { render: render2, useState: useState9, useMemo: useMemo12, useCallback: useCallback4, useEffect: useEffect7, useRef: useRef3 } = react_default;
    const { createPortal: createPortal2 } = react_dom_default;
    const ref = useRef3({ contents: false, setContents: () => {
    } });
    const el = useMemo12(() => {
      if (props.id) {
        const exEl = document.getElementById(props.id);
        if (exEl) {
          return exEl;
        }
      }
      const el2 = document.createElement("div");
      if (props.id) {
        el2.id = props.id;
      }
      if (props.className) {
        el2.className = props.className;
      }
      if (props.container) {
        document.querySelector(props.container).appendChild(el2);
      } else {
        document.body.appendChild(el2);
      }
      return el2;
    }, []);
    useEffect7(() => {
      const { trace: trace2 } = props;
      if (!trace2) {
        return;
      }
      el.style.position = "absolute";
      const timer = setInterval(() => {
        if (trace2.getBoundingClientRect) {
          const bnd = trace2.getBoundingClientRect();
          el.style.left = window.scrollX + bnd.left + "px";
          el.style.top = window.scrollY + bnd.top + "px";
          el.style.width = bnd.width + "px";
          el.style.height = bnd.height + "px";
        }
      }, 50);
      return () => clearInterval(timer);
    }, [props.trace]);
    return createPortal2(children, el);
  };

  // ../blocks/_init/init/CP/components/SelectBlendMode.jsx
  var { __: __2 } = wp.i18n;
  var options = [
    { value: "normal", label: __2("\u901A\u5E38", "catpow") },
    { value: "multiply", label: __2("\u4E57\u7B97", "catpow") },
    { value: "screen", label: __2("\u30B9\u30AF\u30EA\u30FC\u30F3", "catpow") },
    { value: "overlay", label: __2("\u30AA\u30FC\u30D0\u30FC\u30EC\u30A4", "catpow") },
    { value: "darken", label: __2("\u6BD4\u8F03\uFF08\u6697\uFF09", "catpow") },
    { value: "lighten", label: __2("\u6BD4\u8F03\uFF08\u660E\uFF09", "catpow") },
    { value: "color-dodge", label: __2("\u8986\u3044\u713C\u304D", "catpow") },
    { value: "color-burn", label: __2("\u713C\u304D\u8FBC\u307F", "catpow") },
    { value: "hard-light", label: __2("\u30CF\u30FC\u30C9\u30E9\u30A4\u30C8", "catpow") },
    { value: "soft-light", label: __2("\u30BD\u30D5\u30C8\u30E9\u30A4\u30C8", "catpow") },
    { value: "difference", label: __2("\u5DEE\u306E\u7D76\u5BFE\u5024", "catpow") },
    { value: "exclusion", label: __2("\u9664\u5916", "catpow") },
    { value: "hue", label: __2("\u8272\u76F8", "catpow") },
    { value: "saturation", label: __2("\u5F69\u5EA6", "catpow") },
    { value: "color", label: __2("\u30AB\u30E9\u30FC", "catpow") },
    { value: "luminosity", label: __2("\u660E\u5EA6", "catpow") }
  ];
  var SelectBlendMode = (props) => {
    const { SelectControl } = wp.components;
    return /* @__PURE__ */ wp.element.createElement(SelectControl, { label: props.label, onChange: props.onChange, value: props.value, options });
  };

  // ../blocks/_init/init/CP/components/SelectThemeColor.jsx
  var SelectThemeColor = (props) => {
    const { onChange } = props;
    const { useCallback: useCallback4, useMemo: useMemo12, Fragment: Fragment2 } = wp.element;
    const { Icon: Icon3 } = wp.components;
    const classes = bem("cp-selectthemecolor");
    const proxy = useMemo12(() => CP.colorClassProxy(props.selected), [props.selected]);
    const data = useMemo12(() => CP.parseColorClass(proxy.h), [proxy.h]);
    const ColorSelections = useCallback4(
      (props2) => {
        const { fixed = false, absolute = false, relative = false, active = false, proxy: proxy2 } = props2;
        const { h, s, l } = proxy2;
        return /* @__PURE__ */ wp.element.createElement("ul", { className: classes.colors({ "is-color-fixed": fixed, "is-color-absolute": absolute, "is-color-relative": relative, "is-active": active }) }, /* @__PURE__ */ wp.element.createElement("li", { className: classes.colors.icon({ active }) }, /* @__PURE__ */ wp.element.createElement(Icon3, { icon: fixed ? "lock" : absolute ? "media-default" : "excerpt-view" })), Array.from(Array(13), (v, value2) => {
          const colorClass = CP.generateColorClass({
            fixed,
            absolute,
            relative,
            value: value2
          });
          const active2 = kebabToCamel(colorClass) === h;
          return /* @__PURE__ */ wp.element.createElement(
            "li",
            {
              className: classes.colors.item(colorClass, s, l, { "is-active": active2 }),
              onClick: () => {
                proxy2.h = !active2 && colorClass;
                onChange(proxy2);
              },
              key: colorClass
            },
            " "
          );
        }));
      },
      [onChange]
    );
    const ToneSelections = useCallback4(
      (props2) => {
        const { proxy: proxy2 } = props2;
        const { h, s, l } = proxy2;
        const hsl = { h, s, l };
        return /* @__PURE__ */ wp.element.createElement("ul", { className: classes.tones() }, ["s", "l"].map((r2) => /* @__PURE__ */ wp.element.createElement(Fragment2, { key: r2 }, /* @__PURE__ */ wp.element.createElement("li", { className: classes.colors.icon({ "is-active": !!hsl[r2] }) }, /* @__PURE__ */ wp.element.createElement(CP.ConfigIcon, { icon: { s: "contrast", l: "light" }[r2] })), Array.from(Array(5), (v, index) => {
          const value2 = index - 2;
          const toneClass = CP.generateToneClass({ [r2]: true, value: value2 });
          const active = kebabToCamel(toneClass) === hsl[r2];
          return /* @__PURE__ */ wp.element.createElement(
            "li",
            {
              className: classes.tones.item(h, r2 === "s" ? l : s, toneClass, { "is-active": active }),
              onClick: () => {
                proxy2[r2] = !active && toneClass;
                onChange(proxy2);
              },
              key: toneClass
            },
            " "
          );
        }))));
      },
      [onChange]
    );
    return /* @__PURE__ */ wp.element.createElement("div", { className: classes() }, /* @__PURE__ */ wp.element.createElement(ColorSelections, { proxy, fixed: true, active: data.fixed }), /* @__PURE__ */ wp.element.createElement(ColorSelections, { proxy, absolute: true, active: data.absolute }), /* @__PURE__ */ wp.element.createElement(ColorSelections, { proxy, relative: true, active: data.relative }), /* @__PURE__ */ wp.element.createElement(ToneSelections, { proxy }));
  };

  // ../blocks/_init/init/CP/components/SelectColors.jsx
  var SelectColors = (props) => {
    const { useState: useState9, useRef: useRef3, useReducer: useReducer4, useCallback: useCallback4 } = wp.element;
    const { ColorPicker, ColorPalette, Popover: Popover2 } = wp.components;
    const { onChange } = props;
    const [index, setIndex] = useState9(-1);
    const init = useCallback4((colors2) => {
      const colorValues = colors2.map((color) => {
        if (typeof color === "string") {
          return color;
        }
        if ("h" in color) {
          if ("a" in color) {
            return `hsla(${color.h},${color.s},${color.l},${color.a})`;
          }
          return `hsl(${color.h},${color.s},${color.l})`;
        }
        if ("a" in color) {
          return `rgba(${color.r},${color.g},${color.b},${color.a})`;
        }
        return `rgba(${color.r},${color.g},${color.b})`;
      });
      return colorValues.map((color) => {
        return { name: color, color };
      });
    }, []);
    const reducer = useCallback4((colors2, action) => {
      const { index: index2, color } = action;
      const newColors = [...colors2];
      newColors.splice(index2, 1, { name: color, color });
      return newColors;
    }, []);
    const [colors, updateColors] = useReducer4(reducer, props.colors, init);
    const onChangeOfColorPalette = useCallback4(
      (value2) => {
        setIndex(colors.findIndex((color) => color.color == value2));
      },
      [colors]
    );
    const onChangeOfColorPicker = useCallback4(
      (value2) => {
        updateColors({ index, color: value2.hex });
        onChange(index, value2);
      },
      [onChange, index, updateColors]
    );
    return /* @__PURE__ */ wp.element.createElement("div", null, /* @__PURE__ */ wp.element.createElement(ColorPalette, { colors, value: index > -1 ? colors[index].color : "rgba(0,0,0,0)", onChange: onChangeOfColorPalette, disableCustomColors: true }), index > -1 && /* @__PURE__ */ wp.element.createElement(Popover2, { onClose: () => setIndex(-1) }, /* @__PURE__ */ wp.element.createElement(ColorPicker, { color: colors[index].color, onChangeComplete: onChangeOfColorPicker })));
  };

  // ../blocks/_init/init/CP/components/SelectButtons.jsx
  var SelectButtons = (props) => {
    const { BaseControl: BaseControl3, Button: Button2, ButtonGroup } = wp.components;
    return /* @__PURE__ */ wp.element.createElement(BaseControl3, { label: props.label, help: props.help, id: "cp-slectbuttons-" + wp.compose.useInstanceId(SelectButtons) }, /* @__PURE__ */ wp.element.createElement("div", { className: "cp-selectbuttons" }, /* @__PURE__ */ wp.element.createElement(ButtonGroup, null, props.options.map((option) => {
      const [, icon, label] = option.label.match(/^(?::([\w\-]+):)?(.*)$/u);
      return /* @__PURE__ */ wp.element.createElement(
        Button2,
        {
          icon,
          onClick: () => props.onChange(props.selected === option.value && !props.required ? null : option.value),
          isPrimary: props.selected === option.value,
          key: option.value
        },
        label
      );
    }))));
  };

  // ../blocks/_init/init/CP/components/SelectGridButtons.jsx
  var { useMemo: useMemo2 } = wp.element;
  var SelectGridButtons = (props) => {
    const { Icon: Icon3, BaseControl: BaseControl3 } = wp.components;
    const options3 = useMemo2(() => {
      return props.options.map((option) => {
        const [, icon, label] = option.label.match(/^(?::([\w\-]+):)?(.*)$/u);
        return {
          ...option,
          icon,
          label
        };
      });
    }, [props.options]);
    const maxStrlen = options3.reduce((acc, cur) => Math.max(acc, cur.label.length + cur.label.replace(/[ -~]+/, "").length), 3);
    const colNum = Math.min(6, Math.floor(36 / (maxStrlen + 2)));
    return /* @__PURE__ */ wp.element.createElement(BaseControl3, { label: props.label, help: props.help, id: "cp-selectgridbuttons-" + wp.compose.useInstanceId(SelectGridButtons) }, /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("ul", { className: "cp-selectgridbuttons has-columns-" + colNum }, props.options.map((option) => {
      const [, icon, label] = option.label.match(/^(?::([\w\-]+):)?(.*)$/u);
      return /* @__PURE__ */ wp.element.createElement(
        "li",
        {
          onClick: () => props.onChange(props.selected === option.value && !props.required ? null : option.value),
          className: clsx("_item", props.selected === option.value && "is-active"),
          key: option.value
        },
        icon && /* @__PURE__ */ wp.element.createElement(Icon3, { icon }),
        label && /* @__PURE__ */ wp.element.createElement("span", { className: "_label" }, label)
      );
    }))));
  };

  // ../blocks/_init/init/CP/components/SelectResponsiveImage.jsx
  var { useState: useState2, useMemo: useMemo3 } = wp.element;
  var SelectResponsiveImage = (props) => {
    const {
      className = "cp-selectresponsiveimage",
      controlClassName = "cp-selectresponsiveimage-controls",
      type,
      attributes,
      setAttributes,
      itemKeys,
      keys = {},
      size,
      devices: devices2,
      device,
      showSelectPictureSources = false,
      isTemplate,
      ...otherProps
    } = props;
    const { Icon: Icon3 } = wp.components;
    const [isOpen, setIsOpen] = useState2(false);
    let onClick;
    const item = (itemKeys ? CP.getTheItem(props) : attributes) || {};
    const save = (data) => {
      if (itemKeys) {
        const targetItem = CP.getTheItem(props);
        if (!targetItem) {
          return;
        }
        Object.assign(targetItem, data);
        CP.saveItem(props);
      } else {
        setAttributes(data);
      }
    };
    if (device) {
      const sizeData = CP.devices[device];
      onClick = (e) => CP.selectImage(
        function({ src }) {
          if (keys.sources) {
            const sources = item[keys.sources] || [];
            const source = sources.find((source2) => source2.device === device);
            if (source) {
              source.srcset = src;
            } else {
              sources.push({ device, srcset: src });
            }
            save({ [keys.sources]: JSON.parse(JSON.stringify(sources)) });
          } else {
            const srcset = item[keys.srcset] || "";
            if (srcset.match(sizeData.reg)) {
              item[keys.srcset] = srcset.replace(sizeData.reg, src + sizeData.rep);
            } else {
              item[keys.srcset] = srcset ? srcset + "," + src + sizeData.rep : src + sizeData.rep;
            }
            save({ [keys.srcset]: item[keys.srcset] });
          }
        },
        { keys: { src: "src" }, type, size: sizeData.media_size }
      );
    } else {
      onClick = (e) => {
        CP.selectImage(
          function(data) {
            save(data);
          },
          { keys, type, size, devices: devices2 }
        );
      };
    }
    if (isTemplate && keys?.code && item?.[keys.code]) {
      return /* @__PURE__ */ wp.element.createElement(CP.DummyImage, { text: item[keys.code] });
    }
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, showSelectPictureSources ? /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(CP.ResponsiveImageBody, { ...props, className, item, keys }), /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className: clsx(controlClassName, { "is-open": isOpen }) }, /* @__PURE__ */ wp.element.createElement(Icon3, { icon: "edit", onClick: () => setIsOpen(!isOpen) }), /* @__PURE__ */ wp.element.createElement("div", { className: "_body", ...{ inert: isOpen ? null : "" } }, /* @__PURE__ */ wp.element.createElement(CP.SelectPictureSources, { ...{ attributes, setAttributes, itemKeys, keys, size, devices: devices2 } }))))) : /* @__PURE__ */ wp.element.createElement(CP.ResponsiveImageBody, { ...props, className, item, keys, style: { pointerEvents: "auto" }, onClick }));
  };

  // ../blocks/_init/init/CP/components/ResponsiveImage.jsx
  var ResponsiveImage = (props) => {
    const { className = "cp-responsiveimage", attributes, setAttributes, itemKeys, keys, sizes, devices: devices2, device, isTemplate, ...otherProps } = props;
    const item = itemKeys ? CP.getTheItem(props) : attributes;
    if (isTemplate && keys?.code && item?.[keys?.code]) {
      return item?.[keys?.code];
    }
    return /* @__PURE__ */ wp.element.createElement(ResponsiveImageBody, { ...props, className, item });
  };
  var ResponsiveImageBody = (props) => {
    const { className = "cp-responsiveimage", attributes, setAttributes, itemKeys, keys, devices: devices2, device, isTemplate, item, size, ...otherProps } = props;
    let { sizes } = props;
    delete otherProps.sizes;
    const primaryClassName = className.split(" ")[0];
    if (item?.[keys?.mime] === "application/pdf") {
      return /* @__PURE__ */ wp.element.createElement("iframe", { className: className + " is-pdf", src: item?.[keys?.src], "data-mime": item?.[keys?.mime], ...otherProps });
    }
    const type = item?.[keys?.mime] ? item?.[keys?.mime].split("/")[0] : "image";
    if (type == "audio") {
      return /* @__PURE__ */ wp.element.createElement("audio", { className: className + " is-audio", src: item?.[keys?.src], "data-mime": item?.[keys?.mime], ...otherProps });
    }
    if (item?.[keys?.srcset] && !sizes) {
      if (device) {
        sizes = CP.devices[device].sizes_value;
      } else {
        sizes = CP.getImageSizesForDevices(devices2 || ["sp", "pc"]);
      }
    }
    if (type == "video") {
      const videoAtts = {
        "data-mime": item?.[keys?.mime],
        autoplay: 1,
        loop: 1,
        playsinline: 1,
        muted: 1
      };
      if (keys?.sources) {
        if (device) {
          const source = item?.[keys?.sources] && item?.[keys?.sources].find((source2) => source2.device === device) || {
            srcset: wpinfo.theme_url + "/images/dummy.mp4"
          };
          return /* @__PURE__ */ wp.element.createElement("video", { className: className + " is-video", src: source.srcset, ...videoAtts, ...otherProps });
        }
        return /* @__PURE__ */ wp.element.createElement("video", { className: className + " is-picture", ...videoAtts, ...otherProps }, item?.[keys?.sources] && item?.[keys?.sources].map((source) => /* @__PURE__ */ wp.element.createElement("source", { src: source.srcset, media: CP.devices[source.device].media_query, "data-device": source.device, key: source.device })), /* @__PURE__ */ wp.element.createElement("source", { src: item?.[keys?.src] }));
      }
      return /* @__PURE__ */ wp.element.createElement("video", { className: className + " is-video", src: item?.[keys?.src], ...videoAtts, ...otherProps });
    }
    var src = CP.imageSrcOrDummy(keys?.src ? item?.[keys?.src] : keys?.url && item?.[keys?.url] ? item?.[keys?.url].slice(4, -1) : null, size);
    if (keys?.sources) {
      if (device) {
        const source = item?.[keys?.sources] && item?.[keys?.sources].find((source2) => source2.device === device) || {
          srcset: wpinfo.theme_url + "/images/dummy.jpg"
        };
        return /* @__PURE__ */ wp.element.createElement("picture", { className: className + " is-picture", ...otherProps }, /* @__PURE__ */ wp.element.createElement("img", { className: primaryClassName + "-img", src: source.srcset, alt: item?.[keys?.alt] }));
      }
      return /* @__PURE__ */ wp.element.createElement("picture", { className: className + " is-picture", ...otherProps }, item?.[keys?.sources] && item?.[keys?.sources].sort(({ device: d1 }, { device: d2 }) => CP.devices[d1].width - CP.devices[d2].width).map((source) => /* @__PURE__ */ wp.element.createElement("source", { srcSet: source.srcset, media: CP.devices[source.device].media_query, "data-device": source.device, key: source.device })), /* @__PURE__ */ wp.element.createElement("img", { className: primaryClassName + "-img", src, alt: item?.[keys?.alt] }));
    }
    return /* @__PURE__ */ wp.element.createElement("img", { className: className + " is-img", src, alt: item?.[keys?.alt], srcSet: keys?.srcset && item?.[keys?.srcset], sizes, "data-mime": keys?.mime && item?.[keys?.mime], ...otherProps });
  };

  // ../blocks/_init/init/CP/components/ResponsiveItemSizeInput.jsx
  init_react();
  var valueToSizes = (val) => {
    const [, vw, rem] = val && val.match(/^min\((\d+)vw,([\d\.]+)rem\)$/) || [, 0, 0];
    return { vw, rem };
  };
  var sizesToValue = (size) => {
    let { vw, rem } = size;
    return `min(${vw}vw,${rem}rem)`;
  };
  var ResponsiveItemSizeInput = (props) => {
    const { value: value2, steps = { 4: 0, 100: 2 }, order = ["rem", "vw"], snap = true, onChange } = props;
    const [sizes, setSizes] = useState(valueToSizes(value2));
    useThrottle(
      () => {
        onChange(sizesToValue(sizes));
      },
      100,
      [sizes]
    );
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "cp" }, /* @__PURE__ */ wp.element.createElement("div", { className: "responsiveitemsizeinput-" }, /* @__PURE__ */ wp.element.createElement(RangeInput, { values: sizes, steps, order, snap, onChange: (size) => setSizes(size) }), /* @__PURE__ */ wp.element.createElement("div", { className: "_previews", style: { "--rem": sizes.rem, "--vw": sizes.vw } }, /* @__PURE__ */ wp.element.createElement("div", { className: "-preview is-preview-pc is-preview-rem" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement("output", { className: "_value" }, sizes.rem, "rem"))), sizes.rem * 4 < sizes.vw ? /* @__PURE__ */ wp.element.createElement("div", { className: "-preview is-preview-sp is-preview-rem" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement("output", { className: "_value" }, sizes.rem, "rem"))) : /* @__PURE__ */ wp.element.createElement("div", { className: "-preview is-preview-sp is-preview-vw" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement("output", { className: "_value" }, sizes.vw, "vw"))))));
  };

  // ../blocks/_init/init/CP/components/ResponsiveSizeInput.jsx
  init_react();
  var valueToSizes2 = (val) => {
    const [, vw, rem] = val && val.match(/^min\((\d+)vw,([\d\.]+)rem,100%\)$/) || [, 0, 0];
    return { vw, rem };
  };
  var sizesToValue2 = (size) => {
    let { vw, rem } = size;
    return `min(${vw}vw,${rem}rem,100%)`;
  };
  var ResponsiveSizeInput = (props) => {
    const { value: value2, steps = { 10: 0, 100: 2 }, order = ["rem", "vw"], snap = true, onChange } = props;
    const [sizes, setSizes] = useState(valueToSizes2(value2));
    useThrottle(
      () => {
        onChange(sizesToValue2(sizes));
      },
      100,
      [sizes]
    );
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "cp" }, /* @__PURE__ */ wp.element.createElement("div", { className: "responsivesizeinput-" }, /* @__PURE__ */ wp.element.createElement(RangeInput, { values: sizes, steps, order, snap, onChange: (size) => setSizes(size) }), /* @__PURE__ */ wp.element.createElement("div", { className: "_previews", style: { "--rem": sizes.rem, "--vw": sizes.vw } }, /* @__PURE__ */ wp.element.createElement("div", { className: "-preview is-preview-pc is-preview-rem" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement("output", { className: "_value" }, sizes.rem, "rem"))), sizes.rem * 4 < sizes.vw ? /* @__PURE__ */ wp.element.createElement("div", { className: "-preview is-preview-sp is-preview-rem" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement("output", { className: "_value" }, sizes.rem, "rem"))) : /* @__PURE__ */ wp.element.createElement("div", { className: "-preview is-preview-sp is-preview-vw" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement("output", { className: "_value" }, sizes.vw, "vw"))))));
  };

  // ../blocks/_init/init/CP/components/SelectPictureSources.jsx
  var SelectPictureSources = (props) => {
    const { Icon: Icon3 } = wp.components;
    const {
      devices: devices2 = ["tb", "sp"],
      keys = {
        mime: "mime",
        src: "src",
        alt: "alt",
        srcset: "srcset",
        sources: "sources"
      },
      compact = false
    } = props;
    return /* @__PURE__ */ wp.element.createElement(Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className: clsx_default("cp-selectpicturesources", { "is-compact": compact }) }, /* @__PURE__ */ wp.element.createElement("div", { className: "_item", style: { gridColumn: `span ${devices2.length}` } }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement(Icon3, { icon: CP.devices.pc.icon })), /* @__PURE__ */ wp.element.createElement(CP.SelectResponsiveImage, { ...props, className: "-image is-device-pc", keys, devices: devices2 })), devices2.map((device) => /* @__PURE__ */ wp.element.createElement("div", { className: "_item", key: device }, /* @__PURE__ */ wp.element.createElement("div", { className: "_label" }, /* @__PURE__ */ wp.element.createElement(Icon3, { icon: CP.devices[device].icon })), /* @__PURE__ */ wp.element.createElement(CP.SelectResponsiveImage, { ...props, className: clsx_default("-image", `is-device-${device}`), keys, devices: devices2, device })))));
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/index.js
  var BackgroundImageDataGenerators_exports = {};
  __export(BackgroundImageDataGenerators_exports, {
    air: () => air,
    bubble: () => bubble,
    check: () => check,
    custom: () => custom,
    dots: () => dots,
    grid: () => grid,
    ice: () => ice,
    prepared: () => prepared,
    ripple: () => ripple,
    stripe: () => stripe
  });

  // node_modules-included/catpow/src/scssc/settings.js
  var colorRoles = {
    b: {
      name: "background",
      default: { h: 0, c: 0, l: 1, a: 1 },
      extend: true,
      invert: "m"
    },
    s: {
      name: "sheet",
      default: { h: 0, c: 0, l: 0.95, a: 1 },
      extend: true,
      invert: "a"
    },
    t: {
      name: "text",
      default: { h: 0, c: 0, l: 0.4, a: 1 },
      extend: true,
      invert: "i"
    },
    h: {
      name: "highlight",
      default: { h: 6, c: 0.4, l: 0.33, a: 1 },
      extend: true,
      invert: "e"
    },
    m: {
      name: "main",
      default: { h: 30, c: 0.1, l: 0.2, a: 1 },
      extend: true,
      invert: "b"
    },
    a: {
      name: "accent",
      default: { h: 32, c: 0.4, l: 0.5, a: 1 },
      extend: true,
      invert: "s"
    },
    i: {
      name: "inside",
      default: { h: 0, c: 0, l: 1, a: 1 },
      extend: true,
      invert: "t"
    },
    e: {
      name: "emphasis",
      default: { h: 12, c: 0.4, l: 0.5, a: 1 },
      extend: true,
      invert: "h"
    },
    l: {
      name: "line",
      default: { h: 0, c: 0, l: 0.4, a: 1 },
      extend: true,
      invert: "r"
    },
    r: {
      name: "rule",
      default: { h: 0, c: 0, l: 1, a: 1 },
      extend: true,
      invert: "l"
    },
    lt: {
      name: "light",
      default: { h: 0, c: 0, l: 1, a: 0.6 },
      extend: false,
      invert: null
    },
    lst: {
      name: "lust",
      default: { h: 0, c: 0, l: 1, a: 0.9 },
      extend: false,
      invert: null
    },
    sh: {
      name: "shade",
      default: { h: 0, c: 0, l: 0, a: 0.2 },
      extend: false,
      invert: null
    },
    shd: {
      name: "shadow",
      default: { h: 0, c: 0, l: 0, a: 0.3 },
      extend: false,
      invert: null
    }
  };

  // node_modules-included/catpow/src/scssc/translateColor.js
  var translateColor = (color, tint, alpha) => {
    const availableToneKeys = {};
    for (const key of Object.keys(colorRoles)) {
      availableToneKeys[key] = true;
      if (colorRoles[key].invert) {
        availableToneKeys[key + "x"] = true;
      }
    }
    if (color === "wp") {
      return "var(--wp-admin-theme-color)";
    }
    const matches = color.match(/^([a-z]+)(_|\-\-)?(\-?\d+)?$/);
    if (matches) {
      const key = matches[1];
      const sep = matches[2] || null;
      const staticHue = sep === "--";
      const relativeHue = sep === "_";
      const num = matches[3] || null;
      if (availableToneKeys[key]) {
        const f = (p) => `var(--cp-tones-${key}-${p})`;
        const cf = (p) => `var(--cp-container-tones-${key}-${p})`;
        const rf = (p) => `var(--cp-root-tones-${key}-${p})`;
        const h = num ? staticHue ? num : num === "0" || num === "6" ? f("h") : `calc(${relativeHue ? cf("h") : rf("h")} + var(--cp-tones-hr) * ${num - 6} + var(--cp-tones-hs))` : f("h");
        const c = f("c");
        const l = tint ? `calc(1 - ${f("t")} * ${tint} / 100)` : `${f("l")}`;
        const a = alpha ? `calc(${f("a")} * ${alpha})` : f("a");
        return `oklch(${l} ${c} ${h} / ${a})`;
      }
    } else {
      const matches2 = color.match(/^([a-z]+)\-([a-z]+)$/);
      if (matches2) {
        const [key1, key2] = matches2.slice(1);
        if (availableToneKeys[key1] && availableToneKeys[key2]) {
          const t1 = (tint || 50) / 100;
          const t2 = 1 - t1;
          const f = (p) => `calc(var(--cp-tones-${key1}-${p}) * ${t1} + var(--cp-tones-${key2}-${p}) * ${t2})`;
          const a = alpha ? `calc(${f("a")} * ${alpha})` : f("a");
          return `oklch(${f("l")} ${f("c")} ${f("h")} / ${a})`;
        }
      }
    }
    return color;
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/common.js
  var aParam = { minimum: 1, maximum: 10, default: 5 };
  var rParam = { "@editor": "Angle", default: 0 };
  var wParam = { steps: { 1: 0, 10: 1, 20: 2, 50: 5, 100: 10, 200: 20 }, default: 50 };
  var hParam = { steps: { 1: 0, 10: 1, 20: 2, 50: 5, 100: 10, 200: 20 }, default: 50 };
  var baseGradientParams = {
    useAccentColor: { type: "boolean", default: true },
    useInvertibleColor: { type: "boolean", default: true },
    baseGradientRotate: { "@editor": "Angle", default: 0 },
    baseGradientRange: { steps: { [-180]: 0, [-90]: 30, 90: 15, 180: 30 }, default: 60 }
  };
  var invertParams = {
    invert: { type: "boolean", default: false }
  };
  var contrastParams = {
    contrast: { steps: { 6: 1, 10: 2, 60: 5, 100: 10 }, default: 50 }
  };
  var alphaParams = {
    alpha: { steps: { 6: 1, 10: 2, 60: 5, 100: 10 }, default: 25 }
  };
  var positionParams = {
    position: {
      "@editor": "Position",
      grid: 10,
      width: 100,
      height: 100,
      margin: 10,
      properties: {
        x: { minimum: 0, maximum: 100 },
        y: { minimum: 0, maximum: 100 }
      },
      default: { x: 50, y: 50 }
    }
  };
  var aParams = {
    a: aParam
  };
  var rParams = {
    r: rParam
  };
  var r1Params = {
    r1: rParam
  };
  var r2Params = {
    r2: { ...rParam, default: 90 }
  };
  var wParams = {
    w: wParam
  };
  var hParams = {
    h: hParam
  };
  var seedParams = {
    seed: { minimum: 1, maximum: 100 }
  };
  var getBaseGradientCode = (params) => {
    const {
      useAccentColor = baseGradientParams.useAccentColor.default,
      useInvertibleColor = baseGradientParams.useInvertibleColor.default,
      baseGradientRotate = baseGradientParams.baseGradientRotate.default,
      baseGradientRange = baseGradientParams.baseGradientRange.default,
      colorKey = useInvertibleColor ? useAccentColor ? "sx" : "bx" : useAccentColor ? "a" : "m"
    } = params;
    return `linear-gradient(${baseGradientRotate}deg in oklch,${translateColor(colorKey)},oklch(from ${translateColor(colorKey)} l c calc(h + ${baseGradientRange})))`;
  };
  var complementParams = (params, properties) => ({
    ...Object.keys(properties).reduce((p, c) => ({ ...p, [c]: properties[c].default }), {}),
    ...params
  });

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/prepared.js
  var { __: __3 } = wp.i18n;
  var prepared = {
    label: __3("\u65E2\u5B9A\u753B\u50CF", "catpow"),
    order: 1,
    params: {
      image: { "@editor": "Image" }
    },
    getData(params = {}) {
      const { image } = complementParams(params, prepared.params);
      return {
        image: []
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/custom.js
  var { __: __4 } = wp.i18n;
  var custom = {
    label: __4("\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u753B\u50CF", "catpow"),
    order: 1,
    params: {
      image: { "@editor": "Image" },
      size: {
        properties: {
          type: { enum: ["cover", "contain", "custom"] }
        },
        oneOf: [
          {
            properties: {
              type: { const: "custom" },
              value: { minimum: 10, maximum: 2e3, multipleOf: 10, defaut: 300 }
            }
          },
          {
            properties: {
              type: { enum: ["cover", "contain"] }
            }
          }
        ]
      },
      ...positionParams,
      repeat: {
        enum: ["no-repeat", "repeat-x", "repeat-y", "repeat"],
        default: "repeat"
      }
    },
    getData(params = {}) {
      const {
        image = { url: "" },
        size = "cover",
        position: { x = 50, y = 50 },
        repeat = "repeat"
      } = complementParams(params, custom.params);
      return {
        image: [`url('${image.url}')`],
        size: [size.type === "custom" ? `${size.value}px` : size.type],
        position: [`${x}% ${y}%`],
        repeat: [repeat],
        blendmode: ["normal"]
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/stripe.js
  var { __: __5 } = wp.i18n;
  var stripe = {
    label: __5("\u30B9\u30C8\u30E9\u30A4\u30D7", "catpow"),
    order: 2,
    params: {
      ...baseGradientParams,
      ...rParams,
      w1: wParam,
      w2: wParam,
      ...alphaParams
    },
    getData(params = {}) {
      const { r: r2, w1, w2, alpha } = complementParams(params, stripe.params);
      const gradient1 = `repeating-linear-gradient(${r2}deg,#0000,#0000 ${w1}px,rgba(255,255,255,${alpha / 100}) ${w1}px,rgba(255,255,255,${alpha / 100}) ${w1 + w2}px)`;
      const gradient2 = getBaseGradientCode(params);
      return {
        image: [gradient1, gradient2],
        size: ["cover"],
        blendmode: ["screen", "normal"]
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/grid.js
  var { __: __6 } = wp.i18n;
  var grid = {
    label: __6("\u30B0\u30EA\u30C3\u30C9", "catpow"),
    order: 2,
    params: {
      ...baseGradientParams,
      ...invertParams,
      ...rParams,
      w1: wParam,
      w2: wParam,
      ...alphaParams
    },
    getData(params = {}) {
      const { invert, r: r2, w1, w2, alpha } = complementParams(params, grid.params);
      const c = (alpha2 = 100) => invert ? `rgba(0,0,0,${alpha2 / 100})` : `rgba(255,255,255,${alpha2 / 100})`;
      const image = [
        `repeating-linear-gradient(${r2}deg,${c(0)},${c(0)} ${w1}px,${c(alpha)} ${w1}px,${c(alpha)} ${w1 + w2}px)`,
        `repeating-linear-gradient(${r2 + 90}deg,${c(0)},${c(0)} ${w1}px,${c(alpha)} ${w1}px,${c(alpha)} ${w1 + w2}px)`
      ];
      const blendmode = invert ? ["multiply", "multiply"] : ["screen", "screen"];
      if (invert) {
        image.push(`linear-gradient(#fff, #fff)`);
        blendmode.push("normal");
        image.unshift(getBaseGradientCode(params));
        blendmode.unshift("screen");
      } else {
        image.push(getBaseGradientCode(params));
        blendmode.push("normal");
      }
      return {
        image,
        size: ["cover"],
        blendmode
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/check.js
  var { __: __7 } = wp.i18n;
  var check = {
    label: __7("\u30C1\u30A7\u30C3\u30AF", "catpow"),
    order: 2,
    params: {
      ...baseGradientParams,
      ...r1Params,
      ...r2Params,
      ...wParams,
      ...alphaParams
    },
    getData(params = {}) {
      const { r1, r2, w, alpha } = complementParams(params, check.params);
      const gradient1 = getBaseGradientCode(params);
      const gradient2 = `linear-gradient(rgba(0,0,0,${1 - alpha / 100}),rgba(0,0,0,${1 - alpha / 100}))`;
      const gradient3 = `repeating-linear-gradient(${r1}deg,#000,#000 ${w}px,#fff ${w}px,#fff ${w * 2}px)`;
      const gradient4 = `repeating-linear-gradient(${r2}deg,#000,#000 ${w}px,#fff ${w}px,#fff ${w * 2}px)`;
      return {
        image: [gradient1, gradient2, gradient3, gradient4],
        size: ["cover"],
        blendmode: ["screen", "multiply", "difference", "normal"]
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/ripple.js
  var { __: __8 } = wp.i18n;
  var ripple = {
    label: __8("\u30EA\u30C3\u30D7\u30EB", "catpow"),
    order: 2,
    params: {
      ...baseGradientParams,
      ...positionParams,
      w1: wParam,
      w2: wParam,
      ...alphaParams
    },
    getData(params = {}) {
      const { position: { x, y }, w1, w2, alpha } = complementParams(params, ripple.params);
      const gradient1 = `repeating-radial-gradient(circle at ${x}% ${y}%,#0000,#0000 ${w1}px,rgba(255,255,255,${alpha / 100}) ${w1}px,rgba(255,255,255,${alpha / 100}) ${w1 + w2}px)`;
      const gradient2 = getBaseGradientCode(params);
      return {
        image: [gradient1, gradient2],
        size: ["cover"],
        blendmode: ["screen", "normal"]
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/dots.js
  var { __: __9 } = wp.i18n;
  var dots = {
    label: __9("\u30C9\u30C3\u30C8", "catpow"),
    order: 3,
    params: {
      ...baseGradientParams,
      ...invertParams,
      ...rParams,
      w1: wParam,
      w2: wParam,
      ...contrastParams,
      ...alphaParams
    },
    getData(params = {}) {
      const { invert, r: r2, w1, w2, contrast, alpha } = complementParams(params, dots.params);
      const c = (l = 100) => invert ? `rgb(${255 - l},${255 - l},${255 - l})` : `rgb(${l},${l},${l})`;
      const l1 = c(Math.floor(alpha / 100 * 255));
      const l2 = c(Math.floor(alpha * (100 - contrast) / 1e4 * 255));
      const [c1, c2] = invert ? ["#000", "#fff"] : ["#fff", "#000"];
      const image = [];
      image.push(getBaseGradientCode(params));
      image.push(`radial-gradient(circle at center, ${c1}, ${c1} ${w1}%, ${c2} ${w1}%, ${c2})`);
      image.push(`linear-gradient(${r2}deg,${l1},${l2},${l2},${l1})`);
      return {
        image,
        size: ["cover", `${w2}px ${w2}px`, "cover"],
        repeat: ["no-repeat", "repeat", "no-repeat"],
        blendmode: ["screen", invert ? "screen" : "multiply", "normal"]
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/air.js
  var { __: __10 } = wp.i18n;
  var air = {
    label: __10("\u30A8\u30A2", "catpow"),
    order: 4,
    params: {
      ...baseGradientParams,
      ...invertParams,
      ...aParams,
      ...wParams,
      ...hParams,
      ...rParams,
      ...alphaParams,
      ...seedParams
    },
    getData(params = {}) {
      const { invert, a, w, h, r: r2, alpha, seed } = complementParams(params, air.params);
      const rand = srand(seed);
      const image = [];
      const blendmode = [];
      const c = (alpha2 = 100) => invert ? `rgba(0,0,0,${alpha2 / 100})` : `rgba(255,255,255,${alpha2 / 100})`;
      for (let i = 0; i < a; i++) {
        const cr = 50 + w + rand(0, w / 4);
        const rad = (r2 + rand(-30, 30)) / 180 * Math.PI + Math.PI * (i % 2);
        const or = cr + rand(-h, h);
        const ox = 50 + Math.sin(rad) * or;
        const oy = 50 + Math.cos(rad) * or;
        const p = 99 - 2e3 / cr;
        blendmode.push(invert ? "multiply" : "overlay");
        image.push(`radial-gradient(${cr}% ${cr}% at ${ox}% ${oy}%,${c(0)},${c(0)} ${p}%,${c(alpha)} ${i % 4 < 2 ? 99 : p}%,${c(0)} 99%)`);
      }
      if (invert) {
        image.push(`linear-gradient(#fff, #fff)`);
        blendmode.push("normal");
        image.unshift(getBaseGradientCode(params));
        blendmode.unshift("screen");
      } else {
        image.push(getBaseGradientCode(params));
        blendmode.push("normal");
      }
      return {
        image,
        size: ["cover"],
        blendmode
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/bubble.js
  var { __: __11 } = wp.i18n;
  var bubble = {
    label: __11("\u30D0\u30D6\u30EB", "catpow"),
    order: 4,
    params: {
      ...baseGradientParams,
      ...invertParams,
      ...aParams,
      ...wParams,
      ...alphaParams,
      ...seedParams
    },
    getData(params = {}) {
      const { invert, a, w, alpha, seed } = complementParams(params, bubble.params);
      const rand = srand(seed);
      const image = [];
      const blendmode = [];
      const c = (alpha2 = 100) => invert ? `rgba(0,0,0,${alpha2 / 100})` : `rgba(255,255,255,${alpha2 / 100})`;
      for (let i = 0; i < a; i++) {
        const s = 10 + w / 4 + rand(0, Math.floor(w / 8));
        blendmode.push(invert ? "multiply" : "overlay");
        image.push(`radial-gradient(circle farthest-side at ${rand(-w, 100 + w)}% ${rand(-w, 100 + w)}%,${c(0)},${c(0)} ${s - s / 5}%,${c(alpha)} ${s}%,${c(0)} ${s}%,${c(0)} 100%)`);
      }
      if (invert) {
        image.push(`linear-gradient(#fff, #fff)`);
        blendmode.push("normal");
        image.unshift(getBaseGradientCode(params));
        blendmode.unshift("screen");
      } else {
        image.push(getBaseGradientCode(params));
        blendmode.push("normal");
      }
      return { image, size: ["cover"], blendmode, repeat: ["no-repeat"] };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/BackgroundImageDataGenerators/ice.js
  var { __: __12 } = wp.i18n;
  var ice = {
    label: __12("\u30A2\u30A4\u30B9", "catpow"),
    order: 4,
    params: {
      ...baseGradientParams,
      ...invertParams,
      ...aParams,
      ...hParams,
      ...rParams,
      ...seedParams,
      ...alphaParams
    },
    getData(params = {}) {
      const { invert, a, h, r: r2, seed, alpha } = complementParams(params, ice.params);
      const rand = srand(seed);
      const c = (alpha2 = 100) => invert ? `rgba(0,0,0,${alpha2 / 100})` : `rgba(255,255,255,${alpha2 / 100})`;
      const image = [];
      const blendmode = [];
      const dr = h / 10 * 9;
      for (let i = 0; i < a; i++) {
        const d = r2 + rand(-dr, dr);
        const p = rand(10, 90);
        blendmode.push(invert ? "multiply" : "overlay");
        image.push(`linear-gradient(${d}deg,${c(0)},${c(0)} ${p}%,${c(alpha)} ${p}%,${c(0)},${c(0)})`);
      }
      if (invert) {
        image.push(`linear-gradient(#fff, #fff)`);
        blendmode.push("normal");
        image.unshift(getBaseGradientCode(params));
        blendmode.unshift("screen");
      } else {
        image.push(getBaseGradientCode(params));
        blendmode.push("normal");
      }
      return {
        image,
        size: ["cover"],
        blendmode
      };
    }
  };

  // ../blocks/_init/init/CP/components/InputBackgroundImage/InputBackgroundImage.jsx
  var { useState: useState3, useMemo: useMemo4 } = wp.element;
  var { __: __13 } = wp.i18n;
  var valueKeys = {
    type: "-type",
    params: "-params",
    image: "",
    repeat: "-repeat",
    position: "-position",
    size: "-size",
    blendmode: "-background-blendmode"
  };
  var fillValueKeys = (keys = {}, prefix = "--cp-background-image") => {
    for (const key in valueKeys) {
      if (keys[key] == null) {
        keys[key] = prefix + valueKeys[key];
      }
    }
    return keys;
  };
  var extractData = (atts, keys) => {
    const data = {};
    for (const key in keys) {
      if (key === "type") {
        data.type = atts[keys.type];
      } else if (key === "params") {
        data.params = JSON.parse(atts[keys.params] || "{}") || {};
      } else {
        data[key] = atts[keys[key]]?.split(",\n");
      }
    }
    return data;
  };
  var getValuesFromData = (data, keys) => {
    const values = {};
    for (const key in keys) {
      if (key === "type") {
        values[keys.type] = data.type;
      } else if (key === "params") {
        values[keys.params] = JSON.stringify(data.params || {});
      } else {
        if (Array.isArray(data[key])) {
          values[keys[key]] = data[key].join(",\n");
        }
      }
    }
    return values;
  };
  wp.domReady(() => {
    wp.hooks.applyFilters("catpow.blocks.backgroundImageDataGenerators", BackgroundImageDataGenerators_exports);
  });
  var InputBackgroundImage = (props) => {
    const { title = "BackgroundImage", attributes = {}, setAttributes, keys = {}, prefix = "--cp-background-image" } = props;
    fillValueKeys(keys, prefix);
    const [data, setData] = useState3(extractData(attributes, keys));
    const schema = useMemo4(() => {
      const schema2 = {
        properties: {
          type: { "@editor": "Select", options: {} }
        },
        oneOf: []
      };
      const gens = BackgroundImageDataGenerators_exports;
      for (const key of Object.keys(gens).sort((a, b) => (gens[a].order ?? 10) - (gens[b].order ?? 10))) {
        schema2.properties.type.options[gens[key].label] = key;
        schema2.oneOf.push({
          properties: {
            type: { const: key },
            params: {
              properties: gens[key].params
            }
          }
        });
      }
      return schema2;
    }, []);
    console.assert(CP.Bem != null, "CP.Bem is not defined. Make sure to import the CP module.");
    console.assert(Catpow.JsonEditor != null, "Catpow.JsonEditor is not defined. Make sure to import the Catpow module.");
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className: "cp-inputbackgroundimage" }, /* @__PURE__ */ wp.element.createElement(
      Catpow.JsonEditor,
      {
        title,
        schema,
        json: data,
        autoSave: 100,
        showHeader: false,
        debug: false,
        onChange: (data2) => {
          const gen = BackgroundImageDataGenerators_exports[data2.type];
          if (gen != null) {
            const mergedData = { ...data2, ...gen.getData(data2.params) };
            setData(mergedData);
            setAttributes(getValuesFromData(mergedData, keys));
          }
        }
      }
    )));
  };

  // ../blocks/_init/init/CP/components/InputIcon.jsx
  var InputIcon = (props) => {
    return wp.element.createElement(CP[wp.hooks.applyFilters("catpow.IconComponent", "StandardIcon")].Input, props);
  };

  // ../blocks/_init/init/CP/components/OutputIcon.jsx
  var OutputIcon = (props) => {
    return wp.element.createElement(CP[wp.hooks.applyFilters("catpow.IconComponent", "StandardIcon")].Output, props);
  };

  // ../blocks/_init/init/CP/components/StandardIcon.jsx
  var StandardIcon = {
    Input: (props) => {
      const { item = {}, prm = {}, save } = props;
      prm.keys = prm.keys || {};
      prm.keys.src = prm.keys.src || prm.input + "Src";
      prm.keys.alt = prm.keys.alt || prm.input + "Alt";
      return /* @__PURE__ */ wp.element.createElement(
        Catpow.SelectPreparedImage,
        {
          name: prm.input,
          value: item[prm.keys.src],
          color: prm.color || CP.getColor({ attr: item }) || 0,
          onChange: (image) => {
            save({
              [prm.keys.src]: image.url,
              [prm.keys.alt]: image.alt
            });
          }
        }
      );
    },
    Output: (props) => {
      const { className = "icon", item = {} } = props;
      return /* @__PURE__ */ wp.element.createElement("span", { className }, /* @__PURE__ */ wp.element.createElement("img", { src: item.iconSrc, alt: item.iconAlt }));
    }
  };

  // ../blocks/_init/init/CP/components/DataInputTable.jsx
  var DataInputTable = (props) => {
    const { cols, value: value2, onChange } = props;
    const { useCallback: useCallback4, useMemo: useMemo12 } = wp.element;
    const el = wp.element.createElement;
    const Row = useCallback4((props2) => {
      const { cols: cols2, value: value3, onChange: onChange2 } = props2;
      return /* @__PURE__ */ wp.element.createElement("tr", { className: "cp-datainputtable__body__row" }, Object.keys(cols2).map((c) => /* @__PURE__ */ wp.element.createElement("td", { className: "cp-datainputtable__body__row__cell", key: c }, /* @__PURE__ */ wp.element.createElement(
        CP.DynamicInput,
        {
          value: value3[c],
          onChange: (val) => {
            value3[c] = val;
            onChange2(value3);
          },
          param: cols2[c]
        }
      ))));
    }, []);
    const defaultRowValues = useMemo12(() => {
      const rowValue = {};
      Object.keys(cols).forEach((c) => {
        rowValue[c] = cols[c].default || "";
      });
      return [rowValue];
    }, [cols]);
    const colsWithoutLabel = useMemo12(() => {
      const colsWithoutLabel2 = {};
      Object.keys(cols).forEach((c) => {
        const { label, ...otherParams } = cols[c];
        colsWithoutLabel2[c] = otherParams;
      });
      return colsWithoutLabel2;
    }, [cols]);
    return /* @__PURE__ */ wp.element.createElement("table", { className: "cp-datainputtable" }, /* @__PURE__ */ wp.element.createElement("thead", { className: "cp-datainputtable__head" }, /* @__PURE__ */ wp.element.createElement("tr", { className: "cp-datainputtable__head__row" }, Object.keys(cols).map((c) => /* @__PURE__ */ wp.element.createElement("th", { className: "cp-datainputtable__head__row__cell", key: c }, cols[c].label || c)))), /* @__PURE__ */ wp.element.createElement("tbody", { className: "cp-datainputtable__body" }, (value2 || defaultRowValues).map((rowValue, index) => /* @__PURE__ */ wp.element.createElement(
      Row,
      {
        cols: colsWithoutLabel,
        value: rowValue,
        onChange: (rowValue2) => {
          if (!value2) {
            onChange([rowValue2]);
            return;
          }
          value2[index] = rowValue2;
          onChange(value2);
        },
        onDelete: () => {
          if (!value2) {
            onChange([]);
            return;
          }
          value2.splice(index, 1);
          onChange(value2);
        },
        onClone: () => {
          if (!value2) {
            onChange([defaultRowValues]);
            return;
          }
          value2.splice(index, 0, JSON.parse(JSON.stringify(rowValue)));
          onChange(value2);
        },
        key: index
      }
    ))));
  };

  // ../blocks/_init/init/CP/components/DynamicInput.jsx
  var DynamicInput = (props) => {
    const { useMemo: useMemo12 } = wp.element;
    const { RadioControl, RangeControl: RangeControl2, SelectControl, TextControl: TextControl3, TextareaControl, ToggleControl } = wp.components;
    const { param, value: value2, onChange } = props;
    const type = param.type || param.input || "text";
    const { options: options3 } = useMemo12(() => {
      if (!param.options && !param.values) {
        return {};
      }
      return CP.parseSelections(param.options || param.values);
    }, [param.options, param.values]);
    switch (type) {
      case "radio": {
        return /* @__PURE__ */ wp.element.createElement(RadioControl, { label: param.label || null, onChange, selected: value2, options: options3, required: param.required });
      }
      case "select": {
        return /* @__PURE__ */ wp.element.createElement(SelectControl, { label: param.label || null, onChange, value: value2, options: options3, required: param.required });
      }
      case "buttons": {
        return /* @__PURE__ */ wp.element.createElement(CP.SelectButtons, { label: param.label || null, onChange, selected: value2, options: options3, required: param.required });
      }
      case "gridbuttons": {
        return /* @__PURE__ */ wp.element.createElement(CP.SelectGridButtons, { label: param.label || null, onChange, selected: value2, options: options3, required: param.required });
      }
      case "range": {
        if (!param.coef) {
          param.coef = 1;
        }
        return /* @__PURE__ */ wp.element.createElement(
          RangeControl2,
          {
            label: param.label || null,
            onChange: (value3) => onChange(param.unit ? value3 * param.coef + param.unit : value3 * param.coef),
            value: parseFloat(value2) / param.coef,
            min: param.min || 0,
            max: param.max || 10,
            step: param.step || 1,
            renderTooltipContent: param.unit && ((value3) => value3 * param.coef + param.unit)
          }
        );
      }
      case "bool": {
        return /* @__PURE__ */ wp.element.createElement(ToggleControl, { label: param.label || null, checked: value2, onChange });
      }
      case "data": {
        return /* @__PURE__ */ wp.element.createElement(CP.DataInputTable, { label: param.label || null, cols: param.cols, value: value2, onChange });
      }
      case "textarea": {
        return /* @__PURE__ */ wp.element.createElement(TextareaControl, { label: param.label || null, value: value2, onChange, required: param.required });
      }
      default: {
        return /* @__PURE__ */ wp.element.createElement(TextControl3, { label: param.label || null, type: param.type, value: value2, onChange, list: param.list && CP.getDataListId(param.list, param.values), required: param.required });
      }
    }
  };

  // ../blocks/_init/init/CP/components/DataSetInput.jsx
  var DataSetInput = (props) => {
    const { useMemo: useMemo12, useCallback: useCallback4 } = wp.element;
    const { param, value: dataSet = [], onChange } = props;
    const classes = bem("cp-datasetinput");
    const appendData = useCallback4(() => {
      const data = {};
      Object.keys(param.items).forEach((key) => {
        const item = param.items[key];
        if (item.hasOwnProperty("default")) {
          data[key] = item.default;
        } else {
          data[key] = null;
        }
      });
      dataSet.push(data);
      onChange(dataSet.slice());
    }, [param.items, dataSet, onChange]);
    return /* @__PURE__ */ wp.element.createElement("ul", { className: classes() }, dataSet && dataSet.map((data, index) => {
      const dataProps = {
        attributes: { dataset: dataSet },
        setAttributes: ({ dataset }) => {
          onChange(dataset);
        },
        itemKeys: ["dataset", index]
      };
      return /* @__PURE__ */ wp.element.createElement("li", { className: classes.row(), key: index }, /* @__PURE__ */ wp.element.createElement("ul", { className: classes.row.items() }, Object.keys(param.items).map((key) => {
        return /* @__PURE__ */ wp.element.createElement("li", { className: classes.row.items.item(), key }, /* @__PURE__ */ wp.element.createElement(
          CP.DynamicInput,
          {
            param: param.items[key],
            value: data[key],
            onChange: (value2) => {
              data[key] = value2;
              onChange(dataSet.slice());
            }
          }
        ));
      })), /* @__PURE__ */ wp.element.createElement(
        CP.ItemControl,
        {
          controls: {
            delete: (e) => CP.deleteItem(dataProps),
            clone: (e) => CP.cloneItem(dataProps),
            up: (e) => CP.upItem(dataProps),
            down: (e) => CP.downItem(dataProps)
          }
        }
      ));
    }), /* @__PURE__ */ wp.element.createElement("li", { className: classes.row() }, /* @__PURE__ */ wp.element.createElement("div", { className: classes.row.button("is-button-append"), onClick: appendData })));
  };

  // ../blocks/_init/init/CP/components/Item.jsx
  var Item = (props) => {
    const { tag = "div", setAttributes, attributes, itemKeys = [], children } = props;
    const selectionKey = itemKeys.length > 2 ? "currentSubItemIndex" : "currentItemIndex";
    const items = CP.getTheItems(props);
    const item = CP.getTheItem(props) || {};
    const index = CP.getTheItemIndex(props);
    const isSelected = props.isSelected === void 0 ? index == attributes[selectionKey] : props.isSelected;
    return wp.element.createElement(
      tag,
      {
        className: clsx_default(props.className || item.classes, "cp-item"),
        style: props.style,
        "data-index": index,
        "data-refine-cond": item["cond"],
        "aria-selected": isSelected && index == attributes[selectionKey],
        onKeyDown: (e) => {
          if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
              case "s":
                CP.saveItem(props);
                e.preventDefault();
                break;
              case "d":
                CP.cloneItem(props);
                e.preventDefault();
                break;
              case "Backspace":
                CP.deleteItem(props);
                e.preventDefault();
                break;
              case "ArrowUp":
                CP.upItem(props);
                e.preventDefault();
                break;
              case "ArrowDown":
                CP.downItem(props);
                e.preventDefault();
                break;
            }
          }
        },
        onClick: (e) => {
          setAttributes({ [selectionKey]: index });
        }
      },
      /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, children, isSelected && /* @__PURE__ */ wp.element.createElement(
        CP.ItemControl,
        {
          tag: tag === "tr" ? "td" : "div",
          controls: {
            delete: (e) => CP.deleteItem(props),
            clone: (e) => CP.cloneItem(props),
            up: (e) => CP.upItem(props),
            down: (e) => CP.downItem(props)
          }
        }
      ))
    );
  };

  // ../blocks/_init/init/CP/components/ItemControl.jsx
  var ItemControl = (props) => {
    const { id, className = "", tagName: Tag = "div", controls, children } = props;
    const float = Object.hasOwnProperty("float") ? props.float : Tag != "td";
    const { useState: useState9, useLayoutEffect: useLayoutEffect3 } = wp.element;
    const [open, setOpen] = useState9(false);
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "cp" }, /* @__PURE__ */ wp.element.createElement(
      Tag,
      {
        id,
        className: clsx_default("itemcontrol-", className, {
          "is-open": open,
          "is-position-absolute": float
        })
      },
      /* @__PURE__ */ wp.element.createElement("div", { className: "_body" }, Object.keys(controls).map((key) => {
        return /* @__PURE__ */ wp.element.createElement("div", { className: clsx_default("_button", "is-" + key), onClick: controls[key], key });
      }), children && /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement("div", { className: clsx_default("_button", "is-edit"), onClick: () => setOpen(!open) }), /* @__PURE__ */ wp.element.createElement("div", { className: "_inputs" }, children)))
    ));
  };

  // ../blocks/_init/init/CP/components/ItemControlInfoPanel.jsx
  var { __: __14 } = wp.i18n;
  var ItemControlInfoPanel = () => {
    const { PanelBody: PanelBody2 } = wp.components;
    return /* @__PURE__ */ wp.element.createElement(PanelBody2, { title: __14("\u64CD\u4F5C", "catpow"), initialOpen: false, icon: "info" }, /* @__PURE__ */ wp.element.createElement("table", null, /* @__PURE__ */ wp.element.createElement("tbody", null, /* @__PURE__ */ wp.element.createElement("tr", null, /* @__PURE__ */ wp.element.createElement("th", null, "\u2318/Ctrl + S"), /* @__PURE__ */ wp.element.createElement("td", null, __14("\u4FDD\u5B58", "catpow"))), /* @__PURE__ */ wp.element.createElement("tr", null, /* @__PURE__ */ wp.element.createElement("th", null, "\u2318/Ctrl + D"), /* @__PURE__ */ wp.element.createElement("td", null, __14("\u8907\u88FD", "catpow"))), /* @__PURE__ */ wp.element.createElement("tr", null, /* @__PURE__ */ wp.element.createElement("th", null, "\u2318/Ctrl + delete"), /* @__PURE__ */ wp.element.createElement("td", null, __14("\u524A\u9664", "catpow"))), /* @__PURE__ */ wp.element.createElement("tr", null, /* @__PURE__ */ wp.element.createElement("th", null, "\u2318/Ctrl + \u2191"), /* @__PURE__ */ wp.element.createElement("td", null, __14("\u524D\u306E\u30A2\u30A4\u30C6\u30E0\u3068\u5165\u308C\u66FF\u3048", "catpow"))), /* @__PURE__ */ wp.element.createElement("tr", null, /* @__PURE__ */ wp.element.createElement("th", null, "\u2318/Ctrl + \u2193"), /* @__PURE__ */ wp.element.createElement("td", null, __14("\u6B21\u306E\u30A2\u30A4\u30C6\u30E0\u3068\u5165\u308C\u66FF\u3048", "catpow"))))));
  };

  // ../blocks/_init/init/CP/components/SelectClassPanelBlock.jsx
  var { __: __15 } = wp.i18n;
  var SelectClassPanelBlock = ({ prm }) => {
    const { Fragment: Fragment2, useMemo: useMemo12, useContext: useContext2, createElement: el } = wp.element;
    const { CheckboxControl, RadioControl, SelectControl, TextareaControl, TextControl: TextControl3, ColorPicker, __experimentalGradientPicker: GradientPicker } = wp.components;
    const { props, item, states, allStates, save, saveClasses, primaryClassKey, block, colorNumber } = useContext2(SelectClassPanelContext);
    const { attributes, setAttributes, itemKeys, subItemsKey } = props;
    const { classKey = primaryClassKey } = prm;
    const targetStates = allStates[classKey] || {};
    if (prm.hasOwnProperty("cond")) {
      if (prm.cond === false) {
        return false;
      }
      if (Array.isArray(prm.cond) && prm.cond.some((className) => !states[className])) {
        return false;
      }
      if (typeof prm.cond === "string" && !states[prm.cond]) {
        return false;
      }
      if (typeof prm.cond === "function" && !prm.cond(states, props)) {
        return false;
      }
    }
    let rtn = [];
    if (prm.json) {
      if (prm.input) {
        switch (prm.input) {
          case "select":
          case "buttons":
          case "gridbuttons":
          case "bool":
          case "range":
          case "text":
          case "textarea": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.DynamicInput,
                {
                  param: prm,
                  value: JSON.parse(props.attributes[prm.json])[prm.key],
                  onChange: (val) => {
                    if (prm.filter) {
                      val = prm.filter(val, states, props);
                    }
                    CP.setJsonValue(props, prm.json, prm.key, val);
                    if (prm.effect) {
                      prm.effect(val, states, props);
                    }
                  }
                }
              )
            );
            break;
          }
          case "picture": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            let pictureAttributes = JSON.parse(props.attributes[prm.json]) || {};
            if (prm.key) {
              pictureAttributes = pictureAttributes[prm.key] || {};
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectPictureSources,
                {
                  setAttributes: (val) => {
                    if (prm.filter) {
                      val = prm.filter(val, states, props);
                    }
                    if (prm.key) {
                      CP.setJsonValue(props, prm.json, prm.key, Object.assign(pictureAttributes, val));
                    } else {
                      CP.setJsonValues(props, prm.json, prm.keys, val);
                    }
                    if (prm.effect) {
                      prm.effect(val, states, props);
                    }
                  },
                  attributes: pictureAttributes,
                  keys: prm.keys,
                  sizes: prm.sizes,
                  devices: prm.devices,
                  isTemplate: prm.isTemplate
                }
              )
            );
            break;
          }
          case "flag": {
            let value2 = CP.getJsonValue(props, prm.json, prm.key) || 0;
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            Object.keys(prm.values).forEach((key) => {
              rtn.push(
                /* @__PURE__ */ wp.element.createElement(
                  CheckboxControl,
                  {
                    label: key,
                    onChange: (flag) => {
                      value2 |= prm.values[key];
                      if (!flag) {
                        value2 ^= prm.values[key];
                      }
                      CP.setJsonValue(props, prm.json, prm.key, value2);
                    },
                    checked: value2 & prm.values[key],
                    key
                  }
                )
              );
            });
            break;
          }
          case "color": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                ColorPicker,
                {
                  color: CP.getJsonValue(props, prm.json, prm.key) || "#FFFFFF",
                  onChangeComplete: (value2) => {
                    CP.setJsonValue(props, prm.json, prm.key, value2.hex);
                  }
                }
              )
            );
            break;
          }
          case "colors": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectColors,
                {
                  colors: CP.getJsonValue(props, prm.json, prm.key) || [
                    { h: "40", s: "80%", l: "50%" },
                    { h: "60", s: "80%", l: "50%" }
                  ],
                  onChange: (colors) => {
                    CP.setJsonValue(props, prm.json, prm.key, colors);
                  }
                }
              )
            );
            break;
          }
          case "gradient": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                GradientPicker,
                {
                  onChange: (value2) => {
                    console.log(CP.parseGradientStyleValue(value2));
                  }
                }
              )
            );
            break;
          }
        }
        switch (prm.input) {
          case "select":
          case "buttons":
          case "gridbuttons": {
            if (prm.sub) {
              if (prm.sub[JSON.parse(props.attributes[prm.json])[prm.key]]) {
                let sub = [];
                prm.sub[JSON.parse(props.attributes[prm.json])[prm.key]].forEach((prm2) => {
                  sub.push(/* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }));
                });
                rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
              }
            }
            break;
          }
          case "bool": {
            if (prm.sub) {
              if (JSON.parse(props.attributes[prm.json])[prm.key]) {
                let sub = [];
                prm.sub.forEach((prm2) => {
                  sub.push(/* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }));
                });
                rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
              }
            }
            break;
          }
        }
      } else if (_.isObject(prm.values)) {
        let { options: options4, values: values2 } = CP.parseSelections(prm.values);
        rtn.push(
          /* @__PURE__ */ wp.element.createElement(
            SelectControl,
            {
              label: prm.label,
              value: CP.getJsonValue(props, prm.json, prm.key),
              onChange: (val) => {
                CP.setJsonValue(props, prm.json, prm.key, val);
              },
              options: options4
            }
          )
        );
        if (prm.sub) {
          let currentValue = CP.getJsonValue(props, prm.json, prm.key);
          if (currentValue && prm.sub[currentValue]) {
            let sub = [];
            prm.sub[currentValue].forEach((prm2) => {
              sub.push(/* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }));
            });
            rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
          }
        }
      } else if (prm.values) {
        rtn.push(
          /* @__PURE__ */ wp.element.createElement(
            CheckboxControl,
            {
              label: prm.label,
              onChange: () => {
                CP.switchJsonValue(props, prm.json, prm.key, prm.values);
              },
              checked: CP.hasJsonValue(props, prm.json, prm.key, prm.values)
            }
          )
        );
        if (prm.sub) {
          if (CP.getJsonValue(props, prm.json, prm.key)) {
            let sub = [];
            prm.sub.forEach((prm2) => {
              sub.push(/* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }));
            });
            rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
          }
        }
      } else {
        rtn.push(
          /* @__PURE__ */ wp.element.createElement(
            TextControl3,
            {
              label: prm.label,
              value: JSON.parse(props.attributes[prm.json])[prm.key],
              onChange: (val) => {
                CP.setJsonValue(props, prm.json, prm.key, val);
              }
            }
          )
        );
      }
    } else if (prm.vars) {
      if (prm.input) {
        if (props.attributes?.[prm.vars]?.[prm.key] === void 0 && prm.default != null) {
          save({
            [prm.vars]: {
              ...props.attributes[prm.vars],
              [prm.key]: prm.default
            }
          });
        }
        switch (prm.input) {
          case "select":
          case "buttons":
          case "gridbuttons":
          case "bool":
          case "range":
          case "text":
          case "textarea": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.DynamicInput,
                {
                  param: prm,
                  value: props.attributes?.[prm.vars]?.[prm.key],
                  onChange: (val) => {
                    if (prm.filter) {
                      val = prm.filter(val, states, props);
                    }
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `${val}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
          case "customColorVars": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.CustomColorVars,
                {
                  value: props.attributes[prm.vars],
                  onChange: (vars) => {
                    const newVars = { ...props.attributes[prm.vars] };
                    Object.keys(vars).forEach((key) => {
                      if (vars[key] === null) {
                        delete newVars[key];
                      } else {
                        newVars[key] = vars[key];
                      }
                    });
                    save({ [prm.vars]: newVars });
                  }
                }
              )
            );
            break;
          }
          case "blendmode": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectBlendMode,
                {
                  label: prm.label,
                  value: props.attributes?.[prm.vars]?.[prm.key],
                  onChange: (val) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `${val}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
          case "image": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectResponsiveImage,
                {
                  attributes: props.attributes[prm.vars],
                  setAttributes: (data) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        ...data
                      }
                    });
                  },
                  keys: { url: prm.key }
                }
              )
            );
            break;
          }
          case "backgroundimage": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.InputBackgroundImage,
                {
                  attributes: props.attributes[prm.vars],
                  setAttributes: (data) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        ...data
                      }
                    });
                  },
                  keys: prm.keys,
                  prefix: prm.prefix
                }
              )
            );
            break;
          }
          case "border": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                Catpow.SelectPreparedImage,
                {
                  name: "border",
                  value: props.attributes?.[prm.vars]?.[prm.key]?.match(/url\("(.+?)(\?.+)?"\)/)[1],
                  color: colorNumber,
                  onSelect: (image) => {
                    if (!image.conf) {
                      return;
                    }
                    const { slice: slice2, width, repeat } = image.conf;
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `url("${image.url}") fill ${slice2} / ${width} ${repeat}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
          case "position": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.PositionInput,
                {
                  label: prm.label,
                  value: props.attributes?.[prm.vars]?.[prm.key],
                  onChange: (val) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `${val}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
          case "size": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectSize,
                {
                  label: prm.label,
                  value: props.attributes?.[prm.vars]?.[prm.key],
                  onChange: (val) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `${val}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
          case "responsiveSize": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.ResponsiveSizeInput,
                {
                  label: prm.label,
                  value: props.attributes?.[prm.vars]?.[prm.key],
                  onChange: (val) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `${val}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
          case "responsiveItemSize": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.ResponsiveItemSizeInput,
                {
                  label: prm.label,
                  value: props.attributes?.[prm.vars]?.[prm.key],
                  onChange: (val) => {
                    save({
                      [prm.vars]: {
                        ...props.attributes[prm.vars],
                        [prm.key]: `${val}`
                      }
                    });
                  }
                }
              )
            );
            break;
          }
        }
      } else {
        rtn.push(
          /* @__PURE__ */ wp.element.createElement(
            TextControl3,
            {
              label: prm.label,
              value: props.attributes?.[prm.vars]?.[prm.key],
              onChange: (val) => {
                save({
                  [prm.vars]: { ...props.attributes[prm.vars], [prm.key]: `${val}` }
                });
              }
            }
          )
        );
      }
    } else {
      if (prm.input) {
        if (item[prm.key] === void 0 && prm.default != null) {
          save({ [prm.key]: prm.default });
        }
        switch (prm.input) {
          case "cond": {
            rtn.push(/* @__PURE__ */ wp.element.createElement(TextareaControl, { label: __15("\u8868\u793A\u6761\u4EF6", "catpow"), value: item["cond"], onChange: (cond) => save({ cond }) }));
            break;
          }
          case "event": {
            const EventInputs = useMemo12(() => wp.hooks.applyFilters("catpow.EventInputs", [], { item, save }), [item, save]);
            rtn.push(...EventInputs);
            break;
          }
          case "color": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectColorClass,
                {
                  label: __15("\u8272", "catpow"),
                  selected: targetStates,
                  onChange: (proxy) => {
                    console.log(proxy.classes);
                    if (!itemKeys) {
                      setAttributes({ color: proxy.value });
                      CP.updateBlockAttributesColor(block, proxy.value);
                      CP.walkBlocksRecursive(block.innerBlocks, (block2) => {
                        if (CP.getColorNumber(block2.attributes?.classes)) return false;
                        CP.updateBlockAttributesColor(block2, proxy.value);
                      });
                    }
                    saveClasses();
                  }
                }
              )
            );
            break;
          }
          case "select":
          case "buttons":
          case "gridbuttons":
          case "bool":
          case "range":
          case "text":
          case "textarea": {
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.DynamicInput,
                {
                  param: prm,
                  value: item[prm.key],
                  onChange: (val) => {
                    if (prm.filter) {
                      val = prm.filter(val, states, props);
                    }
                    save({ [prm.key]: val });
                    if (prm.effect) {
                      prm.effect(val, states, props);
                    }
                  }
                }
              )
            );
            break;
          }
          case "dataset": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.DataSetInput,
                {
                  param: prm,
                  value: item[prm.key],
                  onChange: (val) => {
                    if (prm.filter) {
                      val = prm.filter(val, states, props);
                    }
                    save({ [prm.key]: val });
                    if (prm.effect) {
                      prm.effect(val, states, props);
                    }
                  }
                }
              )
            );
            break;
          }
          case "image": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                CP.SelectResponsiveImage,
                {
                  setAttributes,
                  attributes,
                  itemKeys,
                  keys: prm.keys,
                  size: prm.size,
                  sizes: prm.sizes,
                  device: prm.device,
                  devices: prm.devices,
                  isTemplate: prm.isTemplate
                }
              )
            );
            break;
          }
          case "picture": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(/* @__PURE__ */ wp.element.createElement(CP.SelectPictureSources, { ...{ attributes, setAttributes, itemKeys }, keys: prm.keys, sizes: prm.sizes, devices: prm.devices, isTemplate: prm.isTemplate }));
            break;
          }
          case "pictures": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement("ul", { className: "cp-pictures" }, props.attributes[prm.key].map((item2, index) => /* @__PURE__ */ wp.element.createElement(CP.Item, { tag: "li", className: "cp-pictures__item", ...{ attributes, setAttributes }, itemKeys: [prm.key, index], isSelected: true, key: index }, /* @__PURE__ */ wp.element.createElement(
                CP.SelectPictureSources,
                {
                  ...{ attributes, setAttributes },
                  itemKeys: [prm.key, index],
                  keys: prm.keys,
                  sizes: prm.sizes,
                  devices: prm.devices,
                  compact: true,
                  isTemplate: prm.isTemplate
                }
              ))))
            );
            break;
          }
          case "backgroundimage": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(/* @__PURE__ */ wp.element.createElement(CP.InputBackgroundImage, { ...{ attributes, setAttributes }, keys: prm.keys }));
            break;
          }
          case "position": {
            rtn.push(/* @__PURE__ */ wp.element.createElement(CP.SelectPositionClass, { ...{ attributes, setAttributes, itemKeys }, label: prm.label, key: prm.key, help: prm.help, disable: prm.disable }));
          }
          case "icon": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(/* @__PURE__ */ wp.element.createElement(CP.InputIcon, { prm, item, save }));
            break;
          }
          case "symbol":
          case "pattern": {
            prm.keys = prm.keys || {};
            prm.keys.src = prm.keys.src || prm.input + "Src";
            prm.keys.alt = prm.keys.alt || prm.input + "Alt";
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                Catpow.SelectPreparedImage,
                {
                  name: prm.input,
                  value: item[prm.keys.src],
                  color: prm.color || CP.getColor({ attr: item }) || 0,
                  onSelect: (image) => {
                    save({
                      [prm.keys.src]: image.url,
                      [prm.keys.alt]: image.alt
                    });
                  }
                }
              )
            );
            break;
          }
          case "json": {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
            }
            rtn.push(
              /* @__PURE__ */ wp.element.createElement(
                Catpow.JsonEditor,
                {
                  title: prm.label,
                  schema: prm.schema,
                  json: item[prm.key],
                  autoSave: 100,
                  showHeader: false,
                  debug: prm.debug,
                  onChange: (val) => {
                    if (typeof val !== "string") {
                      val = { ...val };
                    }
                    if (prm.filter) {
                      val = prm.filter(val, states, props);
                    }
                    save({ [prm.key]: val });
                    if (prm.effect) {
                      prm.effect(val, states, props);
                    }
                  }
                }
              )
            );
            break;
          }
        }
        switch (prm.input) {
          case "select":
          case "buttons":
          case "gridbuttons": {
            if (prm.sub && prm.sub[item[prm.key]]) {
              let sub = [];
              prm.sub[item[prm.key]].forEach((prm2) => {
                sub.push(/* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }));
              });
              rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
            }
            break;
          }
          case "bool": {
            if (prm.sub && item[prm.key]) {
              let sub = [];
              prm.sub.forEach((prm2) => {
                sub.push(/* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }));
              });
              rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
            }
            break;
          }
        }
      } else {
        const allClassFlags = CP.getAllClassFlags(prm, primaryClassKey);
        const classFlagsByValue = CP.getClassFlagsByValue(prm, primaryClassKey);
        const bindClasseFlagsByValue = CP.getBindClassFlagsByValue(prm, primaryClassKey);
        if (prm.values == null) {
          if (prm.sub && Array.isArray(prm.sub)) {
            if (prm.label) {
              rtn.push(/* @__PURE__ */ wp.element.createElement("h5", null, prm.label));
              rtn.push(
                /* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, prm.sub.map((prm2, index) => /* @__PURE__ */ wp.element.createElement(Fragment2, { key: index }, /* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }))))
              );
            } else {
              rtn.push(...prm.sub.map((prm2) => /* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 })));
            }
          }
        } else if (_.isObject(prm.values)) {
          var { options: options3, values } = CP.parseSelections(prm.values);
          const currentClass2 = values.find((value2) => targetStates[kebabToCamel(value2)]);
          const onChangeCB = (value2) => {
            const updates = CP.getUpdatesFromStatesAndClasssFlags({
              states,
              allStates,
              allClassFlags,
              classFlags: classFlagsByValue[value2],
              bindClassFlags: bindClasseFlagsByValue[value2]
            });
            save(updates);
            if (prm.effect) {
              prm.effect(currentClass2, value2, targetStates, props);
            }
          };
          switch (prm.type) {
            case "radio": {
              rtn.push(/* @__PURE__ */ wp.element.createElement(RadioControl, { label: prm.label, onChange: onChangeCB, selected: currentClass2, options: options3, required: prm.required }));
              break;
            }
            case "buttons": {
              rtn.push(/* @__PURE__ */ wp.element.createElement(CP.SelectButtons, { label: prm.label, onChange: onChangeCB, selected: currentClass2, options: options3, required: prm.required }));
              break;
            }
            case "gridbuttons": {
              rtn.push(/* @__PURE__ */ wp.element.createElement(CP.SelectGridButtons, { label: prm.label, onChange: onChangeCB, selected: currentClass2, options: options3, required: prm.required }));
              break;
            }
            default: {
              rtn.push(/* @__PURE__ */ wp.element.createElement(SelectControl, { label: prm.label, onChange: onChangeCB, value: currentClass2, options: options3, required: prm.required }));
            }
          }
          if (prm.sub) {
            if (currentClass2 && prm.sub[currentClass2]) {
              let sub = [];
              prm.sub[currentClass2].forEach((prm2, index) => {
                sub.push(
                  /* @__PURE__ */ wp.element.createElement(Fragment2, { key: index }, /* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }))
                );
              });
              rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
            }
          }
        } else {
          const onChangeCB = () => {
            if (targetStates[prm.values]) {
              const updates = CP.getUpdatesFromStatesAndClasssFlags({
                allStates,
                allClassFlags
              });
              save(updates);
            } else {
              const updates = CP.getUpdatesFromStatesAndClasssFlags({
                allStates,
                allClassFlags,
                classFlags: classFlagsByValue[prm.values],
                bindClassFlags: bindClasseFlagsByValue[prm.values]
              });
              save(updates);
            }
            if (prm.effect) {
              prm.effect(currentClass, value, targetStates, props);
            }
          };
          rtn.push(/* @__PURE__ */ wp.element.createElement(CheckboxControl, { label: prm.label, onChange: onChangeCB, checked: !!targetStates[prm.values] }));
          if (prm.sub) {
            if (targetStates[prm.values]) {
              let sub = [];
              prm.sub.forEach((prm2, index) => {
                sub.push(
                  /* @__PURE__ */ wp.element.createElement(Fragment2, { key: index }, /* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm: prm2 }))
                );
              });
              rtn.push(/* @__PURE__ */ wp.element.createElement("div", { className: "sub" }, sub));
            }
          }
        }
      }
    }
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, rtn.map((item2, index) => /* @__PURE__ */ wp.element.createElement(Fragment2, { key: index }, item2)));
  };

  // ../blocks/_init/init/CP/components/SelectClassPanel.jsx
  var { __: __16 } = wp.i18n;
  var SelectClassPanelContext = wp.element.createContext({});
  var SelectClassPanel = (props) => {
    const { Fragment: Fragment2, useMemo: useMemo12, useCallback: useCallback4, createElement: el } = wp.element;
    const { PanelBody: PanelBody2 } = wp.components;
    const { blockClasssKey = "classes", classKey: primaryClassKey = "classes", setAttributes, attributes, itemKeys, triggerClasses } = wp.hooks.applyFilters("catpow.SelectClassPanelProps", props);
    const selectiveClasses = useMemo12(() => {
      if (!triggerClasses || !triggerClasses.item) {
        if (!props.selectiveClasses) return [];
        if (Array.isArray(props.selectiveClasses)) {
          return CP.resolveSelectiveClassesPresets(props.selectiveClasses);
        }
        return CP.resolveSelectiveClassesPresets(Object.values(props.selectiveClasses));
      }
      const blockStates = CP.classNamesToFlags(attributes[blockClasssKey]);
      return CP.resolveSelectiveClassesPresets(triggerClasses.item[Object.keys(triggerClasses.item).find((value2) => blockStates[value2])]);
    }, [props.selectiveClasses, triggerClasses && attributes[blockClasssKey]]);
    const item = useMemo12(() => {
      if (!itemKeys) return attributes;
      return CP.getTheItem(props);
    }, [attributes, itemKeys]);
    const states = useMemo12(() => CP.classNamesToFlags(item?.[primaryClassKey]), [item?.[primaryClassKey]]);
    const allStates = useMemo12(() => {
      const allStates2 = { [primaryClassKey]: states };
      const addClassKeyFlagsInPrm = (prm, flags) => {
        if (!prm) return;
        if (prm.classKey) {
          flags[prm.classKey] = true;
        }
        if (prm.sub) {
          if (Array.isArray(prm.sub)) {
            prm.sub.forEach((subPrm) => addClassKeyFlagsInPrm(subPrm, flags));
          } else {
            for (const subPrms of Object.values(prm.sub)) {
              subPrms.forEach((subPrm) => addClassKeyFlagsInPrm(subPrm, flags));
            }
          }
        }
        if (prm.bind) {
          if (typeof prm.values === "string") {
            if (!Array.isArray(prm.bind)) {
              Object.keys(prm.bind).forEach((classKey) => {
                if (classKey !== "_") {
                  flags[classKey] = true;
                }
              });
            }
          } else {
            for (const bindClasses of Object.values(prm.bind)) {
              if (!Array.isArray(bindClasses)) {
                Object.keys(bindClasses).forEach((classKey) => {
                  if (classKey !== "_") {
                    flags[classKey] = true;
                  }
                });
              }
            }
          }
        }
      };
      const classKeyFlags = {};
      if (Array.isArray(selectiveClasses)) {
        selectiveClasses.forEach((prm) => addClassKeyFlagsInPrm(prm, classKeyFlags));
      }
      Object.keys(classKeyFlags).forEach((classKey) => {
        allStates2[classKey] = CP.classNamesToFlags(item?.[classKey]);
      });
      return allStates2;
    }, [selectiveClasses, item, states, primaryClassKey]);
    const save = useCallback4(
      (data) => {
        if (itemKeys) {
          const targetItem = CP.getTheItem(props);
          if (!targetItem) {
            return;
          }
          Object.assign(targetItem, data);
          CP.saveItem(props);
        } else {
          setAttributes(data);
        }
      },
      [setAttributes, itemKeys]
    );
    const saveClasses = useCallback4(
      (classKey = primaryClassKey) => {
        save({ [classKey]: CP.flagsToClassNames(allStates[classKey]) });
      },
      [primaryClassKey, save, allStates]
    );
    const colorNumber = useMemo12(
      () => CP.getClosestBlockAttributesComputed(({ classes, className }) => CP.getColorNumber(classes || className), wp.data.select("core/block-editor").getSelectedBlock(), itemKeys)
    );
    const block = wp.data.select("core/block-editor").getSelectedBlock();
    if (!item || !selectiveClasses) {
      return false;
    }
    return /* @__PURE__ */ wp.element.createElement(PanelBody2, { title: props.title, initialOpen: props.initialOpen || false, icon: props.icon }, /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanelContext.Provider, { value: { props, item, states, allStates, save, saveClasses, primaryClassKey, block, colorNumber } }, selectiveClasses.map((prm, index) => /* @__PURE__ */ wp.element.createElement(Fragment2, { key: index }, prm && /* @__PURE__ */ wp.element.createElement(SelectClassPanelBlock, { prm }))), props.children));
  };

  // ../blocks/_init/init/CP/components/AlignClassToolbar.jsx
  var { useMemo: useMemo5 } = wp.element;
  var AlignClassToolbar = (props) => {
    const { setAttributes, attributes, classKey = "classes", aligns = { left: "is-align-left", center: "is-align-center", right: "is-align-right" } } = props;
    const { BlockAlignmentToolbar } = wp.blockEditor;
    const classSet = useMemo5(() => new Set(attributes[classKey]?.split(" ") || []), [attributes[classKey]]);
    const alignClassSet = useMemo5(() => new Set(Object.values(aligns)), [aligns]);
    return /* @__PURE__ */ wp.element.createElement(
      BlockAlignmentToolbar,
      {
        value: Object.entries(aligns).find(([key, val]) => classSet.has(val))?.[0] || "left",
        controls: Object.keys(aligns),
        onChange: (align) => {
          setAttributes({ [classKey]: [...classSet.difference(alignClassSet).add(aligns[align])].join(" ") });
        }
      }
    );
  };

  // ../blocks/_init/init/CP/components/VerticalAlignClassToolbar.jsx
  var { useMemo: useMemo6 } = wp.element;
  var VerticalAlignClassToolbar = (props) => {
    const { setAttributes, attributes, classKey = "classes", aligns = { top: "has-vertical-align-top", center: "has-vertical-align-middle", bottom: "has-vertical-align-bottom" } } = props;
    const { BlockVerticalAlignmentToolbar } = wp.blockEditor;
    const classSet = useMemo6(() => new Set(attributes[classKey]?.split(" ") || []), [attributes[classKey]]);
    const alignClassSet = useMemo6(() => new Set(Object.values(aligns)), [aligns]);
    return /* @__PURE__ */ wp.element.createElement(
      BlockVerticalAlignmentToolbar,
      {
        value: Object.entries(aligns).find(([key, val]) => classSet.has(val))?.[0] || "top",
        controls: Object.keys(aligns),
        onChange: (align) => {
          setAttributes({ [classKey]: [...classSet.difference(alignClassSet).add(aligns[align])].join(" ") });
        }
      }
    );
  };

  // ../blocks/_init/init/CP/components/ImagePositionClassToolbar.jsx
  var ImagePositionClassToolbar = (props) => /* @__PURE__ */ wp.element.createElement(AlignClassToolbar, { aligns: { left: "has-image-left", right: "has-image-right" }, ...props });

  // ../blocks/_init/init/CP/components/PositionInput.jsx
  init_react();
  var valueToPosition = (val) => {
    let [x, y] = val ? val.split(" ") : [50, 50];
    if (x === void 0 || x === "center") {
      x = 50;
    } else if (x === "left") {
      x = 0;
    } else if (x === "right") {
      x = 100;
    } else {
      x = parseInt(x);
      if (isNaN(x)) {
        x = 50;
      }
    }
    if (y === void 0 || y === "center") {
      y = 50;
    } else if (y === "top") {
      y = 0;
    } else if (y === "bottom") {
      y = 100;
    } else {
      y = parseInt(y);
      if (isNaN(y)) {
        y = 50;
      }
    }
    return { x, y };
  };
  var positionToValue = (pos) => {
    let { x, y } = pos;
    if (x === 0) x = "left";
    else if (x === 50) x = "center";
    else if (x === 100) x = "right";
    else {
      x += "%";
    }
    if (y === 0) y = "top";
    else if (y === 50) y = "center";
    else if (y === 100) y = "bottom";
    else {
      y += "%";
    }
    return `${x} ${y}`;
  };
  var PositionInput2 = (props) => {
    const { Button: Button2, ButtonGroup, Icon: Icon3 } = wp.components;
    const { onChange } = props;
    const pos = useMemo(() => valueToPosition(props.value), [props.value]);
    const [showGrid, setShowGrid] = useState(pos.x % 10 === 0 && pos.y % 10 === 0);
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "cp" }, /* @__PURE__ */ wp.element.createElement("div", { className: "positioninput-" }, /* @__PURE__ */ wp.element.createElement("div", { className: "_input" }, /* @__PURE__ */ wp.element.createElement(PositionInput, { onChange: (pos2) => onChange(positionToValue(pos2)), ...pos, grid: showGrid ? 10 : 0, snap: showGrid })), /* @__PURE__ */ wp.element.createElement("div", { className: "_controls" }, /* @__PURE__ */ wp.element.createElement(
      Icon3,
      {
        className: clsx("_icon", { "is-active": showGrid }),
        icon: "grid-view",
        size: 16,
        onClick: () => {
          setShowGrid(!showGrid);
        }
      }
    ))));
  };

  // ../blocks/_init/init/CP/components/SelectColorClass.jsx
  var SelectColorClass = (props) => {
    const { BaseControl: BaseControl3 } = wp.components;
    const { label, help } = props;
    return /* @__PURE__ */ wp.element.createElement(BaseControl3, { label, help }, /* @__PURE__ */ wp.element.createElement(CP.SelectThemeColor, { onChange: props.onChange, selected: props.selected }));
  };

  // ../blocks/_init/init/CP/components/SelectPatternClass.jsx
  var SelectPatternClass = (props) => {
    const { BaseControl: BaseControl3 } = wp.components;
    const { label, help, selected, onChange } = props;
    var items = Array.from(Array(6), (v, i) => {
      var classes = "bgPattern" + i;
      const value2 = "pattern" + i;
      if (value2 == selected) {
        classes += " active";
      }
      return /* @__PURE__ */ wp.element.createElement("li", { className: classes, onClick: () => onChange(value2), key: value2 }, " ");
    });
    return /* @__PURE__ */ wp.element.createElement(BaseControl3, { label, help }, /* @__PURE__ */ wp.element.createElement("ul", { className: "cp-selectpattern" }, items));
  };

  // ../blocks/_init/init/CP/components/SelectSize.jsx
  init_react();
  var { __: __17 } = wp.i18n;
  var options2 = [
    { value: "cover", label: __17("\u5916\u63A5", "catpow") },
    { value: "contain", label: __17("\u5185\u63A5", "catpow") },
    { value: "auto", label: __17("\u81EA\u52D5", "catpow") },
    { value: "custom", label: __17("\u30AB\u30B9\u30BF\u30E0", "catpow") }
  ];
  var regularTypes = ["cover", "contain", "auto"];
  var SelectSize = (props) => {
    const { onChange } = props;
    const { RangeControl: RangeControl2 } = wp.components;
    const [type, setType] = useState(regularTypes.includes(props.value) ? props.value : "custom");
    const [size, setSize] = useState(parseInt(props.value) || 100);
    useEffect(() => {
      onChange(type === "custom" ? size + "px" : type);
    }, [type, size]);
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(CP.SelectButtons, { label: props.label, onChange: setType, selected: type, options: options2 }), type === "custom" && /* @__PURE__ */ wp.element.createElement(RangeControl2, { onChange: setSize, value: size, min: props.min || 5, max: props.max || 1e3, step: props.step || 5 }));
  };

  // ../blocks/_init/init/CP/components/SelectPositionClass.jsx
  var SelectPositionClass = (props) => {
    const { BaseControl: BaseControl3 } = wp.components;
    const rows = [
      ["topLeft", "top", "topRight"],
      ["left", "center", "right"],
      ["bottomLeft", "bottom", "bottomRight"]
    ];
    const values = _.flatten(rows);
    const { label, help, attributes, setAttributes, itemKeys, disable, key: classKey = "classes" } = props;
    const item = (itemKeys ? CP.getTheItem(props) : attributes) || {};
    const classSet = new Set((item[classKey] || "").split(" "));
    const value2 = values.find((value3) => classSet.has(value3));
    const select = (value3) => {
      values.forEach((value4) => classSet.delete(value4));
      classSet.add(value3);
      const data = { [classKey]: [...classSet].filter(Boolean).join(" ") };
      if (itemKeys) {
        const targetItem = CP.getTheItem(props);
        if (!targetItem) {
          return;
        }
        Object.assign(targetItem, data);
        CP.saveItem(props);
      } else {
        setAttributes(data);
      }
    };
    return /* @__PURE__ */ wp.element.createElement(BaseControl3, { label, help }, /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "cp" }, /* @__PURE__ */ wp.element.createElement("table", { className: "selectposition-" }, /* @__PURE__ */ wp.element.createElement("tbody", { className: "_body" }, rows.map((cols, index) => /* @__PURE__ */ wp.element.createElement("tr", { className: "_row", key: index }, cols.map((col) => {
      var isChecked = value2 == col;
      if (disable && disable.includes(col)) {
        return /* @__PURE__ */ wp.element.createElement("td", { className: "_cell is-disabled", key: col }, " ");
      }
      return /* @__PURE__ */ wp.element.createElement(
        "td",
        {
          className: clsx("_cell", { "is-active": isChecked }),
          onClick: () => select(col),
          key: col
        },
        " "
      );
    })))))));
  };

  // ../blocks/_init/init/CP/components/ImporterCSVPanel.jsx
  var ImporterCSVPanel = (props) => {
    const { PanelBody: PanelBody2, FormFileUpload } = wp.components;
    let reader = new FileReader();
    reader.onload = (e) => {
      props.callback(CP.parseCSV(e.target.result));
    };
    return /* @__PURE__ */ wp.element.createElement(PanelBody2, { title: props.title, initialOpen: false, icon: props.icon }, /* @__PURE__ */ wp.element.createElement(
      FormFileUpload,
      {
        label: "CSV",
        accept: "text/csv",
        onChange: (e) => {
          reader.readAsText(e.target.files[0]);
        }
      }
    ));
  };

  // ../blocks/_init/init/CP/components/SelectBreakPointToolbar.jsx
  var { __: __18 } = wp.i18n;
  var SelectBreakPointToolbar = (props) => {
    const { ToolbarGroup: ToolbarGroup2 } = wp.components;
    return /* @__PURE__ */ wp.element.createElement(
      ToolbarGroup2,
      {
        controls: props.breakpoints.map((bp) => {
          let title = bp == "0" ? __18("\u30FC", "catpow") : bp;
          return {
            icon: /* @__PURE__ */ wp.element.createElement("svg", { viewBox: "0 0 100 100" }, /* @__PURE__ */ wp.element.createElement("text", { style: { "font-size": "50px" }, x: 50, y: 50, textAnchor: "middle", dominantBaseline: "middle" }, title)),
            isActive: props.value == bp,
            onClick: () => props.onChange(bp)
          };
        })
      }
    );
  };

  // ../blocks/_init/init/CP/components/SelectModeToolbar.jsx
  var SelectModeToolbar = (props) => {
    const { BlockControls: BlockControls2 } = wp.blockEditor;
    const { ToolbarGroup: ToolbarGroup2 } = wp.components;
    const { setAttributes, attributes, modes = ["EditMode", "AltMode"] } = props;
    const SomeMode = modes.some((mode) => attributes[mode]);
    const icons = {
      EditMode: "edit",
      OpenMode: "video-alt3",
      AltMode: "welcome-comments",
      TextMode: "media-text"
    };
    const cond = {
      AltMode: "doLoop"
    };
    return /* @__PURE__ */ wp.element.createElement(BlockControls2, null, modes.map((mode) => {
      if (!attributes[mode] && SomeMode) {
        return false;
      }
      if (cond[mode] && !attributes[cond[mode]]) {
        return false;
      }
      return /* @__PURE__ */ wp.element.createElement(
        ToolbarGroup2,
        {
          controls: [
            {
              icon: icons[mode],
              title: mode,
              isActive: attributes[mode],
              onClick: () => setAttributes({ [mode]: !attributes[mode] })
            }
          ],
          key: mode
        }
      );
    }));
  };

  // ../blocks/_init/init/CP/components/SelectDeviceToolbar.jsx
  var SelectDeviceToolbar = (props) => {
    const { BlockControls: BlockControls2 } = wp.blockEditor;
    const { ToolbarGroup: ToolbarGroup2 } = wp.components;
    const { setAttributes, attributes, devices: devices2 = ["sp", "pc"], defaultInput } = props;
    return /* @__PURE__ */ wp.element.createElement(BlockControls2, null, devices2.map((device) => {
      return /* @__PURE__ */ wp.element.createElement(
        ToolbarGroup2,
        {
          controls: [
            {
              icon: CP.devices[device].icon,
              title: device,
              isActive: attributes.device === device,
              onClick: () => {
                if (attributes.device === device) {
                  setAttributes({ device: defaultInput || null });
                } else {
                  setAttributes({ device });
                }
              }
            }
          ],
          key: device
        }
      );
    }));
  };

  // ../blocks/_init/init/CP/components/ToggleVisible.jsx
  var { useState: useState4, useLayoutEffect: useLayoutEffect2 } = wp.element;
  var { Icon } = wp.components;
  var { __: __19 } = wp.i18n;
  var ToggleVisible = (props) => {
    const { className = "cp-togglevisible", ...otherProps } = props;
    const [isVisible, setIsVisible] = useState4(true);
    const [ref, setRef] = useState4(false);
    useLayoutEffect2(() => {
      if (!ref) return;
      const block = ref.closest(".wp-block");
      block.classList.toggle("is-visible", isVisible);
      const observer2 = new MutationObserver((entries) => {
        block.classList.toggle("is-visible", isVisible);
      });
      observer2.observe(block, { attributes: true, attributeFilter: ["class"] });
      return () => observer2.disconnect();
    }, [ref, isVisible]);
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className: clsx(className, isVisible ? "is-active" : "is-inactive"), onClick: () => setIsVisible(!isVisible), ...otherProps, ref: setRef }, /* @__PURE__ */ wp.element.createElement(Icon, { className: "_icon", icon: isVisible ? "visibility" : "hidden" })));
  };

  // ../blocks/_init/init/CP/components/EditItemsTable.jsx
  var EditItemsTable = (props) => {
    const { setAttributes, attributes, itemKeys = ["items"], isTemplate = false } = props;
    const { useCallback: useCallback4 } = wp.element;
    const { RichText: RichText2 } = wp.blockEditor;
    const classes = bem("cp-edititemstable");
    const items = CP.getTheItems({ attributes, itemKeys }) || [];
    const save = () => {
      setAttributes({ [itemKeys[0]]: JSON.parse(JSON.stringify(attributes[itemKeys[0]])) });
    };
    const getActiveColumns = useCallback4((props2) => {
      const columns2 = [];
      props2.columns.forEach((col) => {
        if (col.hasOwnProperty("cond")) {
          if (typeof col.cond === "function") {
            if (!col.cond(attributes)) {
              return false;
            }
          } else if (!col.cond) {
            return false;
          }
        }
        if (col.type === "dynamic") {
          columns2.push.apply(columns2, col.getColumns(attributes));
        } else {
          columns2.push(col);
        }
      });
      return columns2;
    }, []);
    const columns = getActiveColumns(props);
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, { prefix: "cp" }, /* @__PURE__ */ wp.element.createElement("table", { className: "cp-edititemstable" }, /* @__PURE__ */ wp.element.createElement("thead", null, /* @__PURE__ */ wp.element.createElement("tr", null, columns.map((col, c) => /* @__PURE__ */ wp.element.createElement("th", { key: c }, col.label || col.key)), /* @__PURE__ */ wp.element.createElement("th", null))), /* @__PURE__ */ wp.element.createElement("tbody", null, items.map((item = {}, index) => {
      const propsForControl = { attributes, setAttributes, itemKeys: [...itemKeys, index] };
      return /* @__PURE__ */ wp.element.createElement(
        "tr",
        {
          onClick: (e) => {
            setAttributes({ currentItemIndex: index });
          },
          key: index
        },
        columns.map((col, c) => {
          switch (col.type) {
            case "select": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                "select",
                {
                  value: item[col.key],
                  onChange: (e) => {
                    item[col.key] = e.target.value;
                    save();
                  }
                },
                col.options.map((option, o) => /* @__PURE__ */ wp.element.createElement("option", { key: o, value: option.value }, option.label))
              ));
            }
            case "text": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                RichText2,
                {
                  value: item[col.key],
                  onChange: (value2) => {
                    item[col.key] = value2;
                    save();
                  }
                }
              ));
            }
            case "number": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                "input",
                {
                  type: "number",
                  value: item[col.key],
                  onChange: ({ target: { value: value2 } }) => {
                    item[col.key] = value2;
                    save();
                  }
                }
              ));
            }
            case "color": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                "input",
                {
                  type: "color",
                  value: item[col.key],
                  onChange: ({ target: { value: value2 } }) => {
                    item[col.key] = value2;
                    save();
                  }
                }
              ));
            }
            case "date": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                "input",
                {
                  type: "date",
                  value: item[col.key],
                  onChange: ({ target: { value: value2 } }) => {
                    item[col.key] = value2;
                    save();
                  }
                }
              ));
            }
            case "image": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                CP.SelectResponsiveImage,
                {
                  ...{ attributes, setAttributes },
                  itemKeys: [...itemKeys, index],
                  keys: { src: col.key, ...col.keys },
                  size: col.size || "vga",
                  isTemplate
                }
              ));
            }
            case "picture": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(CP.SelectPictureSources, { ...{ attributes, setAttributes }, itemKeys: [...itemKeys, index], keys: col.keys, sizes: col.sizes, devices: col.devices, isTemplate }));
            }
            case "icon": {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(
                CP.InputIcon,
                {
                  prm: col,
                  item,
                  save: (values) => {
                    console.log(values);
                    Object.assign(item, values);
                    save();
                  }
                }
              ));
            }
            case "items": {
              col.columns.forEach((subCol) => {
                if (subCol.keys) {
                  subCol.keys.subItems = col.key;
                }
              });
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, /* @__PURE__ */ wp.element.createElement(CP.EditItemsTable, { ...{ attributes, setAttributes }, itemKeys: [...itemKeys, index, col.itemsKey], columns: col.columns, isTemplate }));
            }
            default: {
              return /* @__PURE__ */ wp.element.createElement("td", { key: c }, item[col.key]);
            }
          }
        }),
        /* @__PURE__ */ wp.element.createElement(
          CP.ItemControl,
          {
            tagName: "td",
            controls: {
              delete: (e) => CP.deleteItem(propsForControl),
              clone: (e) => CP.cloneItem(propsForControl),
              up: (e) => CP.upItem(propsForControl),
              down: (e) => CP.downItem(propsForControl)
            },
            float: false
          }
        )
      );
    }))));
  };

  // ../blocks/_init/init/CP/components/DummyImage.jsx
  var DummyImage = ({ className = "cp-dummyimage", text }) => {
    return /* @__PURE__ */ wp.element.createElement("img", { className, src: wpinfo.plugins_url + "/catpow/callee/dummy_image.php?text=" + text });
  };

  // ../blocks/_init/init/CP/components/DataStructure.jsx
  var DataStructure = (props) => {
    return /* @__PURE__ */ wp.element.createElement("ul", { className: "cp-datastructure" }, props.children);
  };
  var DataStructureItem = (props) => {
    const { useState: useState9 } = wp.element;
    const [open, setOpen] = useState9(false);
    return /* @__PURE__ */ wp.element.createElement("li", { className: "item " + (props.children ? "hasChildren " + (open ? "open" : "close") : "noChildren") }, /* @__PURE__ */ wp.element.createElement("h5", { className: "title", onClick: () => setOpen(!open) }, props.title, void 0 !== props.name && /* @__PURE__ */ wp.element.createElement("span", { className: "name" }, props.name)), !!open && !!props.children && /* @__PURE__ */ wp.element.createElement("div", { className: "children" }, props.children));
  };

  // ../blocks/_init/init/CP/components/EventInputCards.jsx
  var { useState: useState5, useReducer: useReducer2, useCallback: useCallback2, useEffect: useEffect3, useMemo: useMemo7 } = wp.element;
  var { BaseControl, Card, CardHeader, CardBody, CardFooter, Flex, FlexItem, FlexBlock, Icon: Icon2, TextControl } = wp.components;
  var EventInputCards = (props) => {
    const { title, onChange, processer } = props;
    const { processerId, eventTypes, parseEventValue, createEventValue, createEventString, eventParams } = processer;
    const reducer = useCallback2((state2, action) => {
      switch (action.type) {
        case "UPDATE_ALL": {
          return { events: action.events };
        }
        case "UPDATE": {
          const events = [...state2.events];
          const targetEvent = { ...events[action.index], ...action.event };
          events[action.index] = targetEvent;
          if (action.event.eventType) {
            const eventType = eventTypes[action.event.eventType] || eventTypes._custom;
            for (let key in targetEvent) {
              if (key === "eventType") {
                continue;
              }
              if (key === "extra") {
                const newExtra = { ...targetEvent.extra };
                for (let extraKey in newExtra) {
                  if (eventType[extraKey] == null) {
                    delete newExtra[extraKey];
                  }
                }
                targetEvent.extra = newExtra;
              } else {
                if (eventType[key] == null) {
                  delete targetEvent[key];
                }
              }
            }
          }
          for (let key in targetEvent) {
            if (key === "extra") {
              for (let extraKey in targetEvent.extra) {
                if (targetEvent.extra[extraKey] === "") {
                  delete targetEvent.extra[extraKey];
                }
              }
            } else if (targetEvent[key] === "") {
              delete targetEvent[key];
            }
          }
          return { ...state2, events };
        }
        case "CLONE": {
          state2.events.splice(action.index, 0, { ...state2.events[action.index] });
          return { ...state2 };
        }
        case "REMOVE": {
          state2.events.splice(action.index, 1);
          return { ...state2 };
        }
      }
      return state2;
    }, []);
    const [state, dispatch] = useReducer2(reducer, { events: [] });
    useEffect3(() => {
      const timer = setTimeout(() => {
        onChange(createEventValue(state.events));
      }, 500);
      return () => clearTimeout(timer);
    }, [state]);
    useEffect3(() => {
      dispatch({ type: "UPDATE_ALL", events: parseEventValue(props.value) });
    }, [props.value]);
    return /* @__PURE__ */ wp.element.createElement(BaseControl, null, (state.events.length > 0 ? state.events : [{}]).map((event, index) => /* @__PURE__ */ wp.element.createElement(EventInputCard, { title, event, index, processer, canRemove: state.events.length > 1, key: index, dispatch })));
  };
  var EventInputCard = (props) => {
    const { title, event, index, canRemove, processer, dispatch } = props;
    const { processerId, eventTypes, parseEventValue, createEventValue, createEventString, eventParams } = processer;
    const [editMode, setEditMode] = useState5(false);
    const activeEventParamNames = useMemo7(() => {
      if (eventTypes && event.eventType) {
        const eventType = eventTypes[event.eventType] || eventTypes["_custom"];
        if (eventType) {
          return Object.keys(eventParams).filter((paramName) => {
            return eventParams[paramName].common || eventType.options.indexOf(paramName) >= 0;
          });
        }
      }
      return Object.keys(eventParams).filter((paramName) => !eventParams[paramName].limited);
    }, [eventTypes, eventParams, event.eventType]);
    const eventTypeList = useMemo7(() => {
      if (!eventTypes) {
        return [];
      }
      return Object.keys(eventTypes).filter((eventType) => eventType !== "_custom");
    }, [eventTypes]);
    const eventParamsWithoutLabel = useMemo7(() => {
      const eventParamsWithoutLabel2 = {};
      Object.keys(eventParams).forEach((name) => {
        const { label, ...otherParams } = eventParams[name];
        eventParamsWithoutLabel2[name] = otherParams;
      });
      return eventParamsWithoutLabel2;
    }, [eventParams]);
    return /* @__PURE__ */ wp.element.createElement(Card, { className: "cp-eventinputcard" }, /* @__PURE__ */ wp.element.createElement(CardHeader, { className: "cp-eventinputcard__header" }, /* @__PURE__ */ wp.element.createElement(Flex, null, /* @__PURE__ */ wp.element.createElement(FlexBlock, null, title), /* @__PURE__ */ wp.element.createElement(FlexItem, null, canRemove && /* @__PURE__ */ wp.element.createElement(
      Icon2,
      {
        icon: "remove",
        onClick: () => {
          dispatch({ type: "REMOVE", index });
        }
      }
    ), /* @__PURE__ */ wp.element.createElement(
      Icon2,
      {
        icon: "insert",
        onClick: () => {
          dispatch({ type: "CLONE", index });
        }
      }
    ), /* @__PURE__ */ wp.element.createElement(Icon2, { icon: "edit", onClick: () => setEditMode(!editMode) })))), editMode && /* @__PURE__ */ wp.element.createElement(CardBody, { className: "cp-eventinputcard__body" }, eventTypes && /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item" }, /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item__inputs" }, /* @__PURE__ */ wp.element.createElement(
      TextControl,
      {
        value: event.eventType || "",
        onChange: (val) => {
          dispatch({
            type: "UPDATE",
            event: { eventType: val },
            index
          });
        },
        list: CP.getDataListId(processerId + "EventTypes", eventTypeList)
      }
    ))), /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item" }, /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item__pref" }, "@"), /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item__inputs" }, /* @__PURE__ */ wp.element.createElement(
      TextControl,
      {
        value: event.event || "",
        onChange: (val) => {
          dispatch({ type: "UPDATE", event: { event: val }, index });
        },
        list: CP.getDataListId(props.eventList || "mouseEvent")
      }
    ))), activeEventParamNames.map((paramName) => {
      const param = eventParams[paramName];
      return /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item is-type-" + (param.type || "text"), key: paramName }, /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item__title" }, param.label), /* @__PURE__ */ wp.element.createElement("div", { className: "cp-eventinputcard__item__inputs" }, /* @__PURE__ */ wp.element.createElement(
        CP.DynamicInput,
        {
          param: eventParamsWithoutLabel[paramName],
          value: param.extra ? event?.extra?.[paramName] : event[paramName] || "",
          onChange: (val) => {
            dispatch({
              type: "UPDATE",
              event: param.extra ? { extra: { ...event.extra, [paramName]: val } } : { [paramName]: val },
              index
            });
          }
        }
      )));
    })), /* @__PURE__ */ wp.element.createElement(CardFooter, { className: "cp-eventinputcard__footer", size: "xSmall", justify: "center" }, createEventString(event)));
  };

  // ../blocks/_init/init/CP/components/ServerSideRender.jsx
  var ServerSideRender = (props) => {
    const { className, block, attributes } = props;
    const { RawHTML, useState: useState9, useMemo: useMemo12, useRef: useRef3, useEffect: useEffect7 } = wp.element;
    const { useDebounce } = wp.compose;
    const [response, setResponse] = useState9(false);
    const [hold, setHold] = useState9(false);
    const [stylesheets, setStylesheets] = useState9([]);
    useEffect7(() => {
      if (hold) {
        return;
      }
      const path = "/cp/v1/blocks/render/" + block.split("/")[1];
      const data = {
        context: "edit",
        attributes
      };
      const post_id = wp.data.select("core/editor").getCurrentPostId();
      if (post_id) {
        data.post_id = post_id;
      }
      wp.apiFetch({ path, data, method: "POST" }).then((res) => {
        if (!res) {
          return;
        }
        setStylesheets(res.deps.styles);
        setResponse(res.rendered);
      }).catch((res) => {
        console.log(res);
      }).finally(() => {
        setTimeout(() => setHold(false), 500);
      });
      setHold(true);
    }, [JSON.stringify(attributes)]);
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(RawHTML, { className }, response), stylesheets.map((stylesheet) => /* @__PURE__ */ wp.element.createElement("link", { rel: "stylesheet", href: stylesheet, key: stylesheet })));
  };

  // ../blocks/_init/init/CP/components/ServerSideRenderPart.jsx
  var ServerSideRenderPart = (props) => {
    const { className, ...otherProps } = props;
    return /* @__PURE__ */ wp.element.createElement("div", { className }, "[ssr_parts" + Object.keys(otherProps).reduce((p, c) => p += ` ${c}=${otherProps[c]}`, "") + "]");
  };
  ServerSideRenderPart.Preview = (props) => {
    const { className, name, ...otherProps } = props;
    const { RawHTML, useState: useState9, useMemo: useMemo12, useRef: useRef3, useEffect: useEffect7 } = wp.element;
    const [response, setResponse] = useState9(false);
    const [hold, setHold] = useState9(false);
    const [stylesheets, setStylesheets] = useState9([]);
    useEffect7(() => {
      if (hold) {
        return;
      }
      const path = "/cp/v1/blocks/parts/" + name;
      const data = otherProps;
      console.log(data);
      const post_id = wp.data.select("core/editor").getCurrentPostId();
      if (post_id) {
        data.post_id = post_id;
      }
      wp.apiFetch({ path, data, method: "POST" }).then((res) => {
        if (!res) {
          return;
        }
        setStylesheets(res.deps.styles);
        setResponse(res.rendered);
      }).catch((res) => {
        console.error(res);
      }).finally(() => {
        setTimeout(() => setHold(false), 500);
      });
      setHold(true);
    }, [name, JSON.stringify(otherProps)]);
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(RawHTML, { className }, response), stylesheets.map((stylesheet) => /* @__PURE__ */ wp.element.createElement("link", { rel: "stylesheet", href: stylesheet, key: stylesheet })));
  };

  // ../blocks/_init/init/CP/components/TextAlignClassToolbar.jsx
  var { useMemo: useMemo8 } = wp.element;
  var TextAlignClassToolbar = (props) => {
    const { setAttributes, attributes, classKey = "classes", aligns = { left: "has-text-align-left", center: "has-text-align-center", right: "has-text-align-right" } } = props;
    const { AlignmentToolbar } = wp.blockEditor;
    const classSet = useMemo8(() => new Set(attributes[classKey]?.split(" ") || []), [attributes[classKey]]);
    const alignClassSet = useMemo8(() => new Set(Object.values(aligns)), [aligns]);
    return /* @__PURE__ */ wp.element.createElement(
      AlignmentToolbar,
      {
        value: Object.entries(aligns).find(([key, val]) => classSet.has(val))?.[0] || "left",
        controls: Object.keys(aligns),
        onChange: (align) => {
          setAttributes({ [classKey]: [...classSet.difference(alignClassSet).add(aligns[align])].join(" ") });
        }
      }
    );
  };

  // ../blocks/_init/init/CP/components/ColorVarTracer.jsx
  var ColorVarTracer = (props) => {
    const { target } = props;
    const { useMemo: useMemo12 } = wp.element;
    const vars = useMemo12(() => {
      const vars2 = {};
      if (target) {
        const styles = getComputedStyle(target);
        ["b", "s", "t", "m", "a", "i"].forEach((k) => {
          ["h", "s", "l"].forEach((r2) => {
            ["", "-container"].forEach((p) => {
              const name = `--cp${p}-tones-${k}-${r2}`;
              vars2[name] = styles.getPropertyValue(name);
            });
          });
        });
      }
      return vars2;
    }, [target]);
    return /* @__PURE__ */ wp.element.createElement("div", { style: vars }, props.children);
  };

  // ../blocks/_init/init/CP/components/PlacedPictures.jsx
  var PlacedPictures = (props) => {
    const { className, attributes, keys = {} } = props;
    const item = (props.itemKeys ? CP.getTheItem(props) : attributes) || {};
    const pictures = item[keys.pictures] || [];
    return /* @__PURE__ */ wp.element.createElement("div", { className }, pictures && pictures.map((picture = {}, index) => {
      const { style, code, sources, src, alt } = picture;
      return /* @__PURE__ */ wp.element.createElement("div", { className: "item", style: CP.parseStyleString(style), key: index }, code || /* @__PURE__ */ wp.element.createElement("picture", { className: "picture" }, sources && sources.map((source) => /* @__PURE__ */ wp.element.createElement("source", { srcSet: source.srcset, media: CP.devices[source.device].media_query, "data-device": source.device, key: source.device })), /* @__PURE__ */ wp.element.createElement("img", { className: "img", src, alt })));
    }));
  };
  PlacedPictures.Edit = (props) => {
    const { className, setAttributes, attributes, itemKeys, keys = {}, devices: devices2 = [] } = props;
    const { useState: useState9, useMemo: useMemo12, useCallback: useCallback4, useRef: useRef3, useEffect: useEffect7 } = wp.element;
    const { BlockControls: BlockControls2, InspectorControls: InspectorControls2 } = wp.blockEditor;
    const { BaseControl: BaseControl3, Icon: Icon3, PanelBody: PanelBody2, RangeControl: RangeControl2, TextControl: TextControl3, Toolbar, ToolbarGroup: ToolbarGroup2, ToolbarButton, ToolbarDropdownMenu } = wp.components;
    const item = (itemKeys ? CP.getTheItem(props) : attributes) || {};
    const pictures = item[keys.pictures] || [];
    const classes = useMemo12(() => bem("cp-placedpictures " + className), [className]);
    const [editMode, setEditMode] = useState9(false);
    const [currentItemNodes, setCurrentItemNodes] = useState9([]);
    const [currentItemIndexes, setCurrentItemIndexes] = useState9([]);
    const [containerNode, setContainerNode] = useState9(false);
    const targetRefs = useRef3([]);
    useEffect7(() => {
      setCurrentItemNodes(currentItemIndexes.sort().map((index) => targetRefs.current[index]));
    }, [currentItemIndexes, targetRefs, setCurrentItemNodes]);
    const remPx = useMemo12(() => parseFloat(getComputedStyle(document.documentElement).fontSize), []);
    const getPlaceStyle = useCallback4((bnd, tgtBnd) => {
      const style = {
        position: "absolute",
        width: Math.pround(tgtBnd.width / remPx, 2) + "rem",
        height: Math.pround(tgtBnd.height / remPx, 2) + "rem"
      };
      const px = (tgtBnd.left - bnd.left + tgtBnd.width / 2) / bnd.width;
      const py = (tgtBnd.top - bnd.top + tgtBnd.height / 2) / bnd.height;
      if (px < 0.35) {
        style.left = Math.pround((tgtBnd.left - bnd.left) / remPx, 4) + "rem";
      } else if (px > 0.65) {
        style.right = Math.pround((bnd.right - tgtBnd.right) / remPx, 4) + "rem";
      } else {
        style.left = "calc(50% + " + Math.pround((tgtBnd.left - bnd.left - bnd.width / 2) / remPx, 4) + "rem)";
      }
      if (py < 0.35) {
        style.top = Math.pround((tgtBnd.top - bnd.top) / remPx, 4) + "rem";
      } else if (py > 0.65) {
        style.bottom = Math.pround((bnd.bottom - tgtBnd.bottom) / remPx, 4) + "rem";
      } else {
        style.top = "calc(50% + " + Math.pround((tgtBnd.top - bnd.top - bnd.height / 2) / remPx, 4) + "rem)";
      }
      return style;
    }, []);
    const onClickItem = useCallback4(
      (e) => {
        const index = parseInt(e.currentTarget.dataset.index);
        const selected = currentItemIndexes.includes(index);
        if (e.shiftKey) {
          if (selected) {
            setCurrentItemIndexes(currentItemIndexes.filter((i) => i !== index));
          } else {
            setCurrentItemIndexes(currentItemIndexes.concat([index]));
          }
        } else if (!selected) {
          setCurrentItemIndexes([index]);
        }
      },
      [currentItemIndexes, setCurrentItemIndexes]
    );
    const save = useCallback4(() => {
      if (itemKeys) {
        const targetItem = CP.getTheItem(props);
        if (!targetItem) {
          return;
        }
        Object.assign(targetItem, { [keys.pictures]: JSON.parse(JSON.stringify(pictures)) });
        CP.saveItem(props);
      } else {
        setAttributes({ [keys.pictures]: JSON.parse(JSON.stringify(pictures)) });
      }
    }, [setAttributes, attributes, itemKeys, pictures]);
    useEffect7(() => {
      setAttributes({
        lock: {
          move: editMode,
          remove: false
        }
      });
    }, [editMode]);
    return /* @__PURE__ */ wp.element.createElement("div", { className: classes({ "is-edit-mode": editMode }), ref: setContainerNode }, /* @__PURE__ */ wp.element.createElement(BlockControls2, null, /* @__PURE__ */ wp.element.createElement(ToolbarButton, { icon: "images-alt", label: "edit decoration", isActive: editMode, onClick: () => setEditMode(!editMode) }), editMode && /* @__PURE__ */ wp.element.createElement(
      ToolbarButton,
      {
        icon: "welcome-add-page",
        label: "add item",
        onClick: () => {
          pictures.push({
            style: {
              width: "4rem",
              height: "4rem",
              top: "0rem",
              left: "0rem"
            },
            code: false,
            sources: devices2.map((device) => {
              return { device, srcset: CP.imageSrcOrDummy() };
            }),
            src: CP.imageSrcOrDummy(),
            alt: ""
          });
          save();
        }
      }
    ), editMode && currentItemIndexes.length > 0 && /* @__PURE__ */ wp.element.createElement(
      ToolbarButton,
      {
        icon: "insert",
        label: "insert",
        onClick: () => {
          pictures.push.apply(
            pictures,
            pictures.filter((item2, index) => currentItemIndexes.includes(index))
          );
          save();
        }
      }
    ), editMode && currentItemIndexes.length > 0 && pictures.length > currentItemIndexes.length && /* @__PURE__ */ wp.element.createElement(
      ToolbarButton,
      {
        icon: "remove",
        label: "remove",
        onClick: () => {
          currentItemIndexes.sort().reverse().forEach((index) => pictures.splice(index, 1));
          save();
        }
      }
    )), pictures && pictures.map((picture = {}, index) => {
      const { style, code, sources, src, alt } = picture;
      return /* @__PURE__ */ wp.element.createElement("div", { className: "item", style: CP.parseStyleString(style), onClick: (e) => editMode && onClickItem(e), "data-index": index, ref: (el) => targetRefs.current[index] = el, key: index }, code ? /* @__PURE__ */ wp.element.createElement(CP.DummyImage, { text: code }) : /* @__PURE__ */ wp.element.createElement(
        "picture",
        {
          className: "picture",
          onClick: (e) => editMode && currentItemIndexes.includes(index) && CP.selectImage(
            function(data) {
              Object.assign(picture, data);
              save();
            },
            { keys: { sources: "sources", src: "src", alt: "alt" }, size: "full", devices: devices2 }
          )
        },
        sources && sources.map((source) => /* @__PURE__ */ wp.element.createElement("source", { srcSet: source.srcset, media: CP.devices[source.device].media_query, "data-device": source.device, key: source.device })),
        /* @__PURE__ */ wp.element.createElement("img", { className: "img", src, alt })
      ));
    }), editMode && /* @__PURE__ */ wp.element.createElement(
      CP.BoundingBox,
      {
        targets: currentItemNodes,
        container: containerNode,
        onChange: () => {
          const bnd = containerNode.getBoundingClientRect();
          currentItemNodes.forEach((el) => {
            pictures[el.dataset.index].style = getPlaceStyle(bnd, el.getBoundingClientRect());
          });
          save();
        },
        onDeselect: () => {
          setCurrentItemIndexes([]);
        },
        onDuplicate: () => {
          pictures.push.apply(
            pictures,
            pictures.filter((item2, index) => currentItemIndexes.includes(index))
          );
          save();
        },
        onDelete: () => {
          currentItemIndexes.sort().reverse().forEach((index) => pictures.splice(index, 1));
          save();
        }
      }
    ));
  };

  // ../blocks/_init/init/CP/components/Link.jsx
  var Link = (props) => {
    const { blockTypeName, className, attributes, itemKeys, keys = { href: "href" }, ...otherProps } = props;
    const item = itemKeys ? CP.getTheItem(props) : attributes;
    const href = item?.[keys?.href] || "";
    const target = href.indexOf("://") !== -1 ? "_brank" : null;
    return /* @__PURE__ */ wp.element.createElement(
      "a",
      {
        className: className + (className.includes("cp-link") ? "" : " cp-link"),
        href,
        target,
        rel: target && "noopener",
        ...CP.extractEventDispatcherAttributes(blockTypeName, attributes, itemKeys),
        ...otherProps
      },
      props.children
    );
  };
  Link.Edit = (props) => {
    const { className, setAttributes, attributes, itemKeys, keys = { href: "href" }, isSelected = "auto", ...otherProps } = props;
    const { useMemo: useMemo12, useEffect: useEffect7, useState: useState9 } = wp.element;
    const item = useMemo12(() => (itemKeys ? CP.getTheItem(props) : attributes) || {}, [attributes, itemKeys]);
    const [hasSelection, setHasSelection] = useState9(false);
    const [ref, setRef] = useState9(false);
    const [popoverRef, setPopoverRef] = useState9(false);
    useEffect7(() => {
      if (!ref) {
        return;
      }
      const updateHasSelection = () => {
        setHasSelection(ref.ownerDocument.getSelection().containsNode(ref, true));
      };
      ref.ownerDocument.addEventListener("selectionchange", updateHasSelection);
      return () => {
        ref.ownerDocument.removeEventListener("selectionchange", updateHasSelection);
      };
    }, [ref, setHasSelection]);
    const states = { "is-selected": isSelected === "auto" ? hasSelection : isSelected };
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("span", { className: clsx("cp-link", className, states), ...otherProps, ref: setRef }, props.children, /* @__PURE__ */ wp.element.createElement("div", { className: "_popover", container: ".editor-visual-editor", inert: !hasSelection, ref: setPopoverRef }, /* @__PURE__ */ wp.element.createElement("div", { className: "_box" }, /* @__PURE__ */ wp.element.createElement(
      "div",
      {
        className: clsx("_input", states),
        contentEditable: "plaintext-only",
        suppressContentEditableWarning: true,
        onBlur: (e) => {
          const href = e.target.textContent;
          if (itemKeys) {
            const targetItem = CP.getTheItem(props);
            if (!targetItem) {
              return;
            }
            Object.assign(targetItem, { [keys.href]: href });
            CP.saveItem(props);
          } else {
            setAttributes({ [keys.href]: href });
          }
        }
      },
      item[keys.href] || ""
    )))));
  };

  // ../blocks/_init/init/CP/components/RTF.jsx
  var RTF = (props) => {
    const { className, pref = "cp-rtf", level = 3, attributes, itemKeys, keys = { text: "text" }, ...otherProps } = props;
    const item = (itemKeys ? CP.getTheItem(props) : attributes) || {};
    const text = item[keys.text] || "";
    return /* @__PURE__ */ wp.element.createElement("div", { className, ...otherProps, dangerouslySetInnerHTML: { __html: rtf(text, pref, level) } });
  };
  RTF.Edit = (props) => {
    const { className, pref = "cp-rtf", level = 3, setAttributes, attributes, itemKeys, keys = { text: "text" }, isSelected = true, ...otherProps } = props;
    const { useMemo: useMemo12, useCallback: useCallback4, useState: useState9 } = wp.element;
    const classes = useMemo12(() => bem("cp-rtf " + className), [className]);
    const item = useMemo12(() => (itemKeys ? CP.getTheItem(props) : attributes) || {}, [attributes, itemKeys]);
    const text = item[keys.text] || "";
    const updateText = useCallback4(
      (text2) => {
        if (itemKeys) {
          const targetItem = CP.getTheItem(props);
          if (!targetItem) {
            return;
          }
          Object.assign(targetItem, { [keys.text]: text2 });
          CP.saveItem(props);
        } else {
          setAttributes({ [keys.text]: text2 });
        }
      },
      [setAttributes, attributes, itemKeys, keys]
    );
    const editorFunction = useCallback4(
      (e) => {
        if (e.key === "Tab") {
          const text2 = e.target.value;
          const lineStart = Math.max(0, text2.slice(0, e.currentTarget.selectionStart).lastIndexOf("\n"));
          const lineEnd = e.currentTarget.selectionEnd + Math.max(0, text2.slice(e.currentTarget.selectionEnd).indexOf("\n"));
          let targetText = text2.slice(lineStart, lineEnd);
          if (e.shiftKey) {
            targetText = targetText.replaceAll("\n	", "\n");
          } else {
            targetText = targetText.replaceAll("\n", "\n	");
          }
          e.target.value = text2.slice(0, lineStart) + targetText + text2.slice(lineEnd);
          e.target.setSelectionRange(lineStart ? lineStart + 1 : 0, lineStart + targetText.length);
          updateText(e.target.value);
          e.preventDefault();
        }
      },
      [updateText]
    );
    const [savedText, setSavedText] = useState9(text);
    const [isActive, setIsActive] = useState9(false);
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement("div", { className: classes({ "is-active": isSelected && isActive }), onClick: () => setIsActive(!isActive), ...otherProps, dangerouslySetInnerHTML: { __html: rtf(text, pref) } }), /* @__PURE__ */ wp.element.createElement(Portal, { id: "EditRTF" }, /* @__PURE__ */ wp.element.createElement("div", { className: classes.portal({ "is-active": isSelected && isActive }) }, /* @__PURE__ */ wp.element.createElement("div", { className: classes.portal.preview(), dangerouslySetInnerHTML: { __html: rtf(text, pref, level) } }), /* @__PURE__ */ wp.element.createElement("div", { className: classes.portal.input() }, /* @__PURE__ */ wp.element.createElement(
      "textarea",
      {
        className: classes.portal.input.edit(),
        value: text,
        onKeyDown: editorFunction,
        onChange: (e) => {
          updateText(e.target.value);
        }
      }
    ), /* @__PURE__ */ wp.element.createElement("div", { className: classes.portal.input.buttons() }, /* @__PURE__ */ wp.element.createElement("div", { className: classes.portal.input.buttons.button("is-reset"), onClick: () => updateText(savedText) }, "Reset"), /* @__PURE__ */ wp.element.createElement(
      "div",
      {
        className: classes.portal.input.buttons.button("is-save"),
        onClick: () => {
          setSavedText(text);
          setIsActive(false);
        }
      },
      "Save"
    ))))));
  };

  // ../blocks/_init/init/CP/components/Loop.jsx
  var Loop = (props) => {
    const { current = 0, Component = "div", loop = false, ...otherProps } = props;
    const { useState: useState9, useMemo: useMemo12, useCallback: useCallback4, useEffect: useEffect7, useRef: useRef3 } = wp.element;
    const items = (() => {
      const items2 = Array.isArray(props.items) ? props.items : Number.isInteger(props.items) ? [...Array(props.items).keys()] : Array.from(props.items);
      items2.forEach((value2, index) => {
        if (typeof value2 !== "object") {
          items2[index] = { value: value2 };
        }
      });
      return items2;
    })();
    return (() => {
      const l = items.length;
      const h = l >> 1;
      return items.map((item, index) => {
        return /* @__PURE__ */ wp.element.createElement(Component, { ...otherProps, ...item, index, position: loop ? (index - current + l + h) % l - h : index - current, key: index });
      });
    })();
  };

  // ../blocks/_init/init/CP/components/Label.jsx
  var Label = (props) => {
    const { className = "cp-label", icon = "admin-generic", ...otherProps } = props;
    const { Icon: Icon3 } = wp.components;
    return /* @__PURE__ */ wp.element.createElement(CP.Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className, ...otherProps }, /* @__PURE__ */ wp.element.createElement(Icon3, { icon }), /* @__PURE__ */ wp.element.createElement("span", { className: "_body" }, props.children)));
  };

  // ../blocks/_init/init/CP/components/CustomColorVars.jsx
  var { __: __20 } = wp.i18n;
  var CustomColorVars = (props) => {
    const { useState: useState9, useRef: useRef3, useMemo: useMemo12, useCallback: useCallback4 } = wp.element;
    const { ColorPicker, CheckboxControl, Flex: Flex2, FlexItem: FlexItem2, FlexBlock: FlexBlock2, Button: Button2, Popover: Popover2 } = wp.components;
    const { label = __20("\u30AB\u30B9\u30BF\u30E0\u30AB\u30E9\u30FC", "catpow"), value: value2, onChange } = props;
    const cache2 = useRef3(value2);
    const [index, setIndex] = useState9(-1);
    const [useCustomColor, setUseCustomColor] = useState9(Object.keys(value2).length > 0);
    const classes = bem("cp-customcolorvars");
    const roles = [
      { key: "b", label: __20("\u80CC\u666F\u8272", "catpow") },
      { key: "s", label: __20("\u5F37\u8ABF\u80CC\u666F\u8272", "catpow") },
      { key: "t", label: __20("\u6587\u5B57\u8272", "catpow") },
      { key: "m", label: __20("\u57FA\u672C\u8272", "catpow") },
      { key: "a", label: __20("\u5F37\u8ABF\u8272", "catpow") },
      { key: "i", label: __20("\u53CD\u8EE2\u6587\u5B57\u8272", "catpow") }
    ];
    const keys = ["h", "s", "l"];
    const originalColors = useMemo12(() => {
      const originalColors2 = {};
      const selectedBlock = wp.data.select("core/block-editor").getSelectedBlock();
      const editorCanvas = document.querySelector('iframe[name="editor-canvas"]');
      const el = (editorCanvas ? editorCanvas.contentDocument : document).getElementById("block-" + selectedBlock.clientId);
      if (!el) {
        return originalColors2;
      }
      const styles = window.getComputedStyle(el);
      roles.forEach((role) => {
        const hsla = {};
        keys.forEach((key) => {
          hsla[key] = styles.getPropertyValue(`--cp-tones-${role.key}-${key}`);
        });
        originalColors2[role.key] = `hsl(${hsla.h},${hsla.s},${hsla.l})`;
      });
      return originalColors2;
    }, []);
    const colors = useMemo12(() => {
      const colors2 = {};
      roles.forEach((role) => {
        const hsla = {};
        if (keys.every((key) => {
          const name = `--cp-tones-${role.key}-${key}`;
          if (!value2.hasOwnProperty(name)) {
            return false;
          }
          hsla[key] = value2[name];
          return true;
        })) {
          colors2[role.key] = `hsl(${hsla.h},${hsla.s},${hsla.l})`;
        }
      });
      return colors2;
    }, []);
    const Item2 = useCallback4((props2) => {
      const { classes: classes2, role, originalColor, onChange: onChange2 } = props2;
      const [isOpen, setIsOpen] = useState9(false);
      const [isCustomized, setIsCustomized] = useState9(!!props2.color);
      const [color, setColor] = useState9(props2.color || originalColor);
      const onChangeComplete = useCallback4(
        (color2) => {
          setIsCustomized(true);
          setColor(color2.hex);
          onChange2({
            [`--cp-tones-${role.key}-h`]: color2.hsl.h + "",
            [`--cp-tones-${role.key}-s`]: color2.hsl.s + "%",
            [`--cp-tones-${role.key}-l`]: color2.hsl.l + "%"
          });
        },
        [onChange2, role, setColor]
      );
      const clearColorVars = useCallback4(() => {
        setIsCustomized(false);
        setColor(originalColor);
        onChange2({
          [`--cp-tones-${role.key}-h`]: null,
          [`--cp-tones-${role.key}-s`]: null,
          [`--cp-tones-${role.key}-l`]: null
        });
      }, [onChange2, role, originalColor, setColor, setIsCustomized]);
      return /* @__PURE__ */ wp.element.createElement("div", { className: classes2(flagsToClassNames({ isCustomized })) }, /* @__PURE__ */ wp.element.createElement("div", { className: classes2.chip(), onClick: () => setIsOpen(!isOpen), style: { backgroundColor: color } }, /* @__PURE__ */ wp.element.createElement("div", { className: classes2.chip.label() }, role.label)), isOpen && /* @__PURE__ */ wp.element.createElement(Popover2, { onClose: () => setIsOpen(false) }, /* @__PURE__ */ wp.element.createElement(ColorPicker, { color, onChangeComplete }), /* @__PURE__ */ wp.element.createElement(Flex2, { justify: "center" }, /* @__PURE__ */ wp.element.createElement(FlexItem2, null, /* @__PURE__ */ wp.element.createElement(Button2, { text: "CLEAR", onClick: clearColorVars })))));
    }, []);
    const clearAllColorVars = useCallback4(() => {
      const vars = {};
      roles.forEach((role) => {
        keys.forEach((key) => {
          vars[`--cp-tones-${role.key}-${key}`] = null;
        });
      });
      onChange(vars);
    }, [onChange]);
    return /* @__PURE__ */ wp.element.createElement("div", { className: classes() }, /* @__PURE__ */ wp.element.createElement(
      CheckboxControl,
      {
        label,
        onChange: () => {
          if (useCustomColor) {
            cache2.current = value2;
            clearAllColorVars();
          } else {
            onChange(cache2.current);
          }
          setUseCustomColor(!useCustomColor);
        },
        checked: useCustomColor
      }
    ), /* @__PURE__ */ wp.element.createElement("div", { className: classes.items({ "is-active": useCustomColor }) }, roles.map((role) => /* @__PURE__ */ wp.element.createElement(Item2, { role, classes: classes.items.item, onChange, color: colors[role.key] || false, originalColor: originalColors[role.key], key: role.key }))));
  };

  // ../blocks/_init/init/CP/components/Message.jsx
  var Message = (props) => {
    const { useMemo: useMemo12 } = wp.element;
    const classes = useMemo12(() => bem("cp-message"), []);
    return /* @__PURE__ */ wp.element.createElement("div", { className: classes() }, /* @__PURE__ */ wp.element.createElement("div", { className: classes._body() }, props.children));
  };

  // ../blocks/_init/init/CP/components/NavBar.jsx
  var NavBar = (props) => {
    const { value: value2, label, onChange } = props;
    const { useMemo: useMemo12, useState: useState9 } = wp.element;
    const classes = bem("cp-navbar");
    const { options: options3 } = useMemo12(() => CP.parseSelections(props.options), [props.options]);
    return /* @__PURE__ */ wp.element.createElement("div", { className: classes() }, /* @__PURE__ */ wp.element.createElement("ul", { className: classes.items() }, label && /* @__PURE__ */ wp.element.createElement("li", { className: classes.items.item("is-label") }, label), options3.map((option) => /* @__PURE__ */ wp.element.createElement(
      "li",
      {
        className: classes.items.item({
          "is-active": option.value === value2
        }),
        onClick: () => onChange(option.value),
        key: option.label
      },
      option.label
    ))));
  };

  // ../blocks/_init/init/CP/data/example.js
  var { __: __21 } = wp.i18n;
  var dummyText = {
    title: __21("\u543E\u8F29\u306F\u732B\u3067\u3042\u308B\u3002", "catpow"),
    lead: __21("\u540D\u524D\u306F\u307E\u3060\u306A\u3044\u3002\u3069\u3053\u3067\u751F\u308C\u305F\u304B\u9813\u3068\u898B\u5F53\u304C\u3064\u304B\u306C\u3002\u4F55\u3067\u3082\u8584\u6697\u3044\u3058\u3081\u3058\u3081\u3057\u305F\u6240\u3067\u30CB\u30E3\u30FC\u30CB\u30E3\u30FC\u6CE3\u3044\u3066\u3044\u305F\u4E8B\u3060\u3051\u306F\u8A18\u61B6\u3057\u3066\u3044\u308B\u3002", "catpow"),
    text: __21("\u540D\u524D\u306F\u307E\u3060\u306A\u3044\u3002\u3069\u3053\u3067\u751F\u308C\u305F\u304B\u9813\u3068\u898B\u5F53\u304C\u3064\u304B\u306C\u3002\u4F55\u3067\u3082\u8584\u6697\u3044\u3058\u3081\u3058\u3081\u3057\u305F\u6240\u3067\u30CB\u30E3\u30FC\u30CB\u30E3\u30FC\u6CE3\u3044\u3066\u3044\u305F\u4E8B\u3060\u3051\u306F\u8A18\u61B6\u3057\u3066\u3044\u308B\u3002\u543E\u8F29\u306F\u3053\u3053\u3067\u59CB\u3081\u3066\u4EBA\u9593\u3068\u3044\u3046\u3082\u306E\u3092\u898B\u305F\u3002\u3057\u304B\u3082\u3042\u3068\u3067\u805E\u304F\u3068\u305D\u308C\u306F\u66F8\u751F\u3068\u3044\u3046\u4EBA\u9593\u4E2D\u3067\u4E00\u756A\u7370\u60AA\u306A\u7A2E\u65CF\u3067\u3042\u3063\u305F\u305D\u3046\u3060\u3002\u3053\u306E\u66F8\u751F\u3068\u3044\u3046\u306E\u306F\u6642\u3005\u6211\u3005\u3092\u6355\u3048\u3066\u716E\u3066\u98DF\u3046\u3068\u3044\u3046\u8A71\u3067\u3042\u308B\u3002\u3057\u304B\u3057\u305D\u306E\u5F53\u6642\u306F\u4F55\u3068\u3044\u3046\u8003\u3082\u306A\u304B\u3063\u305F\u304B\u3089\u5225\u6BB5\u6050\u3057\u3044\u3068\u3082\u601D\u308F\u306A\u304B\u3063\u305F\u3002", "catpow"),
    footer: __21("\u300E\u543E\u8F29\u306F\u732B\u3067\u3042\u308B\u300F\uFF08\u308F\u304C\u306F\u3044\u306F\u306D\u3053\u3067\u3042\u308B\uFF09\u3000\u590F\u76EE\u6F31\u77F3\u3000\u8457", "catpow")
  };
  var example = {
    attributes: {
      title: [dummyText.title],
      headerText: [dummyText.title],
      footerText: [dummyText.footer],
      lead: [dummyText.lead],
      text: [dummyText.text]
    },
    innerBlocks: [
      {
        name: "core/paragraph",
        attributes: {
          content: dummyText.text
        }
      }
    ]
  };
  wp.domReady(() => {
    wp.hooks.applyFilters("catpow.blocks.dummyText", dummyText);
    wp.hooks.applyFilters("catpow.blocks.example", example);
  });

  // ../blocks/_init/init/CP/data/store.js
  var cache = deepMap();
  var filters = {};
  var config = {};

  // ../blocks/_init/init/CP/data/convertibles.js
  var listedConvertibles = [
    "catpow/listed",
    "catpow/flow",
    "catpow/faq",
    "catpow/ranking",
    "catpow/dialog",
    "catpow/sphere",
    "catpow/slider",
    "catpow/banners",
    "catpow/lightbox",
    "catpow/panes",
    "catpow/slidablemenu",
    "catpow/showcase"
  ];
  var tableConvertibles = ["catpow/simpletable", "catpow/datatable", "catpow/comparetable", "catpow/layouttable"];

  // ../blocks/_init/init/CP/data/containers.js
  var mailContentsContainers = ["catpow/t-body", "catpow/t-box", "catpow/t-loop", "catpow/t-media-text"];

  // ../blocks/_init/init/CP/data/devices.js
  var devices = {
    sp: {
      icon: "smartphone",
      width: 480,
      media_query: "(max-width:640px)",
      sizes: "(max-width:640px) 480px",
      sizes_value: "480px",
      media_size: "medium_large",
      reg: /[^,]+ 480w,/,
      rep: " 480w,"
    },
    tb: {
      icon: "tablet",
      width: 960,
      media_query: "(max-width:1280px)",
      sizes: "(max-width:1280px) 960px",
      sizes_value: "960px",
      media_size: "full",
      reg: /[^,]+ 960w,/,
      rep: " 960w,"
    },
    lt: {
      icon: "laptop",
      width: 1440,
      media_query: "(max-width:1920px)",
      sizes: "(max-width:1920px) 1440px",
      sizes_value: "1440px",
      media_size: "full",
      reg: /[^,]+ 1440w,/,
      rep: " 1440w,"
    },
    pc: {
      icon: "desktop",
      width: 1920,
      media_query: false,
      sizes: "100vw",
      sizes_value: "100vw",
      media_size: "full",
      reg: /[^,]+$/,
      rep: ""
    }
  };

  // ../blocks/_init/init/CP/data/datalist.js
  var dataListPresets = {
    currency: ["AUD", "CAD", "CNY", "DKK", "HKD", "INR", "IDR", "JPY", "KRW", "MYR", "NOK", "PHP", "RUB", "SGD", "VND", "SEK", "CHF", "THB", "GBP", "USD", "TWD", "EUR", "BRL"],
    mouseEvent: ["click", "dblclick", "mouseup", "mousedown", "mouseenter", "mouseleave", "mouseover", "mouseout", "contextmenu"],
    playerEvent: [
      "canplay",
      "canplaythrough",
      "complete",
      "durationchange",
      "emptied",
      "ended",
      "loadeddata",
      "loadedmetadata",
      "pause",
      "play",
      "playing",
      "progress",
      "ratechange",
      "seeked",
      "seeking",
      "stalled",
      "suspend",
      "timeupdate",
      "volumechange",
      "waiting"
    ]
  };

  // ../blocks/_init/init/CP/data/selectiveClasses.js
  var { __: __22 } = wp.i18n;
  var selectiveClassesPresets = {
    customColorVars: {
      name: "customColorVars",
      input: "customColorVars",
      label: __22("\u30AB\u30B9\u30BF\u30E0\u30AB\u30E9\u30FC", "catpow"),
      vars: "vars"
    },
    isTemplate: {
      name: "template",
      input: "bool",
      key: "isTemplate",
      label: __22("\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8", "catpow"),
      sub: [
        {
          name: "loop",
          input: "bool",
          label: __22("\u30EB\u30FC\u30D7", "catpow"),
          key: "doLoop",
          sub: [
            {
              name: "contentPath",
              label: "content path",
              input: "text",
              key: "content_path"
            },
            { name: "query", label: "query", input: "textarea", key: "query" },
            {
              name: "loopCount",
              label: __22("\u30D7\u30EC\u30D3\u30E5\u30FC\u30EB\u30FC\u30D7\u6570", "catpow"),
              input: "range",
              key: "loopCount",
              min: 1,
              max: 16
            }
          ]
        }
      ]
    },
    backgroundColor: {
      name: "backgroundColor",
      type: "buttons",
      label: __22("\u80CC\u666F\u8272", "catpow"),
      values: {
        hasBackgroundColorNone: __22("\u306A\u3057", "catpow"),
        hasBackgroundColor: __22("\u901A\u5E38", "catpow"),
        hasBackgroundColorAlt: __22("\u5F37\u8ABF", "catpow")
      }
    },
    zIndex: {
      name: "zIndex",
      label: __22("z-index", "catpow"),
      input: "range",
      vars: "vars",
      key: "--cp-z-index",
      min: 1,
      max: 20
    },
    backgroundImage({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "backgroundImage",
        label: __22("\u80CC\u666F\u753B\u50CF", "catpow"),
        values: "hasBackgroundImage",
        classKey,
        sub: [
          {
            name: "fixed",
            label: __22("\u56FA\u5B9A", "catpow"),
            classKey,
            values: "hasBackgroundImageFixed"
          },
          {
            name: "blendmode",
            label: __22("\u30E2\u30FC\u30C9", "catpow"),
            vars,
            key: "--cp-background-image-blendmode",
            input: "blendmode"
          },
          {
            name: "opacity",
            label: __22("\u4E0D\u900F\u660E\u5EA6", "catpow"),
            vars,
            key: "--cp-background-image-opacity",
            input: "range",
            min: 0,
            max: 1,
            step: 0.1
          },
          {
            name: "backgroundimage",
            label: __22("\u80CC\u666F\u753B\u50CF", "catpow"),
            vars,
            prefix: "--cp-background-image",
            input: "backgroundimage"
          }
        ],
        ...otherParams
      };
    },
    backgroundPattern({ preset, vars = "vars", ...otherParams }) {
      return {
        name: "backgroundPattern",
        label: __22("\u80CC\u666F\u30D1\u30BF\u30FC\u30F3", "catpow"),
        values: "hasBackgroundPattern",
        sub: [
          {
            name: "backgroundimage",
            label: __22("\u80CC\u666F\u753B\u50CF", "catpow"),
            vars,
            prefix: "--cp-background-pattern",
            input: "backgroundimage"
          }
        ],
        ...otherParams
      };
    },
    align: {
      name: "align",
      type: "buttons",
      label: __22("\u6A2A\u63C3\u3048", "catpow"),
      required: true,
      values: {
        isAlignLeft: __22("\u5DE6", "catpow"),
        isAlignCenter: __22("\u4E2D", "catpow"),
        isAlignRight: __22("\u53F3", "catpow")
      }
    },
    alignContent: {
      name: "alignContent",
      type: "buttons",
      label: __22("\u30B3\u30F3\u30C6\u30F3\u30C4\u63C3\u3048", "catpow"),
      values: {
        hasAlignContentStart: __22("\u4E0A", "catpow"),
        hasAlignContentCenter: __22("\u4E2D\u592E", "catpow"),
        hasAlignContentSpaceBetween: __22("\u4E21\u7AEF", "catpow"),
        hasAlignContentEnd: __22("\u4E0B", "catpow")
      }
    },
    textAlign: {
      name: "textAlign",
      type: "buttons",
      label: __22("\u30C6\u30AD\u30B9\u30C8\u63C3\u3048", "catpow"),
      required: true,
      values: {
        hasTextAlignLeft: __22("\u5DE6\u63C3\u3048", "catpow"),
        hasTextAlignCenter: __22("\u4E2D\u592E", "catpow"),
        hasTextAlignRight: __22("\u53F3\u63C3\u3048", "catpow")
      }
    },
    hasTextType({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasTextType",
        label: __22("\u30C6\u30AD\u30B9\u30C8\u30BF\u30A4\u30D7", "catpow"),
        classKey,
        values: "hasTextType",
        sub: [{ preset: "textType", label: null }],
        ...otherParams
      };
    },
    textType: {
      name: "textType",
      type: "gridbuttons",
      label: __22("\u30C6\u30AD\u30B9\u30C8\u30BF\u30A4\u30D7", "catpow"),
      required: true,
      values: {
        hasTextTypeHeading: __22("\u898B\u51FA\u3057", "catpow"),
        hasTextTypeLead: __22("\u30EA\u30FC\u30C9", "catpow"),
        hasTextTypeParagraph: __22("\u672C\u6587", "catpow"),
        hasTextTypeUi: __22("UI", "catpow"),
        hasTextTypeCaption: __22("\u6CE8\u91C8", "catpow")
      }
    },
    verticalAlign: {
      name: "verticalAlign",
      type: "buttons",
      label: __22("\u5782\u76F4\u65B9\u5411\u63C3\u3048", "catpow"),
      required: true,
      values: {
        hasVerticalAlignTop: __22("\u4E0A\u63C3\u3048", "catpow"),
        hasVerticalAlignMiddle: __22("\u4E2D\u592E", "catpow"),
        hasVerticalAlignBottom: __22("\u4E0B\u63C3\u3048", "catpow")
      }
    },
    imagePosition: {
      name: "imagePosition",
      type: "buttons",
      label: __22("\u753B\u50CF\u4F4D\u7F6E", "catpow"),
      required: true,
      values: {
        hasImageLeft: __22("\u5DE6", "catpow"),
        hasImageRight: __22("\u53F3", "catpow")
      }
    },
    hasButtons: {
      label: __22("\u30DC\u30BF\u30F3", "catpow"),
      values: "hasButtons"
    },
    buttonParams: {
      sub: [
        { preset: "uiType", classKey: "buttonClasses" },
        { preset: "rank", classKey: "buttonClasses" },
        { name: "microcopy", label: __22("\u30DE\u30A4\u30AF\u30ED\u30B3\u30D4\u30FC", "catpow"), values: "hasMicroCopy", classKey: "buttonClasses" },
        { preset: "hasIcon", classKey: "buttonClasses" },
        { name: "caption", label: __22("\u30AD\u30E3\u30D7\u30B7\u30E7\u30F3", "catpow"), values: "hasCaption", classKey: "buttonClasses" },
        "event"
      ]
    },
    hasIcon: { label: __22("\u30A2\u30A4\u30B3\u30F3", "catpow"), values: "hasIcon", sub: ["icon"] },
    icon: { input: "icon", label: __22("\u30A2\u30A4\u30B3\u30F3", "catpow") },
    hasFontSize({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasFontSize",
        label: __22("\u6587\u5B57\u30B5\u30A4\u30BA", "catpow"),
        values: "hasFontSize",
        classKey,
        sub: [{ preset: "fontSize", classKey, vars, label: null }],
        ...otherParams
      };
    },
    fontSize({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "fontSize",
        type: "buttons",
        label: __22("\u6587\u5B57\u30B5\u30A4\u30BA", "catpow"),
        classKey,
        values: {
          hasFontSizeXLarge: __22("\u6975\u5927", "catpow"),
          hasFontSizeLarge: __22("\u5927", "catpow"),
          hasFontSizeMedium: __22("\u4E2D", "catpow"),
          hasFontSizeSmall: __22("\u5C0F", "catpow"),
          hasFontSizeXSmall: __22("\u6975\u5C0F", "catpow"),
          hasFontSizeCustom: ":admin-generic:"
        },
        sub: {
          hasFontSizeCustom: [
            {
              name: "fontSize",
              label: __22("\u6587\u5B57\u30B5\u30A4\u30BA", "catpow"),
              input: "range",
              vars,
              key: "--cp-font-size-custom",
              min: 10,
              max: 160,
              default: "1rem",
              coef: 0.0625,
              unit: "rem"
            }
          ]
        }
      };
    },
    hasFontWeight({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasFontWeight",
        label: __22("\u6587\u5B57\u306E\u592A\u3055", "catpow"),
        classKey,
        values: "hasFontWeight",
        sub: [{ preset: "fontWeight", classKey, label: null }],
        ...otherParams
      };
    },
    fontWeight: {
      name: "fontWeight",
      type: "buttons",
      label: __22("\u6587\u5B57\u306E\u592A\u3055", "catpow"),
      values: {
        hasFontWeightLight: "L",
        hasFontWeightRegular: "R",
        hasFontWeightMedium: "M",
        hasFontWeightBold: "B",
        hasFontWeightHeavy: "H"
      }
    },
    hasFontFamily({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasFontFamily",
        label: __22("\u30D5\u30A9\u30F3\u30C8", "catpow"),
        classKey,
        values: "hasFontFamily",
        sub: [{ preset: "fontFamily", classKey, label: null }],
        ...otherParams
      };
    },
    fontFamily: {
      name: "fontFamily",
      type: "gridbuttons",
      label: __22("\u30D5\u30A9\u30F3\u30C8", "catpow"),
      values: {
        hasFontFamilyGothic: __22("\u30B4\u30B7\u30C3\u30AF", "catpow"),
        hasFontFamilyMincho: __22("\u660E\u671D", "catpow"),
        hasFontFamilyEnglish: __22("\u82F1\u6570", "catpow"),
        hasFontFamilyCode: __22("\u30B3\u30FC\u30C9", "catpow"),
        hasFontFamilyDecoration: __22("\u88C5\u98FE", "catpow"),
        hasFontFamilyScript: __22("\u7B46\u8A18", "catpow")
      }
    },
    safeFontFamily: {
      name: "safeFontFamily",
      type: "buttons",
      label: __22("\u30D5\u30A9\u30F3\u30C8", "catpow"),
      values: {
        hasFontSafeSerif: __22("\u30BB\u30EA\u30D5", "catpow"),
        hasFontSafeSansSerif: __22("\u30B5\u30F3\u30BB\u30EA\u30D5", "catpow"),
        hasFontSafeMonoSpaced: __22("\u7B49\u5E45", "catpow"),
        hasFontSafeGothic: __22("\u30B4\u30B7\u30C3\u30AF", "catpow"),
        hasFontSafeMincho: __22("\u660E\u671D", "catpow")
      }
    },
    safeFontWeight: {
      name: "safeFontWeight",
      type: "buttons",
      label: __22("\u592A\u5B57", "catpow"),
      values: "hasFontWeightSafeBold"
    },
    boxShadow: {
      name: "boxShadow",
      type: "buttons",
      label: __22("\u5F71", "catpow"),
      values: {
        hasBoxShadowInset: __22("\u5185", "catpow"),
        hasBoxShadowOutset: __22("\u5916", "catpow")
      },
      sub: {
        hasBoxShadowInset: [
          {
            name: "boxShadowInset",
            type: "buttons",
            values: {
              hasBoxShadowInsetSmall: __22("\u5C0F", "catpow"),
              hasBoxShadowInsetMedium: __22("\u4E2D", "catpow"),
              hasBoxShadowInsetLarge: __22("\u5927", "catpow")
            }
          }
        ],
        hasBoxShadowOutset: [
          {
            name: "boxShadowOutset",
            type: "buttons",
            values: {
              hasBoxShadowSmall: __22("\u5C0F", "catpow"),
              hasBoxShadowMedium: __22("\u4E2D", "catpow"),
              hasBoxShadowLarge: __22("\u5927", "catpow")
            }
          }
        ]
      }
    },
    hasTextShadow({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasTextShadow",
        label: __22("\u6587\u5B57\u5F71", "catpow"),
        classKey,
        values: "hasTextShadow",
        sub: [{ preset: "textShadow", vars, label: null }],
        ...otherParams
      };
    },
    textShadow({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "textShadow",
        type: "buttons",
        label: __22("\u6587\u5B57\u5F71", "catpow"),
        classKey,
        values: {
          hasTextShadowSmall: __22("\u5C0F", "catpow"),
          hasTextShadowMedium: __22("\u4E2D", "catpow"),
          hasTextShadowLarge: __22("\u5927", "catpow")
        },
        ...otherParams
      };
    },
    hasBorder({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasBorder",
        label: __22("\u67A0\u7DDA", "catpow"),
        classKey,
        values: "hasBorder",
        sub: [{ preset: "borderWidth", vars, label: null }],
        ...otherParams
      };
    },
    borderColor: {
      name: "borderColor",
      type: "buttons",
      label: __22("\u7DDA\u8272", "catpow"),
      values: {
        hasBorderColorNone: __22("\u306A\u3057", "catpow"),
        hasBorderColor: __22("\u901A\u5E38", "catpow"),
        hasBorderColorAlt: __22("\u5F37\u8ABF", "catpow")
      }
    },
    borderWidth({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "borderWidth",
        type: "buttons",
        label: __22("\u67A0\u7DDA", "catpow"),
        classKey,
        values: {
          hasBorderWidthThin: __22("\u7D30", "catpow"),
          hasBorderWidthMedium: __22("\u4E2D", "catpow"),
          hasBorderWidthBold: __22("\u592A", "catpow"),
          hasBorderWidthCustom: ":admin-generic:"
        },
        sub: {
          hasBorderWidthCustom: [
            {
              name: "borderWidthCustom",
              label: __22("\u67A0\u7DDA", "catpow"),
              input: "range",
              vars,
              key: "--cp-border-width-custom",
              min: 0,
              max: 4,
              default: ".2rem",
              step: 0.1,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    hasBorderRadius({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasBorderRadius",
        label: __22("\u89D2\u4E38", "catpow"),
        classKey,
        values: "hasBorderRadius",
        sub: [{ preset: "borderRadius", vars, label: null }],
        ...otherParams
      };
    },
    borderRadius({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "borderRadius",
        type: "buttons",
        label: __22("\u89D2\u4E38", "catpow"),
        classKey,
        values: {
          hasBorderRadiusSmall: __22("\u5C0F", "catpow"),
          hasBorderRadiusMedium: __22("\u4E2D", "catpow"),
          hasBorderRadiusLarge: __22("\u5927", "catpow"),
          hasBorderRadiusCustom: ":admin-generic:"
        },
        sub: {
          hasBorderRadiusCustom: [
            {
              name: "borderRadius",
              label: __22("\u89D2\u4E38", "catpow"),
              input: "range",
              vars,
              key: "--cp-border-radius-custom",
              min: 0,
              max: 5,
              default: "1em",
              step: 0.25,
              unit: "em"
            }
          ]
        },
        ...otherParams
      };
    },
    hasBorderImage({ preset, vars = "vars", ...otherParams }) {
      return {
        name: "hasBorderImage",
        label: __22("\u30DC\u30FC\u30C0\u30FC\u753B\u50CF", "catpow"),
        values: "hasBorderImage",
        sub: [{ preset: "borderImage", vars, label: null }],
        ...otherParams
      };
    },
    borderImage({ preset, vars = "vars", ...otherParams }) {
      return {
        name: "borderImage",
        input: "border",
        vars,
        key: "--cp-border-image",
        ...otherParams
      };
    },
    animation({ peset, vars = "vars", ...otherParams }) {
      return {
        name: "animation",
        label: __22("\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3", "catpow"),
        type: "buttons",
        values: { hasAnimation: __22("\u3042\u308A", "catpow"), hasNoAnimation: __22("\u306A\u3057", "catpow") },
        sub: {
          hasAnimation: [
            {
              name: "animationType",
              type: "gridbuttons",
              values: {
                hasAnimationTypeFade: __22("\u30D5\u30A7\u30FC\u30C9", "catpow"),
                hasAnimationTypeSlide: __22("\u30B9\u30E9\u30A4\u30C9", "catpow"),
                hasAnimationTypeZoom: __22("\u30BA\u30FC\u30E0", "catpow")
              },
              sub: {
                hasAnimationTypeSlide: [
                  {
                    name: "direction",
                    type: "buttons",
                    label: __22("\u65B9\u5411", "catpow"),
                    values: {
                      hasAnimationTypeSlideUp: __22("\u4E0A", "catpow"),
                      hasAnimationTypeSlideDown: __22("\u4E0B", "catpow"),
                      hasAnimationTypeSlideLeft: __22("\u5DE6", "catpow"),
                      hasAnimationTypeSlideRight: __22("\u53F3", "catpow")
                    }
                  }
                ],
                hasAnimationTypeZoom: [
                  {
                    name: "direction",
                    type: "buttons",
                    label: __22("\u65B9\u5411", "catpow"),
                    values: {
                      hasAnimationTypeZoomIn: __22("\u62E1\u5927", "catpow"),
                      hasAnimationTypeZoomOut: __22("\u7E2E\u5C0F", "catpow")
                    }
                  }
                ]
              }
            },
            {
              name: "animationEasing",
              type: "gridbuttons",
              values: {
                hasAnimationEasingLinear: __22("\u30EA\u30CB\u30A2", "catpow"),
                hasAnimationEasingEase: __22("\u30A4\u30FC\u30BA", "catpow"),
                hasAnimationEasingBound: __22("\u30D0\u30A6\u30F3\u30C9", "catpow"),
                hasAnimationEasingJump: __22("\u30B8\u30E3\u30F3\u30D7", "catpow")
              }
            },
            {
              name: "animationAmount",
              type: "gridbuttons",
              values: {
                hasAnimationAmountXSmall: __22("\u6975\u5C0F", "catpow"),
                hasAnimationAmountSmall: __22("\u5C0F", "catpow"),
                hasAnimationAmountMedium: __22("\u4E2D", "catpow"),
                hasAnimationAmountLarge: __22("\u5927", "catpow"),
                hasAnimationAmountXLarge: __22("\u6975\u5927", "catpow")
              }
            },
            {
              name: "animationSpeed",
              type: "gridbuttons",
              values: {
                hasAnimationSpeedXFast: __22("\u6975\u901F", "catpow"),
                hasAnimationSpeedFast: __22("\u901F", "catpow"),
                hasAnimationSpeedNormal: __22("\u4E2D", "catpow"),
                hasAnimationSpeedSlow: __22("\u9045", "catpow"),
                hasAnimationSpeedXSlow: __22("\u6975\u9045", "catpow")
              }
            },
            {
              name: "animationInterval",
              type: "gridbuttons",
              values: {
                hasAnimationIntervalXShort: __22("\u6975\u77ED", "catpow"),
                hasAnimationIntervalShort: __22("\u77ED", "catpow"),
                hasAnimationIntervalMedium: __22("\u4E2D", "catpow"),
                hasAnimationIntervalLong: __22("\u9577", "catpow"),
                hasAnimationIntervalXLong: __22("\u6975\u9577", "catpow")
              }
            }
          ]
        }
      };
    },
    headingTag({ preset, name = "headingTag", label = __22("\u898B\u51FA\u3057\u30BF\u30B0", "catpow"), key = "HeadingTag", classKey, ...otherParams }) {
      return {
        name,
        input: "buttons",
        key,
        label: __22(label, "catpow"),
        values: ["h1", "h2", "h3", "h4", "h5", "h6"],
        classKey,
        effect: (val, states, { attr, set }) => {
          const flags = CP.classNamesToFlags(attr[classKey]);
          for (const key2 in flags) {
            if (key2.slice(0, 7) === "isLevel") {
              flags[key2] = false;
            }
          }
          if (/^h\d$/.test(val)) {
            flags["isLevel" + val[1]] = true;
          }
          set({ [classKey]: CP.flagsToClassNames(flags) });
        },
        required: true,
        ...otherParams
      };
    },
    subHeadingTag({ preset, name = "headingTag", label = __22("\u526F\u898B\u51FA\u3057\u30BF\u30B0", "catpow"), key = "SubHeadingTag", ...otherParams }) {
      return {
        name,
        input: "buttons",
        key,
        label: __22(label, "catpow"),
        values: ["h1", "h2", "h3", "h4", "h5", "h6"],
        required: true,
        ...otherParams
      };
    },
    level: { name: "level", type: "buttons", label: __22("\u30EC\u30D9\u30EB", "catpow"), values: { isLevel1: "1", isLevel2: "2", isLevel3: "3", isLevel4: "4", isLevel5: "5", isLevel6: "6" } },
    hasHeadingType({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasHeadingType",
        label: __22("\u898B\u51FA\u3057\u30BF\u30A4\u30D7", "catpow"),
        classKey,
        values: "hasHeadingType",
        sub: [{ preset: "headingType", label: null }],
        ...otherParams
      };
    },
    headingType: {
      name: "headingType",
      type: "buttons",
      label: __22("\u898B\u51FA\u3057\u30BF\u30A4\u30D7", "catpow"),
      required: true,
      values: {
        hasHeadingTypeHeader: __22("\u30D8\u30C3\u30C0\u30FC", "catpow"),
        hasHeadingTypeHeadline: __22("\u30D8\u30C3\u30C9\u30E9\u30A4\u30F3", "catpow"),
        hasHeadingTypeCatch: __22("\u30AD\u30E3\u30C3\u30C1", "catpow")
      }
    },
    width: {
      name: "width",
      type: "buttons",
      label: __22("\u5E45", "catpow"),
      values: {
        hasWidthFull: __22("\u30D5\u30EB", "catpow"),
        hasWidthWide: __22("\u30EF\u30A4\u30C9", "catpow"),
        hasWidthRegular: __22("\u30EC\u30AE\u30E5\u30E9\u30FC", "catpow"),
        hasWidthCompact: __22("\u30B3\u30F3\u30D1\u30AF\u30C8", "catpow"),
        hasWidthNarrow: __22("\u30CA\u30ED\u30FC", "catpow")
      }
    },
    size: {
      name: "size",
      type: "buttons",
      label: __22("\u30B5\u30A4\u30BA", "catpow"),
      values: {
        isSizeXlarge: __22("\u6975\u5927", "catpow"),
        isSizeLarge: __22("\u5927", "catpow"),
        isSizeMedium: __22("\u4E2D", "catpow"),
        isSizeSmall: __22("\u5C0F", "catpow"),
        isSizeXsmall: __22("\u6975\u5C0F", "catpow")
      }
    },
    itemSize({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "itemSize",
        type: "buttons",
        label: __22("\u30A2\u30A4\u30C6\u30E0\u30B5\u30A4\u30BA", "catpow"),
        required: true,
        classKey,
        values: {
          hasItemSizeXSmall: __22("\u6975\u5C0F", "catpow"),
          hasItemSizeSmall: __22("\u5C0F", "catpow"),
          hasItemSizeMedium: __22("\u4E2D", "catpow"),
          hasItemSizeLarge: __22("\u5927", "catpow"),
          hasItemSizeXLarge: __22("\u6975\u5927", "catpow"),
          hasItemSizeCustom: ":admin-generic:"
        },
        sub: {
          hasItemSizeCustom: [
            {
              name: "itemSize",
              label: __22("\u30A2\u30A4\u30C6\u30E0\u30B5\u30A4\u30BA", "catpow"),
              vars: "vars",
              key: "--cp-size-i-custom",
              input: "responsiveItemSize"
            }
          ]
        },
        ...otherParams
      };
    },
    itemAlign: {
      name: "itemAlign",
      type: "buttons",
      label: __22("\u30A2\u30A4\u30C6\u30E0\u4F4D\u7F6E", "catpow"),
      values: {
        hasItemAlignLeft: __22("\u5DE6", "catpow"),
        hasItemAlignRight: __22("\u53F3", "catpow")
      }
    },
    hasItemGap({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasItemGap",
        label: __22("\u30A2\u30A4\u30C6\u30E0\u9593\u9694", "catpow"),
        classKey,
        values: "hasItemGap",
        sub: [
          { preset: "itemGapBlock", vars },
          { preset: "itemGapInline", vars }
        ],
        ...otherParams
      };
    },
    itemGapBlock({ preset, vars = "vars", ...otherParams }) {
      return {
        name: "itemGapBlock",
        type: "buttons",
        label: __22("\u7E26\u9593\u9694", "catpow"),
        values: {
          hasItemGapBlockXLarge: __22("\u6975\u5927", "catpow"),
          hasItemGapBlockLarge: __22("\u5927", "catpow"),
          hasItemGapBlockMedium: __22("\u4E2D", "catpow"),
          hasItemGapBlockSmall: __22("\u5C0F", "catpow"),
          hasItemGapBlockXSmall: __22("\u6975\u5C0F", "catpow"),
          hasItemGapBlockCustom: ":admin-generic:"
        },
        sub: {
          hasItemGapBlockCustom: [
            {
              name: "itemGapBlockCustom",
              input: "range",
              vars,
              key: "--cp-item-gap-block-custom",
              min: 0,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    itemGapInline({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "itemGapInline",
        type: "buttons",
        label: __22("\u6A2A\u9593\u9694", "catpow"),
        classKey,
        values: {
          hasItemGapInlineXLarge: __22("\u6975\u5927", "catpow"),
          hasItemGapInlineLarge: __22("\u5927", "catpow"),
          hasItemGapInlineMedium: __22("\u4E2D", "catpow"),
          hasItemGapInlineSmall: __22("\u5C0F", "catpow"),
          hasItemGapInlineXSmall: __22("\u6975\u5C0F", "catpow"),
          hasItemGapInlineCustom: ":admin-generic:"
        },
        sub: {
          hasItemGapInlineCustom: [
            {
              name: "itemGapInlineCustom",
              input: "range",
              vars,
              key: "--cp-item-gap-inline-custom",
              min: 0,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    cond: {
      name: "cond",
      input: "cond",
      label: __22("\u8868\u793A\u6761\u4EF6", "catpow")
    },
    event: {
      name: "event",
      input: "event",
      label: __22("\u30A4\u30D9\u30F3\u30C8", "catpow")
    },
    color: {
      name: "color",
      input: "color",
      label: __22("\u8272", "catpow")
    },
    colorScheme: {
      name: "colorScheme",
      type: "buttons",
      label: __22("\u914D\u8272", "catpow"),
      values: {
        hasColorSchemeReverted: __22("\u901A\u5E38", "catpow"),
        hasColorSchemeInverted: __22("\u53CD\u8EE2", "catpow")
      }
    },
    uiType: {
      name: "uiType",
      type: "gridbuttons",
      label: __22("UI\u30BF\u30A4\u30D7", "catpow"),
      values: {
        isUiTypeSolid: __22("\u30BD\u30EA\u30C3\u30C9", "catpow"),
        isUiTypeLinear: __22("\u30EA\u30CB\u30A2", "catpow"),
        isUiTypeText: __22("\u30C6\u30AD\u30B9\u30C8", "catpow")
      }
    },
    rank: {
      name: "rank",
      type: "gridbuttons",
      label: __22("\u30E9\u30F3\u30AF", "catpow"),
      values: {
        isRankPrimary: __22("\u512A\u5148", "catpow"),
        isRankSecondary: __22("\u6A19\u6E96", "catpow"),
        isRankTertiary: __22("\u526F\u6B21", "catpow")
      }
    },
    rate: {
      name: "rate",
      type: "gridbuttons",
      label: __22("\u30EC\u30FC\u30C8", "catpow"),
      values: {
        isRateRecommended: __22("\u63A8\u5968", "catpow"),
        isRateDefault: __22("\u6A19\u6E96", "catpow"),
        isRateDeprecated: __22("\u975E\u63A8\u5968", "catpow"),
        isRateSafe: __22("\u5B89\u5168", "catpow"),
        isRateWarn: __22("\u6CE8\u610F", "catpow"),
        isRateDanger: __22("\u5371\u967A", "catpow")
      }
    },
    clipPath({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "clipPath",
        label: __22("\u30AF\u30EA\u30C3\u30D7", "catpow"),
        values: "hasClipPath",
        classKey,
        sub: [
          {
            name: "shape",
            label: __22("\u5F62\u72B6", "catpow"),
            type: "buttons",
            required: true,
            classKey,
            values: {
              hasClipShapeEllipse: __22("\u6955\u5186", "catpow"),
              hasClipShapeSlope: __22("\u50BE\u659C", "catpow"),
              hasClipShapeArrow: __22("\u30A2\u30ED\u30FC", "catpow"),
              hasClipShapeTail: __22("\u30D5\u30AD\u30C0\u30B7", "catpow")
            },
            sub: {
              hasClipShapeEllipse: [
                {
                  name: "direction",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeBoth: __22("\u4E21\u65B9", "catpow"),
                    hasClipShapeUpper: __22("\u4E0A", "catpow"),
                    hasClipShapeBelow: __22("\u4E0B", "catpow")
                  }
                },
                {
                  name: "amount",
                  label: __22("\u91CF", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-amount",
                  min: 1,
                  max: 100
                }
              ],
              hasClipShapeSlope: [
                {
                  name: "uppper",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeUpperNone: __22("\u306A\u3057", "catpow"),
                    hasClipShapeUpperLeft: __22("\u5DE6", "catpow"),
                    hasClipShapeUpperRight: __22("\u53F3", "catpow")
                  }
                },
                {
                  name: "below",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeBelowNone: __22("\u306A\u3057", "catpow"),
                    hasClipShapeBelowLeft: __22("\u5DE6", "catpow"),
                    hasClipShapeBelowRight: __22("\u53F3", "catpow")
                  }
                },
                {
                  name: "upperHeight",
                  label: __22("\u4E0A\u9AD8\u3055", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-upper-height",
                  min: 8,
                  max: 400
                },
                {
                  name: "belowHeight",
                  label: __22("\u4E0B\u9AD8\u3055", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-below-height",
                  min: 8,
                  max: 400
                }
              ],
              hasClipShapeArrow: [
                {
                  name: "uppper",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeUpperNone: __22("\u306A\u3057", "catpow"),
                    hasClipShapeUpperIn: __22("\u5185", "catpow"),
                    hasClipShapeUpperOut: __22("\u5916", "catpow")
                  }
                },
                {
                  name: "below",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeBelowNone: __22("\u306A\u3057", "catpow"),
                    hasClipShapeBelowIn: __22("\u5185", "catpow"),
                    hasClipShapeBelowOut: __22("\u5916", "catpow")
                  }
                },
                {
                  name: "upperHeight",
                  label: __22("\u4E0A\u9AD8\u3055", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-upper-height",
                  min: 8,
                  max: 400
                },
                {
                  name: "belowHeight",
                  label: __22("\u4E0B\u9AD8\u3055", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-below-height",
                  min: 8,
                  max: 400
                }
              ],
              hasClipShapeTail: [
                {
                  name: "uppper",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeUpperNone: __22("\u306A\u3057", "catpow"),
                    hasClipShapeUpperIn: __22("\u5185", "catpow"),
                    hasClipShapeUpperOut: __22("\u5916", "catpow")
                  }
                },
                {
                  name: "below",
                  type: "buttons",
                  required: true,
                  classKey,
                  values: {
                    hasClipShapeBelowNone: __22("\u306A\u3057", "catpow"),
                    hasClipShapeBelowIn: __22("\u5185", "catpow"),
                    hasClipShapeBelowOut: __22("\u5916", "catpow")
                  }
                },
                {
                  name: "upperWidth",
                  label: __22("\u4E0A\u5E45", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-upper-width",
                  min: 8,
                  max: 400
                },
                {
                  name: "upperHeight",
                  label: __22("\u4E0A\u9AD8\u3055", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-upper-height",
                  min: 8,
                  max: 400
                },
                {
                  name: "belowWidth",
                  label: __22("\u4E0B\u5E45", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-below-width",
                  min: 8,
                  max: 400
                },
                {
                  name: "belowHeight",
                  label: __22("\u4E0B\u9AD8\u3055", "catpow"),
                  input: "range",
                  vars,
                  key: "--cp-clip-shape-below-height",
                  min: 8,
                  max: 400
                }
              ]
            }
          }
        ],
        ...otherParams
      };
    },
    hasSpacingType({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasSpacingType",
        label: __22("\u9593\u9694\u30FB\u4F59\u767D\u30BF\u30A4\u30D7", "catpow"),
        type: "buttons",
        values: { hasSpacingTypeBlock: __22("\u30D6\u30ED\u30C3\u30AF", "catpow"), hasSpacingTypeFrame: __22("\u30D5\u30EC\u30FC\u30E0", "catpow"), hasSpacingTypeCustom: __22("\u30AB\u30B9\u30BF\u30E0", "catpow") },
        classKey,
        sub: { hasSpacingTypeCustom: ["hasMargin", "hasPadding"] },
        ...otherParams
      };
    },
    hasMarginType({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasMarginType",
        label: __22("\u9593\u9694\u30BF\u30A4\u30D7", "catpow"),
        type: "buttons",
        values: { hasMarginTypeBlock: __22("\u30D6\u30ED\u30C3\u30AF", "catpow"), hasMarginTypeFrame: __22("\u30D5\u30EC\u30FC\u30E0", "catpow"), hasMarginTypeCustom: __22("\u30AB\u30B9\u30BF\u30E0", "catpow") },
        classKey,
        sub: { hasMarginTypeCustom: ["hasMargin"] },
        ...otherParams
      };
    },
    hasPadding({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasPadding",
        label: __22("\u30D1\u30C7\u30A3\u30F3\u30B0", "catpow"),
        values: "hasPadding",
        classKey,
        sub: [
          { preset: "paddingTop", classKey, vars },
          { preset: "paddingInline", classKey, vars },
          { preset: "paddingBottom", classKey, vars }
        ],
        ...otherParams
      };
    },
    paddingTop({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "paddingTop",
        type: "buttons",
        label: __22("\u4E0A\u30D1\u30C7\u30A3\u30F3\u30B0", "catpow"),
        classKey,
        values: {
          hasPaddingTopXLarge: __22("\u6975\u5927", "catpow"),
          hasPaddingTopLarge: __22("\u5927", "catpow"),
          hasPaddingTopMedium: __22("\u4E2D", "catpow"),
          hasPaddingTopSmall: __22("\u5C0F", "catpow"),
          hasPaddingTopXSmall: __22("\u6975\u5C0F", "catpow"),
          hasPaddingTopCustom: ":admin-generic:"
        },
        sub: {
          hasPaddingTopCustom: [
            {
              name: "paddingTopCustom",
              input: "range",
              classKey,
              vars,
              key: "--cp-padding-top-custom",
              min: 0,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    paddingInline({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "paddingInline",
        type: "buttons",
        label: __22("\u6A2A\u30D1\u30C7\u30A3\u30F3\u30B0", "catpow"),
        classKey,
        values: {
          hasPaddingInlineXLarge: __22("\u6975\u5927", "catpow"),
          hasPaddingInlineLarge: __22("\u5927", "catpow"),
          hasPaddingInlineMedium: __22("\u4E2D", "catpow"),
          hasPaddingInlineSmall: __22("\u5C0F", "catpow"),
          hasPaddingInlineXSmall: __22("\u6975\u5C0F", "catpow"),
          hasPaddingInlineCustom: ":admin-generic:"
        },
        sub: {
          hasPaddingInlineCustom: [
            {
              name: "paddingInlineCustom",
              input: "range",
              classKey,
              vars,
              key: "--cp-padding-inline-custom",
              min: 0,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    paddingBottom({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "paddingBottom",
        type: "buttons",
        label: __22("\u4E0B\u30D1\u30C7\u30A3\u30F3\u30B0", "catpow"),
        classKey,
        values: {
          hasPaddingBottomXLarge: __22("\u6975\u5927", "catpow"),
          hasPaddingBottomLarge: __22("\u5927", "catpow"),
          hasPaddingBottomMedium: __22("\u4E2D", "catpow"),
          hasPaddingBottomSmall: __22("\u5C0F", "catpow"),
          hasPaddingBottomXSmall: __22("\u6975\u5C0F", "catpow"),
          hasPaddingBottomCustom: ":admin-generic:"
        },
        sub: {
          hasPaddingBottomCustom: [
            {
              name: "paddingBottomCustom",
              input: "range",
              classKey,
              vars,
              key: "--cp-padding-bottom-custom",
              min: 0,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    customPadding({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "customPadding",
        label: __22("\u4F59\u767D", "catpow"),
        values: "hasCustomPadding",
        sub: [
          {
            name: "paddingTop",
            label: __22("\u4E0A\u4F59\u767D", "catpow"),
            input: "range",
            classKey,
            vars,
            key: "--cp-padding-top",
            min: 0,
            max: 400,
            step: 5,
            coef: 0.0625,
            unit: "rem"
          },
          {
            name: "paddingBottom",
            label: __22("\u4E0B\u4F59\u767D", "catpow"),
            input: "range",
            classKey,
            vars,
            key: "--cp-padding-bottom",
            min: 0,
            max: 400,
            step: 5,
            coef: 0.0625,
            unit: "rem"
          },
          {
            name: "paddingInline",
            label: __22("\u6A2A\u4F59\u767D", "catpow"),
            input: "range",
            classKey,
            vars,
            key: "--cp-padding-inline",
            min: 0,
            max: 100,
            step: 5,
            coef: 0.0625,
            unit: "rem"
          }
        ],
        ...otherParams
      };
    },
    hasMargin({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasMargin",
        label: __22("\u30DE\u30FC\u30B8\u30F3", "catpow"),
        values: "hasMargin",
        classKey,
        sub: [
          { preset: "marginTop", classKey, vars },
          { preset: "marginBottom", classKey, vars }
        ],
        ...otherParams
      };
    },
    marginTop({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "margin",
        type: "buttons",
        label: __22("\u4E0A\u30DE\u30FC\u30B8\u30F3", "catpow"),
        classKey,
        values: {
          hasMarginTopXLarge: __22("\u6975\u5927", "catpow"),
          hasMarginTopLarge: __22("\u5927", "catpow"),
          hasMarginTopMedium: __22("\u4E2D", "catpow"),
          hasMarginTopSmall: __22("\u5C0F", "catpow"),
          hasMarginTopXSmall: __22("\u6975\u5C0F", "catpow"),
          hasMarginTopCustom: ":admin-generic:"
        },
        sub: {
          hasMarginTopCustom: [
            {
              name: "marginTop",
              input: "range",
              classKey,
              vars,
              key: "--cp-margin-top-custom",
              min: -400,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    marginBottom({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "margin",
        type: "buttons",
        label: __22("\u4E0B\u30DE\u30FC\u30B8\u30F3", "catpow"),
        classKey,
        values: {
          hasMarginBottomXLarge: __22("\u6975\u5927", "catpow"),
          hasMarginBottomLarge: __22("\u5927", "catpow"),
          hasMarginBottomMedium: __22("\u4E2D", "catpow"),
          hasMarginBottomSmall: __22("\u5C0F", "catpow"),
          hasMarginBottomXSmall: __22("\u6975\u5C0F", "catpow"),
          hasMarginBottomCustom: ":admin-generic:"
        },
        sub: {
          hasMarginBottomCustom: [
            {
              name: "marginBottom",
              input: "range",
              classKey,
              vars,
              key: "--cp-margin-bottom-custom",
              min: -400,
              max: 400,
              step: 5,
              coef: 0.0625,
              unit: "rem"
            }
          ]
        },
        ...otherParams
      };
    },
    customMargin({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "customMargin",
        label: __22("\u9593\u9694", "catpow"),
        values: "hasCustomMargin",
        classKey,
        sub: [
          {
            name: "marginTop",
            label: __22("\u4E0A\u9593\u9694", "catpow"),
            input: "range",
            classKey,
            vars,
            key: "--cp-margin-top",
            min: -400,
            max: 400,
            step: 5,
            coef: 0.0625,
            unit: "rem"
          },
          {
            name: "marginBottom",
            label: __22("\u4E0B\u9593\u9694", "catpow"),
            input: "range",
            classKey,
            vars,
            key: "--cp-margin-bottom",
            min: -400,
            max: 400,
            step: 5,
            coef: 0.0625,
            unit: "rem"
          }
        ],
        ...otherParams
      };
    },
    hasContentWidth({ preset, classKey, vars = "vars", ...otherParams }) {
      return {
        name: "hasContentWidth",
        label: __22("\u30B3\u30F3\u30C6\u30F3\u30C4\u5E45", "catpow"),
        values: "hasContentWidth",
        classKey,
        sub: [{ preset: "contentWidth", classKey, vars, label: null }],
        ...otherParams
      };
    },
    contentWidth({ preset, vars = "vars", ...otherParams }) {
      return {
        name: "contentWidth",
        type: "gridbuttons",
        label: __22("\u30B3\u30F3\u30C6\u30F3\u30C4\u5E45", "catpow"),
        values: {
          hasContentWidthFit: __22("\u9069", "catpow"),
          hasContentWidthXSmall: __22("\u6975\u5C0F", "catpow"),
          hasContentWidthSmall: __22("\u5C0F", "catpow"),
          hasContentWidthMedium: __22("\u4E2D", "catpow"),
          hasContentWidthLarge: __22("\u5927", "catpow"),
          hasContentWidthXLarge: __22("\u6975\u5927", "catpow"),
          hasContentWidthFull: __22("\u5168", "catpow"),
          hasContentWidthCustom: ":admin-generic:"
        },
        sub: {
          hasContentWidthCustom: [
            {
              name: "contentWidth",
              label: __22("\u5E45", "catpow"),
              input: "responsiveSize",
              vars,
              key: "--cp-size-c-custom"
            }
          ]
        },
        ...otherParams
      };
    }
  };
  wp.domReady(() => {
    wp.hooks.applyFilters("catpow.blocks.selectiveClassesPresets", CP.finderProxy(selectiveClassesPresets));
  });

  // ../blocks/_init/init/CP/functions/classes.jsx
  var switchSelectiveClass = ({ set, attr }, values, value2, key) => {
    if (key === void 0) {
      key = "classes";
    }
    let classArray = attr[key].split(" ");
    if (!Array.isArray(values) && _.isObject(values)) {
      values = Object.keys(values);
    }
    classArray = _.difference(classArray, values);
    if (Array.isArray(value2)) {
      classArray = classArray.concat(value2);
    } else {
      classArray.push(value2);
    }
    let data = {};
    data[key] = classArray.join(" ");
    set(data);
  };
  var getSelectiveClass = ({ attr }, values, key) => {
    if (key === void 0) {
      key = "classes";
    }
    if (attr[key] === void 0) {
      attr[key] = "";
    }
    let classArray = attr[key].split(" ");
    if (!Array.isArray(values) && _.isObject(values)) {
      values = Object.keys(values);
    }
    return _.intersection(classArray, values).shift();
  };
  var getSelectiveClassLabel = ({ attr }, values, key) => {
    if (key === void 0) {
      key = "classes";
    }
    if (attr[key] === void 0) {
      attr[key] = "";
    }
    const flags = CP.classNamesToFlags(attr[key]);
    if (Array.isArray(values)) {
      for (const value2 of values) {
        if (flags[value2]) {
          return value2;
        }
      }
      return null;
    }
    for (const key2 in values) {
      if (flags[key2]) {
        return values[key2];
      }
    }
    return null;
  };
  var getClassFlagsByValue = (prm, primaryClassKey = "classes") => {
    const cacheKeys = [CP.getClassFlagsByValue, prm, primaryClassKey];
    if (CP.cache.has(cacheKeys)) {
      return CP.cache.get(cacheKeys);
    }
    const flags = {};
    CP.cache.set(cacheKeys, flags);
    if (!prm || typeof prm !== "object" || !prm.values) {
      return flags;
    }
    const values = typeof prm.values === "string" ? [prm.values] : Array.isArray(prm.values) ? prm.values : Object.keys(prm.values);
    for (const value2 of values) {
      flags[value2] = { [prm.classKey || primaryClassKey]: { [value2]: true } };
      if (prm.sub) {
        if (Array.isArray(prm.sub)) {
          CP.addAllClassFlags(flags[value2], prm.sub, primaryClassKey);
        } else if (prm.sub[value2]) {
          CP.addAllClassFlags(flags[value2], prm.sub[value2], primaryClassKey);
        }
      }
      if (prm.bind) {
        if (Array.isArray(prm.bind)) {
          CP.addBindClassFlags(flags[value2], prm.bind, primaryClassKey);
        } else if (prm.bind[value2]) {
          CP.addBindClassFlags(flags[value2], prm.bind[value2], primaryClassKey);
        }
      }
    }
    return flags;
  };
  var getAllClassFlags = (prm, primaryClassKey = "classes") => {
    const cacheKeys = [CP.getAllClassFlags, prm, primaryClassKey];
    if (CP.cache.has(cacheKeys)) {
      return CP.cache.get(cacheKeys);
    }
    const flags = {};
    CP.cache.set(cacheKeys, flags);
    if (!prm || typeof prm !== "object" || !prm.values) {
      return flags;
    }
    CP.addAllClassFlags(flags, [prm], primaryClassKey);
    return flags;
  };
  var getBindClassFlagsByValue = (prm, primaryClassKey = "classes") => {
    const cacheKeys = [CP.getBindClassFlagsByValue, prm, primaryClassKey];
    if (CP.cache.has(cacheKeys)) {
      return CP.cache.get(cacheKeys);
    }
    const flags = {};
    CP.cache.set(cacheKeys, flags);
    if (!prm || typeof prm !== "object" || !prm.values) {
      return flags;
    }
    const values = typeof prm.values === "string" ? [prm.values] : Array.isArray(prm.values) ? prm.values : Object.keys(prm.values);
    for (let value2 of values) {
      flags[value2] = { [prm.classKey || primaryClassKey]: { [value2]: true } };
      if (prm.bind) {
        if (typeof prm.values === "string") {
          CP.addBindClassFlags(flags[value2], prm.bind, primaryClassKey);
        } else {
          if (prm.bind[value2]) {
            CP.addBindClassFlags(flags[value2], prm.bind[value2], primaryClassKey);
          }
        }
      }
    }
    return flags;
  };
  var addAllClassFlags = (flags, prms, primaryClassKey = "classes") => {
    if (!flags[primaryClassKey]) {
      flags[primaryClassKey] = {};
    }
    for (const prm of prms) {
      if (prm.key || prm.json || prm.css || prm.vars) {
        continue;
      }
      if (prm.values) {
        const values = typeof prm.values === "string" ? [prm.values] : Array.isArray(prm.values) ? prm.values : Object.keys(prm.values);
        for (const value2 of values) {
          const classKey = prm.classKey || primaryClassKey;
          if (!flags[classKey]) {
            flags[classKey] = {};
          }
          flags[classKey][value2] = true;
        }
      }
      if (prm.sub) {
        if (Array.isArray(prm.sub)) {
          CP.addAllClassFlags(flags, prm.sub, primaryClassKey);
        } else {
          for (const subPrm of Object.values(prm.sub)) {
            CP.addAllClassFlags(flags, subPrm, primaryClassKey);
          }
        }
      }
      if (prm.bind) {
        if (typeof prm.values === "string") {
          CP.addBindClassFlags(flags, prm.bind, primaryClassKey);
        } else {
          for (const bindClasses of Object.values(prm.bind)) {
            CP.addBindClassFlags(flags, bindClasses, primaryClassKey);
          }
        }
      }
    }
  };
  var addBindClassFlags = (flags, bindClasses, primaryClassKey = "classes") => {
    if (!flags[primaryClassKey]) {
      flags[primaryClassKey] = {};
    }
    if (Array.isArray(bindClasses)) {
      for (const bindClass of bindClasses) {
        flags[primaryClassKey][bindClass] = true;
      }
    } else {
      for (const [classKey, classes] of Object.entries(bindClasses)) {
        if (classKey === "_") {
          for (const bindClass of classes) {
            flags[primaryClassKey][bindClass] = true;
          }
        } else {
          if (!flags[classKey]) {
            flags[classKey] = {};
          }
          for (const bindClass of classes) {
            flags[classKey][bindClass] = true;
          }
        }
      }
    }
  };
  var getUpdatesFromStatesAndClasssFlags = ({ allStates, allClassFlags, classFlags, bindClassFlags }) => {
    const updates = {};
    for (const [classKey, allClassFlag] of Object.entries(allClassFlags)) {
      console.assert(!!allStates[classKey], `allStates should have ${classKey} states`);
      const states = allStates[classKey];
      for (const value2 of Object.keys(states)) {
        if (allClassFlag[value2] && !classFlags?.[classKey]?.[value2]) {
          states[value2] = false;
        }
      }
      if (bindClassFlags?.[classKey]) {
        Object.assign(states, bindClassFlags[classKey]);
      }
      updates[classKey] = CP.flagsToClassNames(states);
    }
    return updates;
  };
  var toggleClass = ({ attr, set }, value2, key) => {
    if (key === void 0) {
      key = "classes";
    }
    if (attr[key] === void 0) {
      attr[key] = "";
    }
    let classArray = attr[key].split(" ");
    let i = classArray.indexOf(value2);
    if (i === -1) {
      classArray.push(value2);
    } else {
      classArray.splice(i, 1);
    }
    let data = {};
    data[key] = classArray.join(" ");
    set(data);
  };
  var hasClass = ({ attr }, value2, key) => {
    if (key === void 0) {
      key = "classes";
    }
    if (attr[key] === void 0) {
      attr[key] = "";
    }
    return attr[key].split(" ").indexOf(value2) !== -1;
  };
  var parseSelections = (sels) => {
    let options3, values;
    if (Array.isArray(sels)) {
      values = sels;
      options3 = sels.map((cls) => {
        return { label: cls, value: cls };
      });
    } else {
      values = Object.keys(sels);
      options3 = values.map((cls) => {
        return { label: sels[cls], value: cls };
      });
    }
    return { options: options3, values };
  };
  var resolveSelectiveClassesPresets = (prms) => {
    if (prms == null) return [];
    prms.forEach((prm, index) => {
      if (!prm) return null;
      if (typeof prm === "string" && CP.selectiveClassesPresets.hasOwnProperty(prm)) {
        prms[index] = prm = { preset: prm };
      }
      if (prm.preset) {
        if (CP.selectiveClassesPresets.hasOwnProperty(prm.preset)) {
          const preset = CP.selectiveClassesPresets[prm.preset];
          if (typeof preset === "function") {
            prms[index] = prm = preset(prm);
          } else {
            prms[index] = prm = { ...preset, ...prm };
          }
        }
      }
      if (prm.sub) {
        if (Array.isArray(prm.sub)) {
          resolveSelectiveClassesPresets(prm.sub);
        } else if (typeof prm.values === "object") {
          Object.values(prm.sub).forEach(resolveSelectiveClassesPresets);
        } else {
          resolveSelectiveClassesPresets([prm.sub]);
        }
      }
    });
    return prms;
  };

  // ../blocks/_init/init/CP/functions/items.js
  var selectPrevItem = (tag) => {
    window.getSelection().anchorNode.parentNode.closest(tag).previousElementSibling.querySelector("[contentEditable]").focus();
  };
  var selectNextItem = (tag) => {
    window.getSelection().anchorNode.parentNode.closest(tag).nextElementSibling.querySelector("[contentEditable]").focus();
  };
  var getTheItemIndex = (props) => {
    const { items, index, attributes, itemKeys = [] } = props;
    if (items) return index;
    const [itemsKey, itemIndex, subItemsKey, subItemIndex] = itemKeys;
    if (subItemsKey) return subItemIndex;
    return itemIndex;
  };
  var getTheItem = (props) => {
    var { attributes, itemKeys = [] } = props;
    const [itemsKey, itemIndex, subItemsKey, subItemIndex] = itemKeys;
    if (subItemsKey) return attributes?.[itemsKey]?.[itemIndex]?.[subItemsKey][subItemIndex];
    return attributes?.[itemsKey]?.[itemIndex];
  };
  var getTheItems = (props) => {
    var { attributes, itemKeys = [] } = props;
    const [itemsKey, itemIndex, subItemsKey] = itemKeys;
    if (subItemsKey) return attributes?.[itemsKey]?.[itemIndex]?.[subItemsKey];
    return attributes?.[itemsKey];
  };
  var saveItem = ({ items, itemsKey, set, attributes, setAttributes, itemKeys }) => {
    if (items) return set({ [itemsKey || "items"]: JSON.parse(JSON.stringify(items)) });
    setAttributes({ [itemKeys[0]]: JSON.parse(JSON.stringify(attributes[itemKeys[0]])) });
  };
  var updateItem = (props, values) => {
    const { attributes, setAttributes, itemKeys } = props;
    if (itemKeys) {
      Object.assign(getTheItem(props), values);
      saveItem(props);
    } else {
      setAttributes(values);
    }
  };
  var deleteItem = (props) => {
    getTheItems(props).splice(getTheItemIndex(props), 1);
    saveItem(props);
  };
  var cloneItem = (props) => {
    const { tag } = props;
    getTheItems(props).splice(getTheItemIndex(props), 0, JSON.parse(JSON.stringify(getTheItem(props))));
    saveItem(props);
    selectNextItem(tag);
  };
  var upItem = (props) => {
    const items = getTheItems(props);
    const index = getTheItemIndex(props);
    if (index <= 0) return false;
    getTheItems(props).splice(index - 1, 2, items[index], items[index - 1]);
    saveItem(props);
  };
  var downItem = (props) => {
    const items = getTheItems(props);
    const index = getTheItemIndex(props);
    if (index > items.length - 2) return false;
    items.splice(index, 2, items[index + 1], items[index]);
    saveItem(props);
  };

  // ../blocks/_init/init/CP/functions/json.js
  var getJsonValue = ({ attr }, json, key) => {
    if (!attr[json]) {
      return null;
    }
    return JSON.parse(attr[json])[key];
  };
  var hasJsonValue = (prop, json, key, value2) => {
    let values = getJsonValue(prop, json, key);
    if (!values) {
      return false;
    }
    return values.indexOf(value2) !== -1;
  };
  var setJsonValue = ({ attr, set }, json, key, value2) => {
    let data = {};
    let jsonData = JSON.parse(attr[json]);
    jsonData[key] = value2;
    data[json] = JSON.stringify(jsonData);
    set(data);
  };
  var setJsonValues = ({ attr, set }, json, keys, value2) => {
    let data = {};
    let jsonData = JSON.parse(attr[json]);
    if (keys) {
      for (const key in keys) {
        jsonData[keys[key]] = value2[key];
      }
    } else {
      Object.assign(jsonData, value2);
    }
    data[json] = JSON.stringify(jsonData);
    set(data);
  };
  var switchJsonValue = (prop, json, key, value2) => {
    let values = CP.getJsonValue(prop, json, key);
    if (!values) {
      values = [];
    }
    let i = values.indexOf(value2);
    if (i === -1) {
      values.push(value2);
    } else {
      values.splice(i, 1);
    }
    setJsonValue(prop, json, key, values);
  };

  // ../blocks/_init/init/CP/functions/style.js
  var parseStyleString = (css) => {
    if (css instanceof Object) {
      return css;
    }
    if (!css) {
      return {};
    }
    var obj = {};
    css.replace(/&amp;/g, "&").split(";").forEach((pair) => {
      const match = pair.match(/^((\-\-)?([^:]+?)):(.+)$/);
      if (!match) {
        return;
      }
      obj[match[2] ? match[1] : kebabToCamel(match[3])] = match[4];
    });
    return obj;
  };
  var createStyleString = (data) => {
    if (!data) {
      return "";
    }
    return Object.keys(data).map((key) => {
      return camelToKebab(key) + ":" + data[key] + ";";
    }).join("");
  };
  var parseStyleCode = (code) => {
    let rtn = {};
    for (const match of code.matchAll(/(\S.+?){([^}]+)}/g)) {
      rtn[match[1]] = parseStyleString(match[2]);
    }
    return rtn;
  };
  var createStyleCode = (data) => {
    if (!data) {
      return "";
    }
    return Object.keys(data).map((sel) => {
      return sel + "{" + createStyleString(data[sel]) + "}";
    }).join("");
  };
  var parseStyleCodeWithMediaQuery = (code) => {
    if (!code) {
      return {};
    }
    var rtn = {};
    const reg = /@media\s*\((.+?)\)\s*{([^}]+})\s*}/;
    const defaultCode = code.replace(new RegExp(reg, "g"), (str) => {
      const matches = str.match(reg);
      rtn[matches[1]] = parseStyleCode(matches[2]);
      return "";
    });
    rtn["default"] = parseStyleCode(defaultCode);
    return rtn;
  };
  var createStyleCodeWithMediaQuery = (data) => {
    var rtn = "";
    return Object.keys(data).map((media) => {
      if (media === "default") {
        return { p: -1e4, media };
      }
      const matches = media.match(/(min|max)\-width:(\d+)px/);
      return { p: parseInt(matches[2]) * { min: 1, max: -1 }[matches[1]], media };
    }).sort((a, b) => a.p - b.p).map((d) => d.media).map((media) => {
      if (media === "default") {
        return createStyleCode(data[media]);
      }
      return "@media(" + media + "){" + createStyleCode(data[media]) + "}";
    }).join("");
  };
  var createGridStyleCode = (sel, bnd) => {
    return sel + "{" + createStyleString(CP.createGridStyleCodeData(bnd)) + "}";
  };
  var createGridStyleCodeData = (bnd) => {
    var rtn = {
      display: "grid",
      " display": "-ms-grid",
      "-ms-grid-columns": "1fr ".repeat(bnd[0]),
      "grid-template-columns": "repeat(" + bnd[0] + ",1fr)",
      "-ms-grid-rows": "1fr ".repeat(bnd[1]),
      "grid-template-rows": "repeat(" + bnd[1] + ",1fr)"
    };
    return rtn;
  };
  var createGridItemStyleCode = (sel, bnd) => {
    return sel + "{" + createStyleString(CP.createGridItemStyleCodeData(bnd)) + "}";
  };
  var createGridItemStyleCodeData = (bnd) => {
    var rtn = {
      "-ms-grid-column": bnd[0],
      "-ms-grid-row": bnd[1],
      "grid-column": bnd[0],
      "grid-row": bnd[1]
    };
    if (bnd[2] && bnd[2] > 1) {
      rtn["grid-column"] += " / span " + bnd[2];
      rtn["-ms-grid-column-span"] = bnd[2];
    }
    if (bnd[3] && bnd[3] > 1) {
      rtn["grid-row"] += " / span " + bnd[3];
      rtn["-ms-grid-row-span"] = bnd[3];
    }
    return rtn;
  };
  var getUrlInStyleCode = (code) => {
    if (!code || code.indexOf("url(") === -1) {
      return false;
    }
    const m = code.match(/url\((.+?)\)/);
    return m ? m[1] : "";
  };
  var parseGradientStyleValue = (gradient) => {
    const match = gradient.match(/^(linear|radial)\-gradient\((\d+deg),(.+)\)$/);
    return {
      type: match[1],
      angle: match[2],
      colors: match[3].match(/rgba?\([\d,]+?\) \d+%/g).map((color) => {
        const match2 = color.match(/((rgba?)\((\d+),(\d+),(\d+)(,(\d+))?\)) (\d+%)/);
        return {
          color: match2[1],
          type: match2[2],
          r: match2[3],
          g: match2[4],
          b: match2[5],
          a: match2[7] === void 0 ? 1 : match2[7],
          position: match2[8]
        };
      })
    };
  };
  var translateCssVal = (type, val) => {
    switch (type) {
      case "background-size":
        switch (val) {
          case "c":
            return "cover";
          case "i":
            return "contain";
          case "f":
            return "100% 100%";
          default:
            return val;
        }
      case "background-repeat":
        switch (val) {
          case "n":
            return "no-repeat";
          case "x":
          case "y":
            return "repeat-" + val;
          default:
            return val;
        }
    }
  };
  var useManageStyleData = (props, csss) => {
    const { attributes, className, setAttributes } = props;
    const { anchor, prevAnchor, styleDatas } = attributes;
    const { useEffect: useEffect7 } = wp.element;
    useEffect7(() => {
      if (!anchor) {
        setAttributes({ anchor: "s" + (/* @__PURE__ */ new Date()).getTime().toString(16) });
      }
      if (void 0 === styleDatas) {
        const styleDatas2 = {};
        csss.forEach((key) => {
          styleDatas2[key] = CP.parseStyleCodeWithMediaQuery(attributes[key]);
        });
        setAttributes({ styleDatas: styleDatas2 });
      }
    }, []);
    useEffect7(() => {
      if (anchor && anchor.length > 2) {
        if (document.querySelectorAll("#" + anchor).length > 1) {
          setAttributes({ anchor: "s" + (/* @__PURE__ */ new Date()).getTime().toString(16) });
        }
        const atts = {};
        atts.prevAnchor = anchor;
        atts.styleDatas = {};
        csss.forEach((key) => {
          if (!attributes[key]) {
            return;
          }
          atts[key] = attributes[key].replace("#" + prevAnchor, "#" + anchor);
          atts.styleDatas[key] = CP.parseStyleCodeWithMediaQuery(atts[key]);
        });
        setAttributes(atts);
      }
    }, [anchor]);
  };
  var convertCssVarsForPreview = (vars) => {
    const convertedVars = {};
    for (const key in vars) {
      if (typeof vars[key] === "string") {
        convertedVars[key] = vars[key].replace(/url\('(\[.+)'\)/, `url('${wpinfo.plugins_url}/catpow/callee/dummy_image.php?text=$1')`);
      }
    }
    return convertedVars;
  };

  // ../blocks/_init/init/CP/functions/flags.js
  var testFlags = (cond, flags) => cond & flags === cond;
  var filterArrayWithFlags = (array, flags) => array.filter((c, i) => flags & 1 << i);

  // ../blocks/_init/init/CP/functions/transform.js
  var isRowsConvertibleToItems = (rows, itemsConf) => {
    for (const cell of rows[0].cells) {
      if (itemsConf.query.hasOwnProperty(cell.text)) {
        return true;
      }
    }
    return false;
  };
  var convertRowsToItems = (rows, itemsConf) => {
    const keyIndex = [];
    rows[0].cells.forEach((cell, index) => {
      if (itemsConf.query.hasOwnProperty(cell.text)) {
        keyIndex.push([cell.text, index]);
      }
    });
    return rows.slice(1).map((row) => {
      const item = {};
      for (const [key, index] of keyIndex) {
        item[key] = row.cells[index].text;
      }
      return item;
    });
  };

  // ../blocks/_init/init/CP/functions/csv.js
  var parseCSV = (csv) => {
    let tmp = [];
    csv = csv.replace(/("[^"]*")+/g, (match) => {
      tmp.push(match.slice(1, -1).replace(/""/g, '"'));
      return "[TMP]";
    });
    return csv.split("\r\n").map((row) => {
      return row.split(",").map((val) => val === "[TMP]" ? tmp.shift() : val);
    });
  };

  // ../blocks/_init/init/CP/functions/color.js
  var getColorNumber = (classes) => classes?.match(/\bhas\-color((\-|__)?\d+)\b/)?.[1];
  var extractColorToneValue = (classes) => generateColorToneValue(extractColorToneValues(classes));
  var extractColorToneValues = (classes) => {
    if (!Array.isArray(classes)) {
      classes = classes.split(" ");
    }
    const rtn = {};
    classes.find((c) => {
      const matches = c.match(colorToneClassPattern);
      if (matches) {
        if (matches[1]) {
          rtn.h = matches[2];
        }
        if (matches[5]) {
          rtn[matches[7]] = matches[8];
        }
        return rtn.hasOwnProperty("h") && rtn.hasOwnProperty("s") && rtn.hasOwnProperty("l");
      }
      return false;
    });
    return rtn;
  };
  var parseColorToneValue = (value2) => {
    if (value2) {
      const matches = value2.match(colorToneValuePattern);
      if (matches) {
        return { h: matches[1], s: matches[5], l: matches[7] };
      }
    }
    return { h: "0" };
  };
  var colorToneValueToClasses = (value2) => generateColorToneClasses(parseColorToneValue(value2));
  var generateColorToneValue = (values) => (values.h || "0") + (values.s ? "s" + values.s : "") + (values.l ? "l" + values.l : "");
  var generateColorToneClasses = (values) => {
    const classes = [];
    if (values.h) {
      classes.push("has-color" + values.h);
    }
    if (values.s) {
      classes.push("has-tone-s" + values.s);
    }
    if (values.l) {
      classes.push("has-tone-l" + values.l);
    }
    return classes;
  };
  var colorToneValuePattern = /^((|_|\-\-)(\-?\d+))?(s(\-?\d+))?(l(\-?\d+))?$/;
  var colorToneClassPattern = /^(has\-color((|_|\-\-)(\-?\d+)))|(has\-tone\-((s|l)(\-?\d+)))$/;
  var parseColorClass = (colorClass) => {
    if (colorClass) {
      const matches = colorClass.match(colorClassPattern);
      if (matches) {
        return {
          fixed: matches[2] === "--",
          absolute: matches[2] === "",
          relative: matches[2] === "_",
          value: matches[3]
        };
      }
    }
    return { fixed: false, absolute: false, relative: false, value: 0 };
  };
  var generateColorClass = (data) => "has-color" + (data.fixed ? "--" : data.relative ? "_" : "") + data.value;
  var colorClassPattern = /^has\-color((|_|\-\-)(\-?\d+))$/;
  var colorStatePattern = /^hasColor(_?(\-*\d+))$/;
  var parseToneClass = (toneClass) => {
    if (toneClass) {
      const matches = toneClass.match(toneClassPattern);
      if (matches) {
        return {
          s: matches[2] === "s",
          l: matches[2] === "l",
          value: matches[3]
        };
      }
    }
    return { s: false, l: false, value: 0 };
  };
  var generateToneClass = (data) => "has-tone-" + (data.s ? "s" : "l") + data.value;
  var toneClassPattern = /^has\-tone\-((s|l)(\-?\d+))$/;
  var toneStatePattern = /^hasTone((S|L)(\-*\d+))$/;
  var colorClassProxy = (state) => {
    if (!state) {
      state = {};
    }
    if (typeof state === "string" || Array.isArray(state)) {
      state = CP.classNamesToFlags(state);
    }
    return new Proxy(state, colorClassProxyHandler);
  };
  var colorClassProxyHandler = {
    get(state, prop) {
      switch (prop) {
        case "classes": {
          return CP.flagsToClassNames(state);
        }
        case "value": {
          return extractColorToneValue(Object.keys(state).filter((c) => state[c]));
        }
        case "h": {
          return Object.keys(state).find((c) => colorStatePattern.test(c));
        }
        case "s":
        case "l": {
          const r2 = prop.toUpperCase();
          return Object.keys(state).find((c) => {
            const match = c.match(toneStatePattern);
            return match && match[2] === r2;
          });
        }
      }
      return Reflect.get(...arguments);
    },
    set(state, prop, val) {
      switch (prop) {
        case "state": {
          return state;
        }
        case "h":
        case "s":
        case "l": {
          if (prop === "h") {
            CP.filterFlags(state, (c) => !colorStatePattern.test(c));
          } else {
            const r2 = prop.toUpperCase();
            CP.filterFlags(state, (c) => {
              const match = c.match(toneStatePattern);
              return !(match && match[2] === r2);
            });
          }
          if (val) {
            state[val] = true;
          }
          return;
        }
      }
      return Reflect.set(...arguments);
    }
  };

  // ../blocks/_init/init/CP/functions/media.js
  var selectImage = (set, { keys, size, devices: devices2 = ["sp", "tb"], type = "image" }) => {
    if (CP.uploder === void 0) {
      CP.uploader = wp.media({
        title: "Select Image",
        button: { text: "Select" },
        multiple: false,
        library: { type }
      });
    }
    CP.uploader.off("select").on("select", () => {
      let image = CP.uploader.state().get("selection").first().toJSON();
      let data = {};
      if (keys.mime) {
        data[keys.mime] = image.mime;
      }
      if (keys.alt) {
        data[keys.alt] = image.alt;
      }
      if (size && image.sizes && image.sizes[size]) {
        data[keys.src] = image.sizes[size].url;
      } else if (keys.src) {
        data[keys.src] = image.url;
      } else if (keys.url) {
        data[keys.url] = `url(${image.url})`;
      }
      if (keys.sources) {
        if (image.sizes) {
          data[keys.sources] = devices2.map((device) => {
            const sizeData = CP.devices[device];
            return { srcset: image.sizes[sizeData.media_size].url, device };
          });
        } else {
          data[keys.sources] = devices2.map((device) => {
            return { srcset: image.url, device };
          });
        }
      }
      if (keys.srcset && image.sizes) {
        data[keys.srcset] = "";
        devices2.forEach((device) => {
          const sizeData = CP.devices[device];
          data[keys.srcset] += image.sizes[sizeData.media_size].url + sizeData.rep;
        });
      }
      if (keys.data) {
        data[keys.data] = image;
      }
      set(data);
    }).off("open").on("open", () => {
      const library = CP.uploader.state().get("library");
      if (library.props.get("type") !== type) {
        library.props.set({ type });
        library.reset();
      }
    }).open();
  };
  var imageSrcOrDummy = (src) => {
    if (!src) {
      return wpinfo.theme_url + "/images/dummy.jpg";
    }
    if (src[0] == "[") {
      return wpinfo.plugins_url + "/catpow/callee/dummy_image.php?text=" + src;
    }
    return src;
  };
  var getImageSizesForDevices = (devices2) => {
    return Object.keys(CP.devices).filter((device) => devices2.includes(device)).map((device) => CP.devices[device].sizes).join(",");
  };
  var getPictureSoucesAttributes = (selector) => {
    return {
      source: "query",
      selector: (selector || "picture") + " source",
      query: {
        srcset: { source: "attribute", attribute: "srcset" },
        device: { source: "attribute", attribute: "data-device" }
      }
    };
  };
  var getPictureSoucesAttributesForDevices = (devices2, selector, image) => {
    let attr = CP.getPictureSoucesAttributes(selector);
    attr.default = CP.getPictureSoucesAttributesDefaultValueForDevices(devices2, image);
    return attr;
  };
  var getPictureSoucesAttributesDefaultValueForDevices = (devices2, image) => {
    return devices2.map((device) => ({ srcset: wpinfo.theme_url + "/images/" + (image || "dummy.jpg"), device }));
  };
  var getMediaQueryKeyForDevice = (device) => {
    if (!CP.devices[device].media_query) {
      return "default";
    }
    return CP.devices[device].media_query.slice(1, -1);
  };

  // ../blocks/_init/init/CP/functions/datalist.js
  var getDataListId = (name, values) => {
    const id = "datalist-" + name;
    if (!document.getElementById(id)) {
      if (!values) {
        if (!CP.dataListPresets.hasOwnProperty(name)) {
          return null;
        }
        values = CP.dataListPresets[name];
      }
      const datalist = document.createElement("datalist");
      datalist.id = id;
      values.forEach((value2) => {
        const option = document.createElement("option");
        option.value = value2;
        datalist.appendChild(option);
      });
      document.body.appendChild(datalist);
    }
    return id;
  };

  // ../blocks/_init/init/CP/functions/richtext.js
  var getSelecedFormatElement = () => {
    const sel = window.getSelection();
    if (!sel.rangeCount) return null;
    const con = sel.getRangeAt(0).startContainer;
    return con.nextElementSibling || con.parentElement;
  };

  // ../blocks/_init/init/CP/functions/event.js
  var extractEventDispatcherAttributes = (blockTypeName, attributes, itemKeys) => {
    if (!blockTypeName) {
      console.error(`extractEventDispatcherAttributes : blockTypeName required`);
      return {};
    }
    const blockType = wp.data.select("core/blocks").getBlockType(blockTypeName);
    if (!blockType?.attributes) {
      console.error(`extractEventDispatcherAttributes : attempt to get not existing blockType ${blockTypeName}`);
      return {};
    }
    const [itemsKey, , subItemsKey] = itemKeys;
    const item = CP.getTheItem({ attributes, itemKeys });
    const atts = subItemsKey ? blockType.attributes[itemsKey]?.query?.[subItemsKey] : blockType.attributes[itemsKey];
    const eventDispatcherAttributes = {};
    if (atts?.eventDispatcherAttributes) {
      atts.eventDispatcherAttributes.map((attr_name) => {
        eventDispatcherAttributes[atts.query[attr_name].attribute] = item[attr_name];
      });
    }
    return eventDispatcherAttributes;
  };

  // ../blocks/_init/init/CP/functions/block.js
  var createBlocks = (blocks) => {
    return blocks.map((block) => {
      if (block[2]) {
        block[2] = CP.createBlocks(block[2]);
      }
      return wp.blocks.createBlock(...block);
    });
  };
  var getClosestBlockAttributesComputed = (callback, block, itemKeys) => {
    if (!block) return null;
    const [itemsKey, index, subItemsKey, subIndex] = itemKeys || [];
    if (itemsKey && block?.attributes?.[itemsKey]?.[index]) {
      if (subItemsKey && block.attributes[itemsKey][index]?.[subItemsKey]?.[subIndex]) {
        const result3 = callback(block.attributes[itemsKey][index][subItemsKey][subIndex]);
        if (result3 != null) return result3;
      }
      const result2 = callback(block.attributes[itemsKey][index]);
      if (result2 != null) return result2;
    }
    const result = callback(block.attributes);
    if (result != null) return result;
    const { getBlockParents, getBlockAttributes } = wp.data.select("core/block-editor");
    for (const parentBlockClientId of getBlockParents(block.clientId, true)) {
      const parentBlockAttributes = getBlockAttributes(parentBlockClientId);
      if (parentBlockAttributes) {
        const result2 = callback(parentBlockAttributes);
        if (result2 != null) return result2;
      }
    }
    return null;
  };
  var walkBlocksRecursive = (blocks, callback) => {
    blocks.forEach((block) => {
      if (callback(block) !== false && block.innerBlocks) block.innerBlocks.forEach(callback);
    });
  };
  var updateBlockAttributesColor = (block, colorNumber) => {
    const { attributes, clientId } = block;
    const modifiedAttributes = Object.keys(attributes).filter((key) => key.match(/^(\w+V|v)ars$/)).reduce((p, c) => {
      const value2 = attributes[c];
      if (typeof value2 !== "object") {
        return p;
      }
      const newValues = Object.keys(value2).reduce((newValues2, key) => {
        const matches = value2[key].match(/url\("(.+)?"\)/);
        if (matches) {
          const url = new URL(matches[1]);
          if (url.searchParams.has("c") && url.searchParams.get("c") !== colorNumber) {
            url.searchParams.set("c", colorNumber);
            newValues2[key] = value2[key].replace(matches[0], `url("${url.toString()}")`);
          }
        }
        return newValues2;
      }, {});
      if (Object.keys(newValues).length) {
        p[c] = { ...value2, ...newValues };
      }
      return p;
    }, {});
    if (Object.keys(modifiedAttributes).length) {
      wp.data.dispatch("core/block-editor").updateBlockAttributes(clientId, modifiedAttributes);
    }
  };

  // ../blocks/_init/init/CP/functions/proxy.js
  var finderProxy = (obj) => new Proxy(obj, finderProxyHandler);
  var finderProxyHandler = {
    get: (obj, prop) => {
      if (prop === "isFinderProxy") {
        return true;
      }
      if (prop === "finderProxyTarget") {
        return obj;
      }
      var rtn;
      if (Array.isArray(obj) && !/^\d+$/.test(prop)) {
        rtn = obj.find((item) => typeof item === "object" && item.hasOwnProperty("name") && item.name === prop);
        if (!rtn && prop in obj) {
          return obj[prop];
        }
      } else {
        rtn = obj[prop];
      }
      if (typeof rtn === "object") {
        return new Proxy(rtn, finderProxyHandler);
      }
      return rtn;
    },
    set: (obj, prop, val) => {
      if (typeof val === "object" && val.isFinderProxy) {
        val = val.finderProxyTarget;
      }
      if (Array.isArray(obj) && !/^\d+$/.test(prop) && !(prop in obj)) {
        if (typeof val !== "object") {
          return false;
        }
        val.name = prop;
        const index = obj.findIndex((item) => typeof item === "object" && item.hasOwnProperty("name") && item.name === prop);
        if (index < 0) {
          obj.push(val);
        } else {
          obj[index] = val;
        }
      } else {
        obj[prop] = val;
      }
      return true;
    },
    deleteProperty: (obj, prop) => {
      if (Array.isArray(obj) && !/^\d+$/.test(prop)) {
        prop = obj.findIndex((item) => item === prop || typeof item === "object" && item.hasOwnProperty("name") && item.name === prop);
        if (prop < 0) {
          return;
        }
      }
      delete obj[prop];
    }
  };

  // ../blocks/_init/init/CP/hooks/useColorNumber.js
  var { useState: useState6, useMemo: useMemo9, useEffect: useEffect4 } = wp.element;
  var getColorNumber2 = (classNames) => classNames?.match(/\bis\-color((\-|__)?\d+)\b/)?.[1];
  var getClosestContainer = (el, containers) => {
    if (!el) {
      return null;
    }
    if (containers.has(el)) {
      return el;
    }
    return getClosestContainer(el.parentNode);
  };
  var observer = new MutationObserver((entries) => {
    for (const entry of entries) {
      const bodyEl = entry.target.ownerDocument.body;
      const targets = targetsByBody.get(bodyEl);
      const containers = containersByBody.get(bodyEl);
      if (entry.type === "attributes") {
        const colorNumber = getColorNumber2(entry.target.className);
        if (colorNumber) {
          const oldColorNumber = getColorNumber2(entry.oldValue);
          if (colorNumber !== oldColorNumber) {
            containers.set(entry.target, colorNumber);
            targets.forEach((el) => {
              if (entry.target.contains(el) && entry.target === getClosestContainer(el, containers)) {
                el.dispatchEvent(new CustomEvent("updateColorNumber", { detail: { colorNumber } }));
              }
            });
          }
        } else {
          containers.delete(entry.target);
        }
      } else if (entry.type === "childList") {
      }
    }
  });
  var targetsByBody = /* @__PURE__ */ new WeakMap();
  var containersByBody = /* @__PURE__ */ new WeakMap();
  var registerTarget = (target) => {
    const bodyEl = target.ownerDocument.body;
    targetsByBody.getOrInsert(bodyEl, /* @__PURE__ */ new Set()).add(target);
    containersByBody.getOrInsertComputed(bodyEl, () => {
      const containers = /* @__PURE__ */ new WeakMap();
      observer.observe(bodyEl, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      return new WeakMap(
        function* (bodyEl2) {
          for (const el of [...bodyEl2.querySelectoryAll("[class]")]) {
            const colorNumber = getColorNumber2(el.className);
            if (colorNumber) {
              yield [el, colorNumber];
            }
          }
        }(bodyEl)
      );
    });
  };
  var useColorNumber = (ref) => {
    const [colorNumber, setColorNumber] = useState6(false);
    useEffect4(() => {
      if (ref == null) {
        return;
      }
      registerTarget(ref);
      ref.addEventListener("updateColorNumber", ({ detail: { colorNumber: colorNumber2 } }) => {
        setColorNumber(colorNumber2);
      });
      const containsers = containersByBody.get(ref.ownerDocument.body);
      setColorNumber(containsers.get(getClosestContainer(ref)));
    }, [ref]);
    return colorNumber;
  };

  // ../blocks/_init/init/CP/hooks/useInheritColor.js
  var { useState: useState7, useMemo: useMemo10, useEffect: useEffect5 } = wp.element;
  var useInheritColor = (props, params) => {
    const { attributes, setAttributes } = props;
    const [ref, setRef] = useState7(false);
    const colorNumber = useColorNumber(ref);
    useEffect5(() => {
      if (!ref || colorNumber == null) return;
      const modifiedAttributes = Object.keys(attributes).filter((key) => key.match(/^(\w+V|v)ars$/)).reduce((p, c) => {
        const value2 = attributes[c];
        if (typeof value2 !== "object") {
          return p;
        }
        const newValues = Object.keys(value2).reduce((newValues2, key) => {
          const matches = value2[key].match(/\burl\("(.+)?"\)\b/);
          if (matches) {
            const url = new URL(matches[1]);
            if (url.searchParams.has("c") && url.searchParams.get("c") !== colorNumber) {
              url.searchParams.set(c, colorNumber);
              newValues2[key] = value2[key].replace(matches[0], `url("${url}")`);
            }
          }
          return newValues2;
        }, {});
        if (Object.keys(newValues).length) {
          p[c] = { ...value2, newValues };
        }
        return p;
      }, {});
      if (Object.keys(modifiedAttributes).length) {
        setAttributes(modifiedAttributes);
      }
    }, [ref, colorNumber]);
    return setRef;
  };

  // ../blocks/_init/init/filter.jsx
  var { __: __23 } = wp.i18n;
  var { InspectorControls } = wp.blockEditor;
  var { PanelBody } = wp.components;
  var blockStyleSelectiveClasses = {
    "core/heading": ["hasHeadingType"],
    "core/paragraph": ["hasTextType"],
    "core/list": [
      "hasTextType",
      {
        type: "gridbuttons",
        values: {
          isStyleAnnotation: __23("\u6CE8\u91C8", "catpow"),
          isStyleCircle: __23("\u4E38", "catpow"),
          isStyleCaret: __23("\u77E2\u5370", "catpow"),
          isStyleSquare: __23("\u56DB\u89D2", "catpow"),
          isStyleStar: __23("\u661F", "catpow"),
          isStyleCheck: __23("\u30C1\u30A7\u30C3\u30AF", "catpow"),
          isStyleAlert: __23("\u8B66\u544A", "catpow"),
          isStyleCaution: __23("\u6CE8\u610F", "catpow")
        }
      }
    ],
    "core/columns": [{ type: "gridbuttons", values: { regular: __23("\u6A19\u6E96", "catpow"), panel: __23("\u30D1\u30CD\u30EB", "catpow") } }],
    "core/image": [{ type: "gridbuttons", values: { isStylesnap: __23("\u30B9\u30CA\u30C3\u30D7", "catpow"), isStylecircle: __23("\u4E38", "catpow"), isStylecover: __23("\u30AB\u30D0\u30FC", "catpow") } }],
    "core/video": [
      {
        type: "gridbuttons",
        values: {
          isSizeThumbnail: __23("\u30B5\u30E0\u30CD\u30A4\u30EB", "catpow"),
          isSizeMedium: __23("\u4E2D", "catpow"),
          isSizeLarge: __23("\u5927", "catpow"),
          isSizeCover: __23("\u30AB\u30D0\u30FC", "catpow")
        }
      }
    ],
    "core/media-text": [{ type: "gridbuttons", values: { isStyleCard: __23("\u30AB\u30FC\u30C9", "catpow"), isStyleFrame: __23("\u30D5\u30EC\u30FC\u30E0", "catpow") } }],
    "core/code": [{ type: "gridbuttons", values: { js: "js", css: "css", scss: "scss", php: "php", html: "html" } }]
  };
  wp.hooks.addFilter("blocks.registerBlockType", "catpow/editor", function(settings, name) {
    if (name.slice(0, 5) === "core/") {
      settings.attributes.vars = { type: "object" };
      switch (name) {
        case "core/heading":
          settings.attributes.className.default = "is-style-headline";
          break;
        case "core/paragraph":
          settings.attributes.fontSize.default = "regular";
          break;
        case "core/list":
          settings.attributes.className.default = "is-style-check";
          break;
        case "core/columns":
          settings.attributes.className.default = "is-style-panel";
          break;
      }
    }
    if (settings.variations.length > 0) {
      const classKey = name.slice(0, 5) === "core/" ? "className" : "classes";
      settings.variations.forEach((variation) => {
        if (variation.keyClasses) {
          variation.isActive = (attributes) => {
            const classes = attributes[classKey] ? attributes[classKey].split(" ") : [];
            return variation.keyClasses.every((keyClass) => classes.includes(keyClass));
          };
        }
      });
    }
    return settings;
  });
  var coreBlocksToAddPanel = /* @__PURE__ */ new Set();
  var blockPanelSupports = {};
  wp.hooks.addFilter("blocks.registerBlockType", "catpow/editor", (settings, name, deprecatedSettings) => {
    if (deprecatedSettings) return settings;
    if (settings.supports) {
      const panelSupports = {
        style: !!blockStyleSelectiveClasses[name],
        level: settings.supports.level,
        headingLevel: settings.supports.headingLevel,
        itemSize: settings.supports.itemSize,
        bodySize: settings.supports.bodySize,
        color: !!settings.supports.color,
        spacing: !!settings.supports.spacing,
        typography: settings.supports.typography,
        background: !!settings.supports.background,
        backgroundImage: !!settings.supports.backgroundImage,
        animation: !!settings.supports.animation
      };
      if (Object.values(panelSupports).some((v) => v)) {
        if (name.slice(0, 5) === "core/") coreBlocksToAddPanel.add(name);
        blockPanelSupports[name] = panelSupports;
        settings = {
          ...settings,
          supports: {
            ...settings.supports,
            level: false,
            headingLevel: false,
            itemSize: false,
            bodySize: false,
            color: false,
            spacing: false,
            typography: false,
            background: false,
            backgroundImage: false,
            shadow: false
          }
        };
      }
    }
    return settings;
  });
  wp.hooks.addFilter("editor.BlockEdit", "catpow/editor", (BlockEdit) => (props) => {
    if (blockPanelSupports[props.name]) {
      const panelSupports = blockPanelSupports[props.name];
      const classKey = props.name.slice(0, 5) === "core/" ? "className" : "classes";
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(BlockEdit, { ...props }), /* @__PURE__ */ wp.element.createElement(InspectorControls, { group: "bindings" }, panelSupports.style && /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u30B9\u30BF\u30A4\u30EB", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: blockStyleSelectiveClasses[props.name] }), /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u30EC\u30D9\u30EB", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["level", panelSupports.headingLevel && "headingTag"] }), panelSupports.typography && /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u30C6\u30AD\u30B9\u30C8", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["hasFontWeight", "hasFontFamily", "hasTextShadow", "textAlign"] }), panelSupports.color && /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u8272", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["color", "colorScheme"] }), panelSupports.spacing && (panelSupports.background ? /* @__PURE__ */ wp.element.createElement(
        CP.SelectClassPanel,
        {
          title: __23("\u30B5\u30A4\u30BA\u30FB\u9593\u9694\u30FB\u4F59\u767D", "catpow"),
          icon: "pets",
          classKey,
          ...props,
          selectiveClasses: ["hasContentWidth", "hasSpacingType", panelSupports.itemSize && "itemSize"]
        }
      ) : /* @__PURE__ */ wp.element.createElement(
        CP.SelectClassPanel,
        {
          title: __23("\u30B5\u30A4\u30BA\u30FB\u9593\u9694", "catpow"),
          icon: "pets",
          classKey,
          ...props,
          selectiveClasses: ["hasContentWidth", "hasMarginType", panelSupports.itemSize && "itemSize"]
        }
      )), panelSupports.bodySize && /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u5185\u5BB9\u30B5\u30A4\u30BA\u30FB\u4F59\u767D", "catpow"), icon: "pets", classKey: "bodyClasses", ...props, selectiveClasses: ["hasContentWidth", "hasPadding"] }), panelSupports.background && /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(
        CP.SelectClassPanel,
        {
          title: __23("\u80CC\u666F", "catpow"),
          icon: "pets",
          classKey,
          ...props,
          selectiveClasses: ["backgroundColor", "backgroundPattern", panelSupports.backgroundImage && "backgroundImage"]
        }
      ), /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u5F71", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["boxShadow"] }), /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u30DC\u30FC\u30C0\u30FC", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["hasBorder", "borderColor", "hasBorderRadius", "hasBorderImage"] }), /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u5207\u308A\u629C\u304D", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["clipPath"] })), panelSupports.animation && /* @__PURE__ */ wp.element.createElement(CP.SelectClassPanel, { title: __23("\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3", "catpow"), icon: "pets", classKey, ...props, selectiveClasses: ["animation"] })));
    }
    return /* @__PURE__ */ wp.element.createElement(BlockEdit, { ...props });
  });
  wp.hooks.addFilter(
    "editor.BlockListBlock",
    "catpow/editor",
    wp.compose.createHigherOrderComponent((BlockListBlock) => (props) => {
      if (coreBlocksToAddPanel.has(props.name)) {
        return /* @__PURE__ */ wp.element.createElement(
          BlockListBlock,
          {
            ...props,
            wrapperProps: {
              ...props.wrapperProps,
              style: {
                ...props.wrapperProps?.style,
                ...props.attributes.vars
              }
            }
          }
        );
      }
      return /* @__PURE__ */ wp.element.createElement(BlockListBlock, { ...props });
    })
  );
  wp.hooks.addFilter("blocks.getSaveContent.extraProps", "catpow/editor", (props, blockType, attributes) => {
    if (coreBlocksToAddPanel.has(blockType.name)) {
      Object.assign(props.style ||= {}, attributes.vars);
    }
    return props;
  });
  wp.hooks.addFilter(
    "editor.BlockEdit",
    "catpow/editor",
    wp.compose.createHigherOrderComponent(function(BlockEdit) {
      return function(props) {
        var content = wp.element.createElement(BlockEdit, props);
        if ((props.name === "core/columns" || props.name === "core/media-text") && typeof props.insertBlocksAfter === "undefined") {
          return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement("div", null));
        }
        return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, content);
      };
    }, "allowColumnStyle")
  );

  // ../blocks/_init/init/format.jsx
  var { __: __24 } = wp.i18n;
  var { BlockControls, RichTextToolbarButton, RichTextShortcut } = wp.blockEditor;
  var { Popover, BaseControl: BaseControl2, TextControl: TextControl2, RangeControl, Card: Card2, CardBody: CardBody2, ToolbarGroup } = wp.components;
  var { useState: useState8, useMemo: useMemo11, useCallback: useCallback3, useReducer: useReducer3, useEffect: useEffect6 } = wp.element;
  var { removeFormat, applyFormat, toggleFormat, insert, create, slice } = wp.richText;
  var textColorClasses = {
    "has-text-color-text": __24("\u901A\u5E38", "catpow"),
    "has-text-color-highlight": __24("\u5F37\u8ABF", "catpow"),
    "has-text-color-gradient": __24("\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3", "catpow")
  };
  var textColorClassSet = new Set(Object.keys(textColorClasses));
  var textEffectClasses = {
    "has-text-effect-glow": __24("\u5149\u5F69", "catpow"),
    "has-text-effect-stroke": __24("\u888B", "catpow"),
    "has-text-effect-double-stroke": __24("\u4E8C\u91CD\u888B", "catpow"),
    "has-text-effect-emboss": __24("\u7ACB\u4F53", "catpow")
  };
  var textEffectClassSet = new Set(Object.keys(textEffectClasses));
  var fontSizeClasses = {
    "has-font-size-relative-x-small": __24("\u6975\u5C0F", "catpow"),
    "has-font-size-relative-small": __24("\u5C0F", "catpow"),
    "has-font-size-relative-medium": __24("\u4E2D", "catpow"),
    "has-font-size-relative-large": __24("\u5927", "catpow"),
    "has-font-size-relative-x-large": __24("\u6975\u5927", "catpow")
  };
  var fontSizeClassSet = new Set(Object.keys(fontSizeClasses));
  var fontWeightClasses = {
    "has-font-weight-specific-x-light": __24("\u6975\u7D30", "catpow"),
    "has-font-weight-specific-light": __24("\u7D30", "catpow"),
    "has-font-weight-specific-regular": __24("\u4E2D", "catpow"),
    "has-font-weight-specific-bold": __24("\u592A", "catpow"),
    "has-font-weight-specific-x-bold": __24("\u6975\u592A", "catpow")
  };
  var fontWeightClassSet = new Set(Object.keys(fontWeightClasses));
  var fontFamilyClasses = {
    "has-font-family-gothic": __24("\u30B4\u30B7\u30C3\u30AF", "catpow"),
    "has-font-family-mincho": __24("\u660E\u671D", "catpow"),
    "has-font-family-english": __24("\u82F1\u6570", "catpow"),
    "has-font-family-code": __24("\u30B3\u30FC\u30C9", "catpow"),
    "has-font-family-decoration": __24("\u88C5\u98FE", "catpow"),
    "has-font-family-script": __24("\u7B46\u8A18", "catpow")
  };
  var fontFamilyClassSet = new Set(Object.keys(fontFamilyClasses));
  var toggleClass2 = (classes, targetClass, classSet) => {
    if (!classes) {
      return targetClass;
    }
    const currentClassSet = new Set(classes.split(" "));
    if (currentClassSet.has(targetClass)) {
      currentClassSet.delete(targetClass);
      return [...currentClassSet].join(" ");
    }
    if (classSet) {
      return [...currentClassSet.difference(classSet).add(targetClass)].join(" ");
    }
    return [...currentClassSet.add(targetClass)].join(" ");
  };
  var getClassInSet = (classes, classSet) => {
    if (!classes) {
      return void 0;
    }
    return classes.split(" ").find((c) => classSet.has(c));
  };
  wp.richText.registerFormatType("catpow/title", {
    title: "Title",
    tagName: "span",
    className: "cp-rtf-title",
    attributes: {
      type: "class"
    },
    edit(props) {
      const { isActive, value: value2, onChange, activeAttributes, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/title",
            attributes: { type: "is-header" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/title",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("g", null, /* @__PURE__ */ wp.element.createElement("path", { d: "M6.9,15.9V2.6h2.7v5.2h5.3V2.6h2.7v13.3h-2.7v-5.8H9.6v5.8H6.9z" })), /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "1", width: "4", height: "18" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "5", y: "18", width: "14", height: "1" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, null, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          options: [
            { label: "header", value: "is-header" },
            { label: "headline", value: "is-headline" },
            { label: "catch", value: "is-catch" }
          ],
          selected: activeAttributes["type"],
          onChange: (type) => setAttributes({ type })
        }
      )))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/annotation", {
    title: "annotation",
    tagName: "small",
    className: "cp-rtf-annotation",
    edit({ isActive, value: value2, onChange }) {
      const onToggle = () => onChange(toggleFormat(value2, { type: "catpow/annotation" }));
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement(
        "path",
        {
          d: "M2.99,2.01l7.04,7.04l7.04-7.04l0.62,0.62l-7.04,7.04l7.04,7.04l-0.62,0.62l-7.04-7.04l-7.06,7.06l-0.62-0.62l7.06-7.06\n		L2.37,2.62L2.99,2.01z M3.95,11.26c-0.87,0-1.6-0.73-1.6-1.6s0.73-1.6,1.6-1.6s1.6,0.73,1.6,1.6C5.55,10.58,4.78,11.26,3.95,11.26z\n		 M8.43,3.58c0-0.87,0.73-1.6,1.6-1.6s1.6,0.73,1.6,1.6s-0.73,1.6-1.6,1.6C9.11,5.18,8.43,4.42,8.43,3.58z M11.63,15.74\n		c0,0.87-0.73,1.6-1.6,1.6s-1.6-0.73-1.6-1.6c0-0.88,0.73-1.6,1.6-1.6C10.94,14.14,11.63,14.91,11.63,15.74z M16.11,8.06\n		c0.87,0,1.6,0.73,1.6,1.6s-0.73,1.6-1.6,1.6c-0.88,0-1.6-0.73-1.6-1.6C14.51,8.75,15.28,8.06,16.11,8.06z"
        }
      ));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/u", {
    title: "underline",
    tagName: "u",
    className: "cp-rtf-u",
    edit({ isActive, value: value2, onChange }) {
      const onToggle = () => onChange(toggleFormat(value2, { type: "catpow/u" }));
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("path", { d: "M7.3,3.1v7.2c0,.6,0,1,.3,1.4.3.7.9,1,1.8,1,1.2,0,2.1-.6,2.5-1.7.2-.6.4-1.4.4-2.5V3.1h1.8v10.9h-1.7v-1.6c-.2.4-.5.8-.8,1-.7.6-1.5.9-2.5.9-1.5,0-2.6-.5-3.1-1.6-.3-.6-.4-1.3-.4-2.2V3.1h1.9Z" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "4.5", y: "15.8", width: "10.8", height: "1.2" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(RichTextShortcut, { type: "primary", character: "_", onUse: onToggle }), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/mark", {
    title: "Mark",
    tagName: "mark",
    className: "cp-rtf-mark",
    attributes: {
      color: "class"
    },
    edit(props) {
      const { isActive, value: value2, onChange, activeAttributes, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/mark",
            attributes: { color: "has-color0" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/mark",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("rect", { fillOpacity: "0.2", x: "1.7", y: "10.2", width: "16.8", height: "5.9" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M3.5,4.1h1.6v1.4c.4-.5.7-.8,1.1-1,.5-.4,1.2-.6,1.8-.6s1.4.2,1.9.6c.3.2.5.5.7,1,.4-.5.8-.9,1.3-1.2.5-.3,1-.4,1.7-.4,1.3,0,2.2.5,2.7,1.4.3.5.4,1.2.4,2.1v6.5h-1.7v-6.8c0-.6-.2-1.1-.5-1.3-.3-.2-.7-.4-1.2-.4s-1.2.2-1.7.6c-.5.4-.7,1.1-.7,2.2v5.7h-1.7v-6.4c0-.7,0-1.1-.2-1.4-.2-.5-.7-.7-1.4-.7s-1.2.2-1.7.7c-.5.5-.8,1.3-.8,2.6v5.2h-1.6V4.1Z" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, { size: "small" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(CP.ColorVarTracer, { target: contentRef.current }, /* @__PURE__ */ wp.element.createElement(CP.SelectThemeColor, { onChange: (proxy) => setAttributes({ color: proxy.classes }), selected: activeAttributes["color"] }))))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/tag", {
    title: "tag",
    tagName: "a",
    className: "cp-rtf-tag",
    attributes: {
      url: "href",
      color: "class"
    },
    edit(props) {
      const { isActive, value: value2, onChange, onFocus, activeAttributes, activeObject, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/tag",
            attributes: { class: "has-color0" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/tag",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, null, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(TextControl2, { label: "URL", value: activeAttributes["url"], onChange: (url) => setAttributes({ url }) }))), /* @__PURE__ */ wp.element.createElement(Card2, { size: "small" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(CP.ColorVarTracer, { target: contentRef.current }, /* @__PURE__ */ wp.element.createElement(CP.SelectThemeColor, { onChange: (proxy) => setAttributes({ color: proxy.classes }), selected: activeAttributes["color"] }))))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon: "tag", onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/small", {
    title: "small",
    tagName: "small",
    className: "cp-rtf-small",
    edit({ isActive, value: value2, onChange }) {
      const onToggle = () => onChange(toggleFormat(value2, { type: "catpow/small" }));
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("path", { d: "M10,14.8c.4,0,.7,0,.9-.1.4-.2.7-.5.7-.9s-.1-.4-.3-.6c-.2-.1-.6-.3-1-.4l-.8-.2c-.8-.2-1.3-.4-1.6-.6-.5-.4-.8-.9-.8-1.6s.2-1.2.7-1.7,1.2-.7,2.2-.7,1.5.2,2,.6.9,1,.9,1.8h-1.5c0-.5-.2-.8-.6-1-.2-.1-.6-.2-.9-.2s-.7,0-1,.2-.4.4-.4.7.1.5.4.6c.2,0,.5.2,1,.3l1.3.3c.6.1,1,.3,1.3.6.5.4.7.9.7,1.6s-.3,1.3-.8,1.7-1.3.7-2.3.7-1.8-.2-2.3-.7-.9-1.1-.9-1.9h1.5c0,.3.1.6.3.8.3.3.7.5,1.3.5Z" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(RichTextShortcut, { type: "primary", character: "-", onUse: onToggle }), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/ruby", {
    title: "Ruby",
    tagName: "ruby",
    className: "cp-rtf-ruby",
    edit({ isActive, value: value2, onChange }) {
      const onToggle = () => {
        if (isActive) {
          return onChange(toggleFormat(value2, { type: "catpow/ruby" }));
        }
        if (wp.richText.isCollapsed(value2)) {
          alert(__24("\u30EB\u30D3\u3092\u3064\u3051\u305F\u3044\u30C6\u30AD\u30B9\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044", "catpow"));
          return;
        }
        let rt = prompt(__24("\u30EB\u30D3\u3092\u5165\u529B", "catpow"));
        if (rt === null) {
          return;
        }
        return onChange(
          wp.richText.insert(
            value2,
            wp.richText.create({
              html: `<ruby class="rtf-ruby">${wp.richText.slice(value2).text}<rt class="rtf-ruby__rt">${rt}</rt></ruby>`
            }),
            value2.start,
            value2.end
          )
        );
      };
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("path", { d: "M4.9,5.6h6.2c1,0,1.9.2,2.5.5,1.2.6,1.9,1.6,1.9,3.2s-.2,1.5-.5,2c-.3.5-.8.9-1.4,1.2.5.2.9.5,1.2.8.3.4.4.9.4,1.7v1.8c0,.5.1.9.2,1.2.1.4.3.7.6.8v.3h-2.3c0-.1-.1-.3-.1-.5,0-.2,0-.5,0-1.1v-2.3c-.2-.9-.5-1.5-1.1-1.8-.3-.2-.9-.2-1.6-.2h-4.1v5.8h-1.8V5.6ZM10.9,11.9c.8,0,1.5-.2,2-.5.5-.3.7-1,.7-1.9s-.3-1.6-1-2c-.4-.2-.9-.3-1.5-.3h-4.4v4.6h4.1Z" }), /* @__PURE__ */ wp.element.createElement("g", null, /* @__PURE__ */ wp.element.createElement("path", { d: "M6.3,2.4c-.3,0-.5,0-.6.3,0,.1,0,.3,0,.5v1.3h-.7V1.7h.7v.5c.1-.2.2-.3.3-.4.1-.1.3-.2.5-.2s0,0,0,0c0,0,0,0,0,0v.7s0,0-.1,0,0,0,0,0Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M8.6,4s0,0,0,0,0,0,0,.1c-.1,0-.2.2-.3.2-.1,0-.2,0-.4,0-.4,0-.7-.1-.8-.4,0-.2-.1-.4-.1-.7v-1.6h.7v1.6c0,.2,0,.3,0,.3,0,.1.2.2.4.2s.4,0,.5-.3c0-.1,0-.2,0-.4v-1.4h.7v2.7h-.7v-.4Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M11.4,4.5c-.2,0-.4,0-.5-.1,0,0-.2-.1-.3-.3v.3h-.7V.8h.7v1.3c0-.1.2-.2.3-.3.1,0,.3-.1.5-.1.3,0,.6.1.8.4.2.3.3.6.3,1s0,.8-.3,1c-.2.3-.5.4-.8.4ZM11.8,3.1c0-.2,0-.3,0-.5,0-.2-.3-.4-.5-.4s-.4.1-.5.3c0,.1,0,.3,0,.5s0,.4.2.6c.1.1.3.2.5.2s.3,0,.4-.2c0-.1.1-.3.1-.6Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M14.1,3.7l.5-2h.7l-.9,2.6c-.2.5-.3.8-.4.9s-.3.2-.6.2-.1,0-.1,0,0,0-.2,0v-.6h0c0,0,.1,0,.2,0,0,0,.1,0,.2,0,0,0,0,0,.1-.2,0,0,0-.1,0-.2l-1-2.8h.8l.6,2Z" })));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(RichTextShortcut, { type: "primary", character: "r", onUse: onToggle }), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/rt", {
    title: "RubyText",
    tagName: "rt",
    className: "cp-rtf-ruby__rt"
  });
  wp.richText.registerFormatType("catpow/strong", {
    title: "Strong",
    tagName: "strong",
    className: "cp-rtf-strong-text",
    attributes: {
      strength: "class"
    },
    edit(props) {
      const { isActive, value: value2, onChange, activeAttributes, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/strong",
            attributes: { strength: "cp-rtf-strong" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/strong",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("path", { d: "M1,12.5c.5.8,1.5,1.6,2.5,1.6s1.2-.3,1.2-1-.1-.6-.3-.8c-.2-.2-.4-.4-.7-.6-.8-.6-1.4-1.2-1.9-1.8-.5-.7-.8-1.5-.8-2.5,0-1.7,1.1-4.8,4.4-4.8s2,.3,2.8.7v4.4c-.5-.7-1.4-1.6-2.3-1.6s-1,.3-1,.9.2.6.4.8c.2.2.5.4.7.6.8.6,1.5,1.1,1.9,1.8.5.7.7,1.4.7,2.5,0,2.7-1.9,4.8-4.6,4.8s-2-.2-2.9-.6v-4.5Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M13.9,7.7c-.5-.4-1.1-.8-1.7-.8s-1.2.4-1.2,1.2c0,2,3.6,2.1,3.6,5.4s-1.2,3.8-3.5,3.8-1.5-.2-2.1-.6v-2.3c.6.4,1.1.6,1.8.6s1.4-.5,1.4-1.3-.7-1.3-1.4-1.8c-1.4-.9-2.2-1.8-2.2-3.6s1.1-3.6,3.2-3.6,1.5.2,2.1.6v2.3Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M18.5,8.8c-.3-.2-.7-.4-1.1-.4-.7,0-1.2.6-1.2,1.3s.1.7.4,1.1l1,1.1c.9.9,1.4,1.5,1.4,2.9s-.9,2.5-2.3,2.5-1-.1-1.4-.5v-1.3c.4.3.8.5,1.3.5.8,0,1.1-.6,1.1-1.4,0-1.9-2.7-2.3-2.7-4.9s.7-2.5,2.2-2.5,1,0,1.4.3v1.3Z" }));
      const { options: options3 } = useMemo11(
        () => CP.parseSelections({
          "cp-rtf-strong": __24("\u5C0F\u5F37", "catpow"),
          "cp-rtf-stronger": __24("\u4E2D\u5F37", "catpow"),
          "cp-rtf-strongest": __24("\u5927\u5F37", "catpow")
        }),
        []
      );
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, { size: "small" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(CP.SelectButtons, { onChange: (strength) => setAttributes({ strength }), selected: activeAttributes["strength"], options: options3 })))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/fontsize", {
    title: "FontSize",
    tagName: "span",
    className: "has-font-size-relative",
    attributes: {
      size: "class"
    },
    edit(props) {
      const { isActive, value: value2, onChange, activeAttributes, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/fontsize",
            attributes: { size: "has-font-size-relative-medium" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/fontsize",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const { options: options3 } = useMemo11(
        () => CP.parseSelections(fontSizeClasses),
        []
      );
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("path", { d: "M8.3.7v2.9c-.2,0-.5,0-1,0s-.8,0-1,.3c-.2.2-.3.5-.3.7v1.2h2.4v2.5h-2.4v11.1h-3.6v-11.1H.5v-2.5h2v-.9c0-1.5.2-2.5.7-3,.5-.8,1.8-1.2,3.8-1.2s.4,0,.6,0c.2,0,.4,0,.8,0Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M14.4,4.8v2.3c-.2,0-.4,0-.8,0s-.6,0-.8.2c-.1.2-.2.4-.2.6v.9h1.8v2h-1.8v8.7h-2.8v-8.7h-1.6v-2h1.5v-.7c0-1.2.2-1.9.6-2.4.4-.6,1.4-1,3-1s.3,0,.5,0c.1,0,.3,0,.6,0Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M19.2,8.7v1.7c-.1,0-.3,0-.6,0s-.5,0-.6.2c-.1.1-.2.3-.2.4v.7h1.4v1.5h-1.4v6.4h-2.1v-6.4h-1.2v-1.5h1.1v-.5c0-.8.1-1.4.4-1.7.3-.5,1-.7,2.2-.7s.2,0,.4,0c.1,0,.3,0,.4,0Z" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, { size: "small" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(CP.ColorVarTracer, { target: contentRef.current }, /* @__PURE__ */ wp.element.createElement(CP.SelectButtons, { onChange: (size) => setAttributes({ size }), selected: activeAttributes["size"], options: options3 }))))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/fontweight", {
    title: "FontWeight",
    tagName: "span",
    className: "has-font-weight",
    attributes: {
      weight: "class"
    },
    edit(props) {
      const { isActive, value: value2, onChange, activeAttributes, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/fontweight",
            attributes: { weight: "has-font-weight-specific-regular" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/fontweight",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const { options: options3 } = useMemo11(
        () => CP.parseSelections(fontWeightClasses),
        []
      );
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("path", { d: "M6.8,3.5v2.1c-.2,0-.4,0-.8,0-.4,0-.6,0-.7.2-.1.2-.2.3-.2.5v.8h1.8v1.8h-1.8v8.1h-2.7v-8.1H.8v-1.8h1.5v-.6c0-1.1.2-1.8.6-2.2.4-.6,1.4-.9,2.9-.9s.3,0,.5,0,.3,0,.6,0Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M10.2,4.3c.4-.6,1.2-.8,2.3-.8s.2,0,.3,0c.1,0,.2,0,.4,0v1.5c-.2,0-.3,0-.4,0,0,0-.2,0-.2,0-.5,0-.8.1-.9.4-.1.3-.2.9-.2,2h1.7v1.3h-1.7v8.5h-1.7v-8.5h-1.4v-1.3h1.4v-1.5c0-.7.2-1.2.4-1.5Z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M14.4,8.3v-.9h1.5v-1.5c0-.8.2-1.4.5-1.8.3-.5.9-.7,1.7-.7s.4,0,.5,0c.2,0,.3,0,.5,0v1c-.3,0-.5,0-.7,0-.3,0-.5,0-.7.2-.2.1-.3.2-.4.4,0,.2-.1.4-.1.6s0,.4,0,.7v1.2h2v.9h-2v8.8h-1.2v-8.8h-1.5Z" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, { size: "small" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(CP.ColorVarTracer, { target: contentRef.current }, /* @__PURE__ */ wp.element.createElement(CP.SelectButtons, { onChange: (weight) => setAttributes({ weight }), selected: activeAttributes["weight"], options: options3 }))))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/inlineblock", {
    title: "inlineblock",
    tagName: "span",
    className: "cp-rtf-inline-block",
    attributes: {
      classes: "class"
    },
    edit({ isActive, value: value2, onChange, activeAttributes, contentRef }) {
      const onToggle = () => onChange(toggleFormat(value2, { type: "catpow/inlineblock" }));
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/inlineblock",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const [blockNumberClasses, blockNumberClassSet] = useMemo11(() => {
        const classes = range(1, 10).reduce((p, c) => ({ ...p, [`is-block-${c}`]: `${c}` }), {});
        return [classes, new Set(Object.keys(classes))];
      }, []);
      const icon = /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("rect", { x: "1", y: "10", width: "1", height: "10" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "18", y: "10", width: "1", height: "10" }), /* @__PURE__ */ wp.element.createElement("rect", { x: "2", y: "15", width: "16", height: "2" }));
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, { size: "medium" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(BaseControl2, { label: __24("\u30D6\u30ED\u30C3\u30AF\u756A\u53F7", "catpow") }, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          onChange: (targetClass) => setAttributes({ classes: toggleClass2(activeAttributes.classes, targetClass, blockNumberClassSet) }),
          selected: getClassInSet(activeAttributes.classes, blockNumberClassSet),
          options: CP.parseSelections(blockNumberClasses).options
        }
      ))))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon, onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/compose", {
    title: "compose",
    tagName: "span",
    className: "cp-rtf-compose",
    attributes: {
      classes: "class",
      vars: "style"
    },
    edit(props) {
      const { isActive, value: value2, onChange, activeAttributes, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/compose",
            attributes: { classes: "has-text-color-hilight has-color0" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/compose",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, { size: "medium" }, /* @__PURE__ */ wp.element.createElement(CardBody2, null, /* @__PURE__ */ wp.element.createElement(CP.ColorVarTracer, { target: contentRef.current }, /* @__PURE__ */ wp.element.createElement(BaseControl2, { label: __24("\u8272", "catpow") }, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          onChange: (targetClass) => setAttributes({ classes: toggleClass2(activeAttributes.classes, targetClass, textColorClassSet) }),
          selected: getClassInSet(activeAttributes.classes, textColorClassSet),
          options: CP.parseSelections(textColorClasses).options
        }
      )), /* @__PURE__ */ wp.element.createElement(BaseControl2, { label: __24("\u52B9\u679C", "catpow") }, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          onChange: (targetClass) => setAttributes({ classes: toggleClass2(activeAttributes.classes, targetClass, textEffectClassSet) }),
          selected: getClassInSet(activeAttributes.classes, textEffectClassSet),
          options: CP.parseSelections(textEffectClasses).options
        }
      )), /* @__PURE__ */ wp.element.createElement(BaseControl2, null, /* @__PURE__ */ wp.element.createElement(Catpow.SelectColorToneClass, { onChange: ({ classes }) => setAttributes({ classes }), selected: activeAttributes.classes })), /* @__PURE__ */ wp.element.createElement(BaseControl2, { label: __24("\u30D5\u30A9\u30F3\u30C8", "catpow") }, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          onChange: (targetClass) => setAttributes({ classes: toggleClass2(activeAttributes.classes, targetClass, fontFamilyClassSet) }),
          selected: getClassInSet(activeAttributes.classes, fontFamilyClassSet),
          options: CP.parseSelections(fontFamilyClasses).options
        }
      )), /* @__PURE__ */ wp.element.createElement(BaseControl2, { label: __24("\u30A6\u30A7\u30A4\u30C8", "catpow") }, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          onChange: (targetClass) => setAttributes({ classes: toggleClass2(activeAttributes.classes, targetClass, fontWeightClassSet) }),
          selected: getClassInSet(activeAttributes.classes, fontWeightClassSet),
          options: CP.parseSelections(fontWeightClasses).options
        }
      )), /* @__PURE__ */ wp.element.createElement(BaseControl2, { label: __24("\u30B5\u30A4\u30BA", "catpow") }, /* @__PURE__ */ wp.element.createElement(
        CP.SelectButtons,
        {
          onChange: (targetClass) => setAttributes({ classes: toggleClass2(activeAttributes.classes, targetClass, fontSizeClassSet) }),
          selected: getClassInSet(activeAttributes.classes, fontSizeClassSet),
          options: CP.parseSelections(fontSizeClasses).options
        }
      )))))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon: "admin-settings", onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/custom", {
    title: "custom",
    tagName: "span",
    className: "cp-rtf-custom",
    attributes: {
      vars: "style"
    },
    edit(props) {
      const { isActive, value: value2, onChange, onFocus, activeAttributes, activeObject, contentRef } = props;
      const onToggle = () => {
        return onChange(
          toggleFormat(value2, {
            type: "catpow/custom",
            attributes: { vars: "font-size:1em;" }
          })
        );
      };
      const setAttributes = useCallback3(
        (attr) => {
          onChange(
            applyFormat(value2, {
              type: "catpow/custom",
              attributes: Object.assign(activeAttributes, attr)
            })
          );
        },
        [value2, activeAttributes]
      );
      const extractStateFromVars = useCallback3((vars) => {
        const state2 = {};
        if (!vars) {
          return state2;
        }
        const map = {
          color: "color",
          "background-color": "bgcolor",
          "font-size": "size",
          "font-weight": "weight"
        };
        vars.split(";").forEach((chunk) => {
          const [key, val] = chunk.split(":");
          state2[map[key]] = val;
        });
        return state2;
      }, []);
      const extractVarsFromState = useCallback3((state2) => {
        let vars = "";
        const map = {
          color: "color:$;",
          bgcolor: "background-color:$;",
          size: "font-size:$em;",
          weight: "font-weight:$;"
        };
        Object.keys(map).forEach((key) => {
          if (state2.hasOwnProperty(key)) {
            vars += map[key].replace("$", "" + state2[key]);
          }
        });
        return vars;
      }, []);
      const init = useCallback3((state2) => {
        if (state2.vars) {
          const { vars } = state2;
          return { vars, ...extractStateFromVars(vars) };
        }
        return { color: "inherit", size: 1, weight: 400, vars: "font-size:1em;" };
      }, []);
      const reducer = useCallback3((state2, action) => {
        if (action.hasOwnProperty("vars")) {
          const { vars } = action;
          return { vars, ...extractStateFromVars(vars) };
        } else {
          const newState = { ...state2, ...action };
          newState.vars = extractVarsFromState(newState);
          return newState;
        }
      }, []);
      const [state, update] = useReducer3(reducer, { vars: activeAttributes.vars }, init);
      useEffect6(() => {
        if (isActive) {
          onChange(
            applyFormat(value2, {
              type: "catpow/custom",
              attributes: { vars: state.vars }
            })
          );
        }
      }, [state.vars]);
      useEffect6(() => {
        update({ vars: activeAttributes.vars });
      }, [activeAttributes.vars]);
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, isActive && /* @__PURE__ */ wp.element.createElement(Popover, { anchor: contentRef.current, position: "bottom center", focusOnMount: false }, /* @__PURE__ */ wp.element.createElement(Card2, null, /* @__PURE__ */ wp.element.createElement(CardBody2, { style: { width: "20rem" } }, /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __24("\u8272", "catpow"), onChange: (color) => update({ color }), value: state.color || "" }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __24("\u80CC\u666F\u8272", "catpow"), onChange: (bgcolor) => update({ bgcolor }), value: state.bgcolor || "" }), /* @__PURE__ */ wp.element.createElement(RangeControl, { label: __24("\u30B5\u30A4\u30BA", "catpow"), onChange: (size) => update({ size }), value: parseFloat(state.size || 1), min: 0.1, max: 10, step: 0.1 }), /* @__PURE__ */ wp.element.createElement(RangeControl, { label: __24("\u592A\u3055", "catpow"), onChange: (weight) => update({ weight }), value: parseFloat(state.weight || 400), min: 100, max: 1e3, step: 100 })))), /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, { controls: [{ icon: "admin-generic", onClick: onToggle, isActive }] })));
    }
  });
  wp.richText.registerFormatType("catpow/clear", {
    title: "clear",
    tagName: "div",
    className: null,
    edit({ isActive, value: value2, onChange }) {
      return /* @__PURE__ */ wp.element.createElement(RichTextToolbarButton, { icon: "dismiss", title: __24("\u{1F9F9}\u5168\u3066\u306E\u30B9\u30BF\u30A4\u30EB\u3092\u30AF\u30EA\u30A2", "catpow"), onClick: () => onChange(create({ html: value2.text })), isActive: false });
    }
  });

  // ../blocks/_init/init/plugins.jsx
  var { __: __25 } = wp.i18n;
  wp.plugins.registerPlugin("catpow-sidebar", {
    render: (props) => {
      const { useState: useState9, useMemo: useMemo12, useCallback: useCallback4 } = wp.element;
      const { PluginSidebarMoreMenuItem, PluginSidebar } = wp.editor;
      const { PanelBody: PanelBody2 } = wp.components;
      const [structure, setStructure] = useState9(false);
      const { DataStructure: DataStructure2, DataStructureItem: DataStructureItem2 } = CP;
      if (!structure) {
        wp.apiFetch({ path: "/cp/v1/config/structure" }).then((structure2) => {
          setStructure(structure2);
        });
      }
      const RenderMeta = useCallback4(
        ({ meta }) => {
          return /* @__PURE__ */ wp.element.createElement(DataStructure2, null, meta.map((item) => {
            if (item.value) {
              return /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: item.label, name: item.name }, /* @__PURE__ */ wp.element.createElement(RenderMetaValue, { value: item.value }));
            }
            return /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: item.label, name: item.name }, item.meta.length && /* @__PURE__ */ wp.element.createElement(RenderMeta, { meta: item.meta }));
          }));
        },
        [props]
      );
      const RenderMetaValue = useCallback4(
        ({ value: value2 }) => {
          if (Array.isArray(value2)) {
            return value2.map((val) => /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: val }));
          }
          return Object.keys(value2).map((key) => {
            if (typeof value2[key] === "object") {
              return /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: key }, /* @__PURE__ */ wp.element.createElement(RenderMetaValue, { value: value2[key] }));
            }
            return /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: key, name: value2[key] });
          });
        },
        [props]
      );
      return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, /* @__PURE__ */ wp.element.createElement(PluginSidebarMoreMenuItem, { target: "catpow-sidebar" }, "\u{1F43E}Catpow"), /* @__PURE__ */ wp.element.createElement(
        PluginSidebar,
        {
          name: "catpow-sidebar",
          title: "\u{1F43E}Catpow",
          icon: /* @__PURE__ */ wp.element.createElement("svg", { role: "img", focusable: "false", xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true" }, /* @__PURE__ */ wp.element.createElement("g", null, /* @__PURE__ */ wp.element.createElement(
            "path",
            {
              d: "M10.1,14.5c0-0.9,0.5-1.4,1.3-1.5c0.6-0.1,1.1-0.5,1.6-0.8c0.8-0.5,2.3-0.4,3,0.1c0.4,0.3,0.8,0.6,1,1.1\n								c0.2,0.5,0.1,1,0.1,1.5c-0.1,0.8,0.1,1.6,0.1,2.4c0,1.3-1.4,1.7-2.3,1.4c-0.6-0.3-0.9-0.8-1.3-1.3c-0.4-0.4-0.9-0.7-1.4-0.9\n								c-0.8-0.3-1.7-0.6-2.1-1.6C10,14.8,10.1,14.6,10.1,14.5z"
            }
          ), /* @__PURE__ */ wp.element.createElement(
            "path",
            {
              d: "M2.8,8.6c0.3-1,0.5-2.2,0.9-3.3c0.3-0.8,1.9-1.3,2.7-1c0.9,0.3,1.7,0.9,2.5,1.4c0.5,0.3,1.1,0.5,1.4,1.1\n								c0.2,0.5,0.2,0.9,0,1.4c-0.6,1.2-1.7,1-2.7,1.1c-0.8,0.1-1.4,0.5-2,0.9c-0.5,0.3-1,0.5-1.6,0.4C3.2,10.2,2.7,9.7,2.8,8.6z"
            }
          ), /* @__PURE__ */ wp.element.createElement(
            "path",
            {
              d: "M4.9,2.2C4.8,2.8,4.8,3.6,4,3.9C3.5,4.1,3.2,3.8,2.9,3.5C2,2.6,2.2,1.6,2.7,0.6c0.2-0.3,0.5-0.5,0.9-0.4\n								c0.4,0,0.7,0.3,0.9,0.6C4.8,1.2,4.9,1.7,4.9,2.2z"
            }
          ), /* @__PURE__ */ wp.element.createElement(
            "path",
            {
              d: "M1,3.5c0.8,0,1.3,0.8,1.5,1.4c0.2,0.7,0.1,1.2-0.4,1.7C1.6,7.1,0.9,6.8,0.5,6.2C0.1,5.6,0.1,4.9,0.2,4.3\n								C0.2,3.8,0.4,3.4,1,3.5z"
            }
          ), /* @__PURE__ */ wp.element.createElement(
            "path",
            {
              d: "M5.8,1.8c0-1.2,0.4-1.6,1.3-1.5c0.6,0.1,1,0.6,1.1,1.2c0.1,0.8,0,1.5-0.6,2.1C7.1,4,6.7,3.7,6.5,3.4C6,3,5.7,2.4,5.8,1.8z\n								"
            }
          ), /* @__PURE__ */ wp.element.createElement("path", { d: "M15.3,11.5c-0.7,0-1-0.3-1-1c0-0.9,0.9-1.8,1.8-1.8c0.6,0,1.1,0.6,1.1,1.3C17.2,10.7,16.3,11.5,15.3,11.5z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M17.3,12.5c0-1.1,0.3-1.5,1.1-1.5c0.8,0,1.3,0.5,1.3,1.2c0,1-0.6,1.7-1.3,1.7C17.6,13.9,17.3,13.5,17.3,12.5z" }), /* @__PURE__ */ wp.element.createElement("path", { d: "M11.6,11.8c-0.5,0.1-0.9-0.2-0.9-0.8c0-1,0.6-1.9,1.3-2c0.8,0,1.3,0.4,1.3,1.2C13.3,11.1,12.7,11.7,11.6,11.8z" }), /* @__PURE__ */ wp.element.createElement(
            "path",
            {
              d: "M18.9,17.7c-0.7,0-1.2-0.9-1-1.5c0.2-0.4,0.1-0.8,0.4-1.2c0.3-0.3,1.2-0.3,1.4,0.1c0.4,0.8,0.3,1.7-0.3,2.4\n								C19.3,17.6,19.1,17.7,18.9,17.7z"
            }
          ), /* @__PURE__ */ wp.element.createElement("path", { d: "M8.7,3.4c0-0.6,0.4-1.1,0.9-1.1C10.2,2.3,11,3.2,11,4c0,0.6-0.5,0.9-1.1,1C9.2,4.9,8.7,4.3,8.7,3.4z" })))
        },
        /* @__PURE__ */ wp.element.createElement(PanelBody2, { title: __25("\u30C7\u30FC\u30BF\u69CB\u9020", "catpow"), initialOpen: false }, /* @__PURE__ */ wp.element.createElement(DataStructure2, null, structure && Object.keys(structure).map((data_type) => {
          return /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: data_type, key: data_type }, structure[data_type].length && /* @__PURE__ */ wp.element.createElement(DataStructure2, null, structure[data_type].map((item) => /* @__PURE__ */ wp.element.createElement(DataStructureItem2, { title: item.label, name: item.name, key: item.name }, item.meta.length && /* @__PURE__ */ wp.element.createElement(RenderMeta, { meta: item.meta })))));
        })))
      ));
    }
  });

  // ../blocks/_init/init/index.jsx
  window.CP = CP_exports;
})();

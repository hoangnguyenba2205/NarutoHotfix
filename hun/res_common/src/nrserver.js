// Tạo tự động bởi offline/build_server.js. Không sửa tay.
var NrServer = null;
function NrServerGet() {
  if (!NrServer) {
var __nrs = (function() {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = function(cb, mod) {
    return function __require() {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    };
  };

  // node_modules/core-js/internals/global-this.js
  var require_global_this = __commonJS({
    "node_modules/core-js/internals/global-this.js": function(exports, module) {
      "use strict";
      var check = function(it) {
        return it && it.Math === Math && it;
      };
      module.exports = // eslint-disable-next-line es/no-global-this -- safe
      check(typeof globalThis == "object" && globalThis) || check(typeof window == "object" && window) || // eslint-disable-next-line no-restricted-globals -- safe
      check(typeof self == "object" && self) || check(typeof global == "object" && global) || check(typeof exports == "object" && exports) || // eslint-disable-next-line no-new-func -- fallback
      /* @__PURE__ */ function() {
        return this;
      }() || Function("return this")();
    }
  });

  // node_modules/core-js/internals/fails.js
  var require_fails = __commonJS({
    "node_modules/core-js/internals/fails.js": function(exports, module) {
      "use strict";
      module.exports = function(exec) {
        try {
          return !!exec();
        } catch (error) {
          return true;
        }
      };
    }
  });

  // node_modules/core-js/internals/descriptors.js
  var require_descriptors = __commonJS({
    "node_modules/core-js/internals/descriptors.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        return Object.defineProperty({}, 1, { get: function() {
          return 7;
        } })[1] !== 7;
      });
    }
  });

  // node_modules/core-js/internals/function-bind-native.js
  var require_function_bind_native = __commonJS({
    "node_modules/core-js/internals/function-bind-native.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        var test = function() {
        }.bind();
        return typeof test != "function" || test.hasOwnProperty("prototype");
      });
    }
  });

  // node_modules/core-js/internals/function-call.js
  var require_function_call = __commonJS({
    "node_modules/core-js/internals/function-call.js": function(exports, module) {
      "use strict";
      var NATIVE_BIND = require_function_bind_native();
      var call = Function.prototype.call;
      module.exports = NATIVE_BIND ? call.bind(call) : function() {
        return call.apply(call, arguments);
      };
    }
  });

  // node_modules/core-js/internals/object-property-is-enumerable.js
  var require_object_property_is_enumerable = __commonJS({
    "node_modules/core-js/internals/object-property-is-enumerable.js": function(exports) {
      "use strict";
      var $propertyIsEnumerable = {}.propertyIsEnumerable;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1);
      exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
        var descriptor = getOwnPropertyDescriptor(this, V);
        return !!descriptor && descriptor.enumerable;
      } : $propertyIsEnumerable;
    }
  });

  // node_modules/core-js/internals/create-property-descriptor.js
  var require_create_property_descriptor = __commonJS({
    "node_modules/core-js/internals/create-property-descriptor.js": function(exports, module) {
      "use strict";
      module.exports = function(bitmap, value) {
        return {
          enumerable: !(bitmap & 1),
          configurable: !(bitmap & 2),
          writable: !(bitmap & 4),
          value: value
        };
      };
    }
  });

  // node_modules/core-js/internals/function-uncurry-this.js
  var require_function_uncurry_this = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this.js": function(exports, module) {
      "use strict";
      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var call = FunctionPrototype.call;
      var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
      module.exports = NATIVE_BIND ? uncurryThisWithBind : function(fn) {
        return function() {
          return call.apply(fn, arguments);
        };
      };
    }
  });

  // node_modules/core-js/internals/classof-raw.js
  var require_classof_raw = __commonJS({
    "node_modules/core-js/internals/classof-raw.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toString = uncurryThis({}.toString);
      var stringSlice = uncurryThis("".slice);
      module.exports = function(it) {
        return stringSlice(toString(it), 8, -1);
      };
    }
  });

  // node_modules/core-js/internals/indexed-object.js
  var require_indexed_object = __commonJS({
    "node_modules/core-js/internals/indexed-object.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var classof = require_classof_raw();
      var $Object = Object;
      var split = uncurryThis("".split);
      module.exports = fails(function() {
        return !$Object("z").propertyIsEnumerable(0);
      }) ? function(it) {
        return classof(it) === "String" ? split(it, "") : $Object(it);
      } : $Object;
    }
  });

  // node_modules/core-js/internals/is-null-or-undefined.js
  var require_is_null_or_undefined = __commonJS({
    "node_modules/core-js/internals/is-null-or-undefined.js": function(exports, module) {
      "use strict";
      module.exports = function(it) {
        return it === null || it === void 0;
      };
    }
  });

  // node_modules/core-js/internals/require-object-coercible.js
  var require_require_object_coercible = __commonJS({
    "node_modules/core-js/internals/require-object-coercible.js": function(exports, module) {
      "use strict";
      var isNullOrUndefined = require_is_null_or_undefined();
      var $TypeError = TypeError;
      module.exports = function(it) {
        if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
        return it;
      };
    }
  });

  // node_modules/core-js/internals/to-indexed-object.js
  var require_to_indexed_object = __commonJS({
    "node_modules/core-js/internals/to-indexed-object.js": function(exports, module) {
      "use strict";
      var IndexedObject = require_indexed_object();
      var requireObjectCoercible = require_require_object_coercible();
      module.exports = function(it) {
        return IndexedObject(requireObjectCoercible(it));
      };
    }
  });

  // node_modules/core-js/internals/is-callable.js
  var require_is_callable = __commonJS({
    "node_modules/core-js/internals/is-callable.js": function(exports, module) {
      "use strict";
      var documentAll = typeof document == "object" && document.all;
      module.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function(argument) {
        return typeof argument == "function" || argument === documentAll;
      } : function(argument) {
        return typeof argument == "function";
      };
    }
  });

  // node_modules/core-js/internals/is-object.js
  var require_is_object = __commonJS({
    "node_modules/core-js/internals/is-object.js": function(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      module.exports = function(it) {
        return typeof it == "object" ? it !== null : isCallable(it);
      };
    }
  });

  // node_modules/core-js/internals/get-built-in.js
  var require_get_built_in = __commonJS({
    "node_modules/core-js/internals/get-built-in.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var aFunction = function(argument) {
        return isCallable(argument) ? argument : void 0;
      };
      module.exports = function(namespace, method) {
        return arguments.length < 2 ? aFunction(globalThis2[namespace]) : globalThis2[namespace] && globalThis2[namespace][method];
      };
    }
  });

  // node_modules/core-js/internals/object-is-prototype-of.js
  var require_object_is_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-is-prototype-of.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis({}.isPrototypeOf);
    }
  });

  // node_modules/core-js/internals/environment-user-agent.js
  var require_environment_user_agent = __commonJS({
    "node_modules/core-js/internals/environment-user-agent.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var navigator = globalThis2.navigator;
      var userAgent = navigator && navigator.userAgent;
      module.exports = userAgent ? String(userAgent) : "";
    }
  });

  // node_modules/core-js/internals/environment-v8-version.js
  var require_environment_v8_version = __commonJS({
    "node_modules/core-js/internals/environment-v8-version.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var userAgent = require_environment_user_agent();
      var process2 = globalThis2.process;
      var Deno = globalThis2.Deno;
      var versions = process2 && process2.versions || Deno && Deno.version;
      var v8 = versions && versions.v8;
      var match;
      var version;
      if (v8) {
        match = v8.split(".");
        version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
      }
      if (!version && userAgent) {
        match = userAgent.match(/Edge\/(\d+)/);
        if (!match || match[1] >= 74) {
          match = userAgent.match(/Chrome\/(\d+)/);
          if (match) version = +match[1];
        }
      }
      module.exports = version;
    }
  });

  // node_modules/core-js/internals/symbol-constructor-detection.js
  var require_symbol_constructor_detection = __commonJS({
    "node_modules/core-js/internals/symbol-constructor-detection.js": function(exports, module) {
      "use strict";
      var V8_VERSION = require_environment_v8_version();
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $String = globalThis2.String;
      module.exports = !!Object.getOwnPropertySymbols && !fails(function() {
        var symbol = Symbol("symbol detection");
        return !$String(symbol) || !(Object(symbol) instanceof Symbol) || // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
        !Symbol.sham && V8_VERSION && V8_VERSION < 41;
      });
    }
  });

  // node_modules/core-js/internals/use-symbol-as-uid.js
  var require_use_symbol_as_uid = __commonJS({
    "node_modules/core-js/internals/use-symbol-as-uid.js": function(exports, module) {
      "use strict";
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      module.exports = NATIVE_SYMBOL && !Symbol.sham && typeof Symbol.iterator == "symbol";
    }
  });

  // node_modules/core-js/internals/is-symbol.js
  var require_is_symbol = __commonJS({
    "node_modules/core-js/internals/is-symbol.js": function(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var isPrototypeOf = require_object_is_prototype_of();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var $Object = Object;
      module.exports = USE_SYMBOL_AS_UID ? function(it) {
        return typeof it == "symbol";
      } : function(it) {
        var $Symbol = getBuiltIn("Symbol");
        return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
      };
    }
  });

  // node_modules/core-js/internals/try-to-string.js
  var require_try_to_string = __commonJS({
    "node_modules/core-js/internals/try-to-string.js": function(exports, module) {
      "use strict";
      var $String = String;
      module.exports = function(argument) {
        try {
          return $String(argument);
        } catch (error) {
          return "Object";
        }
      };
    }
  });

  // node_modules/core-js/internals/a-callable.js
  var require_a_callable = __commonJS({
    "node_modules/core-js/internals/a-callable.js": function(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isCallable(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a function");
      };
    }
  });

  // node_modules/core-js/internals/get-method.js
  var require_get_method = __commonJS({
    "node_modules/core-js/internals/get-method.js": function(exports, module) {
      "use strict";
      var aCallable = require_a_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      module.exports = function(V, P) {
        var func = V[P];
        return isNullOrUndefined(func) ? void 0 : aCallable(func);
      };
    }
  });

  // node_modules/core-js/internals/ordinary-to-primitive.js
  var require_ordinary_to_primitive = __commonJS({
    "node_modules/core-js/internals/ordinary-to-primitive.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var $TypeError = TypeError;
      module.exports = function(input, pref) {
        var fn, val;
        if (pref === "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
        if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
        if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
        throw new $TypeError("Can't convert object to primitive value");
      };
    }
  });

  // node_modules/core-js/internals/is-pure.js
  var require_is_pure = __commonJS({
    "node_modules/core-js/internals/is-pure.js": function(exports, module) {
      "use strict";
      module.exports = false;
    }
  });

  // node_modules/core-js/internals/define-global-property.js
  var require_define_global_property = __commonJS({
    "node_modules/core-js/internals/define-global-property.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var defineProperty = Object.defineProperty;
      module.exports = function(key, value) {
        try {
          defineProperty(globalThis2, key, { value: value, configurable: true, writable: true });
        } catch (error) {
          globalThis2[key] = value;
        }
        return value;
      };
    }
  });

  // node_modules/core-js/internals/shared-store.js
  var require_shared_store = __commonJS({
    "node_modules/core-js/internals/shared-store.js": function(exports, module) {
      "use strict";
      var IS_PURE = require_is_pure();
      var globalThis2 = require_global_this();
      var defineGlobalProperty = require_define_global_property();
      var SHARED = "__core-js_shared__";
      var store = module.exports = globalThis2[SHARED] || defineGlobalProperty(SHARED, {});
      (store.versions || (store.versions = [])).push({
        version: "3.51.0",
        mode: IS_PURE ? "pure" : "global",
        copyright: "\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",
        license: "https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",
        source: "https://github.com/zloirock/core-js"
      });
    }
  });

  // node_modules/core-js/internals/shared.js
  var require_shared = __commonJS({
    "node_modules/core-js/internals/shared.js": function(exports, module) {
      "use strict";
      var store = require_shared_store();
      var create = Object.create || Object;
      module.exports = function(key, value) {
        return store[key] || (store[key] = value || create(null));
      };
    }
  });

  // node_modules/core-js/internals/to-object.js
  var require_to_object = __commonJS({
    "node_modules/core-js/internals/to-object.js": function(exports, module) {
      "use strict";
      var requireObjectCoercible = require_require_object_coercible();
      var $Object = Object;
      module.exports = function(argument) {
        return $Object(requireObjectCoercible(argument));
      };
    }
  });

  // node_modules/core-js/internals/has-own-property.js
  var require_has_own_property = __commonJS({
    "node_modules/core-js/internals/has-own-property.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toObject = require_to_object();
      var hasOwnProperty = uncurryThis({}.hasOwnProperty);
      module.exports = Object.hasOwn || function hasOwn(it, key) {
        return hasOwnProperty(toObject(it), key);
      };
    }
  });

  // node_modules/core-js/internals/uid.js
  var require_uid = __commonJS({
    "node_modules/core-js/internals/uid.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var id = 0;
      var postfix = Math.random();
      var toString = uncurryThis(1.1.toString);
      module.exports = function(key) {
        return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
      };
    }
  });

  // node_modules/core-js/internals/well-known-symbol.js
  var require_well_known_symbol = __commonJS({
    "node_modules/core-js/internals/well-known-symbol.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var shared = require_shared();
      var hasOwn = require_has_own_property();
      var uid = require_uid();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var Symbol2 = globalThis2.Symbol;
      var WellKnownSymbolsStore = shared("wks");
      var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2["for"] || Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
      module.exports = function(name) {
        if (!hasOwn(WellKnownSymbolsStore, name)) {
          WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol2, name) ? Symbol2[name] : createWellKnownSymbol("Symbol." + name);
        }
        return WellKnownSymbolsStore[name];
      };
    }
  });

  // node_modules/core-js/internals/to-primitive.js
  var require_to_primitive = __commonJS({
    "node_modules/core-js/internals/to-primitive.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var isObject = require_is_object();
      var isSymbol = require_is_symbol();
      var getMethod = require_get_method();
      var ordinaryToPrimitive = require_ordinary_to_primitive();
      var wellKnownSymbol = require_well_known_symbol();
      var $TypeError = TypeError;
      var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
      module.exports = function(input, pref) {
        if (!isObject(input) || isSymbol(input)) return input;
        var exoticToPrim = getMethod(input, TO_PRIMITIVE);
        var result;
        if (exoticToPrim) {
          if (pref === void 0) pref = "default";
          result = call(exoticToPrim, input, pref);
          if (!isObject(result) || isSymbol(result)) return result;
          throw new $TypeError("Can't convert object to primitive value");
        }
        if (pref === void 0) pref = "number";
        return ordinaryToPrimitive(input, pref);
      };
    }
  });

  // node_modules/core-js/internals/to-property-key.js
  var require_to_property_key = __commonJS({
    "node_modules/core-js/internals/to-property-key.js": function(exports, module) {
      "use strict";
      var toPrimitive = require_to_primitive();
      var isSymbol = require_is_symbol();
      module.exports = function(argument) {
        var key = toPrimitive(argument, "string");
        return isSymbol(key) ? key : key + "";
      };
    }
  });

  // node_modules/core-js/internals/document-create-element.js
  var require_document_create_element = __commonJS({
    "node_modules/core-js/internals/document-create-element.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var document2 = globalThis2.document;
      var EXISTS = isObject(document2) && isObject(document2.createElement);
      module.exports = function(it) {
        return EXISTS ? document2.createElement(it) : {};
      };
    }
  });

  // node_modules/core-js/internals/ie8-dom-define.js
  var require_ie8_dom_define = __commonJS({
    "node_modules/core-js/internals/ie8-dom-define.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var createElement = require_document_create_element();
      module.exports = !DESCRIPTORS && !fails(function() {
        return Object.defineProperty(createElement("div"), "a", {
          get: function() {
            return 7;
          }
        }).a !== 7;
      });
    }
  });

  // node_modules/core-js/internals/object-get-own-property-descriptor.js
  var require_object_get_own_property_descriptor = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-descriptor.js": function(exports) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var call = require_function_call();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var createPropertyDescriptor = require_create_property_descriptor();
      var toIndexedObject = require_to_indexed_object();
      var toPropertyKey = require_to_property_key();
      var hasOwn = require_has_own_property();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
        O = toIndexedObject(O);
        P = toPropertyKey(P);
        if (IE8_DOM_DEFINE) try {
          return $getOwnPropertyDescriptor(O, P);
        } catch (error) {
        }
        if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
      };
    }
  });

  // node_modules/core-js/internals/v8-prototype-define-bug.js
  var require_v8_prototype_define_bug = __commonJS({
    "node_modules/core-js/internals/v8-prototype-define-bug.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      module.exports = DESCRIPTORS && fails(function() {
        return Object.defineProperty(function() {
        }, "prototype", {
          value: 42,
          writable: false
        }).prototype !== 42;
      });
    }
  });

  // node_modules/core-js/internals/an-object.js
  var require_an_object = __commonJS({
    "node_modules/core-js/internals/an-object.js": function(exports, module) {
      "use strict";
      var isObject = require_is_object();
      var $String = String;
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isObject(argument)) return argument;
        throw new $TypeError($String(argument) + " is not an object");
      };
    }
  });

  // node_modules/core-js/internals/object-define-property.js
  var require_object_define_property = __commonJS({
    "node_modules/core-js/internals/object-define-property.js": function(exports) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var anObject = require_an_object();
      var toPropertyKey = require_to_property_key();
      var $TypeError = TypeError;
      var $defineProperty = Object.defineProperty;
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var ENUMERABLE = "enumerable";
      var CONFIGURABLE = "configurable";
      var WRITABLE = "writable";
      exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPropertyKey(P);
        anObject(Attributes);
        if (typeof O === "function" && P === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
          var current = $getOwnPropertyDescriptor(O, P);
          if (current && current[WRITABLE]) {
            O[P] = Attributes.value;
            Attributes = {
              configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
              enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
              writable: false
            };
          }
        }
        return $defineProperty(O, P, Attributes);
      } : $defineProperty : function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPropertyKey(P);
        anObject(Attributes);
        if (IE8_DOM_DEFINE) try {
          return $defineProperty(O, P, Attributes);
        } catch (error) {
        }
        if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
        if ("value" in Attributes) O[P] = Attributes.value;
        return O;
      };
    }
  });

  // node_modules/core-js/internals/create-non-enumerable-property.js
  var require_create_non_enumerable_property = __commonJS({
    "node_modules/core-js/internals/create-non-enumerable-property.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = DESCRIPTORS ? function(object, key, value) {
        return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
      } : function(object, key, value) {
        object[key] = value;
        return object;
      };
    }
  });

  // node_modules/core-js/internals/function-name.js
  var require_function_name = __commonJS({
    "node_modules/core-js/internals/function-name.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var hasOwn = require_has_own_property();
      var FunctionPrototype = Function.prototype;
      var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
      var EXISTS = hasOwn(FunctionPrototype, "name");
      var PROPER = EXISTS && function something() {
      }.name === "something";
      var CONFIGURABLE = EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, "name").configurable);
      module.exports = {
        EXISTS: EXISTS,
        PROPER: PROPER,
        CONFIGURABLE: CONFIGURABLE
      };
    }
  });

  // node_modules/core-js/internals/inspect-source.js
  var require_inspect_source = __commonJS({
    "node_modules/core-js/internals/inspect-source.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var isCallable = require_is_callable();
      var store = require_shared_store();
      var functionToString = uncurryThis(Function.toString);
      if (!isCallable(store.inspectSource)) {
        store.inspectSource = function(it) {
          return functionToString(it);
        };
      }
      module.exports = store.inspectSource;
    }
  });

  // node_modules/core-js/internals/weak-map-basic-detection.js
  var require_weak_map_basic_detection = __commonJS({
    "node_modules/core-js/internals/weak-map-basic-detection.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var WeakMap2 = globalThis2.WeakMap;
      module.exports = isCallable(WeakMap2) && /native code/.test(String(WeakMap2));
    }
  });

  // node_modules/core-js/internals/shared-key.js
  var require_shared_key = __commonJS({
    "node_modules/core-js/internals/shared-key.js": function(exports, module) {
      "use strict";
      var shared = require_shared();
      var uid = require_uid();
      var keys = shared("keys");
      module.exports = function(key) {
        return keys[key] || (keys[key] = uid(key));
      };
    }
  });

  // node_modules/core-js/internals/hidden-keys.js
  var require_hidden_keys = __commonJS({
    "node_modules/core-js/internals/hidden-keys.js": function(exports, module) {
      "use strict";
      module.exports = {};
    }
  });

  // node_modules/core-js/internals/internal-state.js
  var require_internal_state = __commonJS({
    "node_modules/core-js/internals/internal-state.js": function(exports, module) {
      "use strict";
      var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var hasOwn = require_has_own_property();
      var shared = require_shared_store();
      var sharedKey = require_shared_key();
      var hiddenKeys = require_hidden_keys();
      var OBJECT_ALREADY_INITIALIZED = "Object already initialized";
      var TypeError2 = globalThis2.TypeError;
      var WeakMap2 = globalThis2.WeakMap;
      var set;
      var get;
      var has;
      var enforce = function(it) {
        return has(it) ? get(it) : set(it, {});
      };
      var getterFor = function(TYPE) {
        return function(it) {
          var state;
          if (!isObject(it) || (state = get(it)).type !== TYPE) {
            throw new TypeError2("Incompatible receiver, " + TYPE + " required");
          }
          return state;
        };
      };
      if (NATIVE_WEAK_MAP || shared.state) {
        store = shared.state || (shared.state = new WeakMap2());
        store.get = store.get;
        store.has = store.has;
        store.set = store.set;
        set = function(it, metadata) {
          if (store.has(it)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          store.set(it, metadata);
          return metadata;
        };
        get = function(it) {
          return store.get(it) || {};
        };
        has = function(it) {
          return store.has(it);
        };
      } else {
        STATE = sharedKey("state");
        hiddenKeys[STATE] = true;
        set = function(it, metadata) {
          if (hasOwn(it, STATE)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          createNonEnumerableProperty(it, STATE, metadata);
          return metadata;
        };
        get = function(it) {
          return hasOwn(it, STATE) ? it[STATE] : {};
        };
        has = function(it) {
          return hasOwn(it, STATE);
        };
      }
      var store;
      var STATE;
      module.exports = {
        set: set,
        get: get,
        has: has,
        enforce: enforce,
        getterFor: getterFor
      };
    }
  });

  // node_modules/core-js/internals/make-built-in.js
  var require_make_built_in = __commonJS({
    "node_modules/core-js/internals/make-built-in.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var DESCRIPTORS = require_descriptors();
      var CONFIGURABLE_FUNCTION_NAME = require_function_name().CONFIGURABLE;
      var inspectSource = require_inspect_source();
      var InternalStateModule = require_internal_state();
      var enforceInternalState = InternalStateModule.enforce;
      var getInternalState = InternalStateModule.get;
      var $String = String;
      var defineProperty = Object.defineProperty;
      var stringSlice = uncurryThis("".slice);
      var replace = uncurryThis("".replace);
      var join = uncurryThis([].join);
      var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function() {
        return defineProperty(function() {
        }, "length", { value: 8 }).length !== 8;
      });
      var TEMPLATE = String(String).split("String");
      var makeBuiltIn = module.exports = function(value, name, options) {
        if (stringSlice($String(name), 0, 7) === "Symbol(") {
          name = "[" + replace($String(name), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
        }
        if (options && options.getter) name = "get " + name;
        if (options && options.setter) name = "set " + name;
        if (!hasOwn(value, "name") || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
          if (DESCRIPTORS) defineProperty(value, "name", { value: name, configurable: true });
          else value.name = name;
        }
        if (CONFIGURABLE_LENGTH && options && hasOwn(options, "arity") && value.length !== options.arity) {
          defineProperty(value, "length", { value: options.arity });
        }
        try {
          if (options && hasOwn(options, "constructor") && options.constructor) {
            if (DESCRIPTORS) defineProperty(value, "prototype", { writable: false });
          } else if (value.prototype) value.prototype = void 0;
        } catch (error) {
        }
        var state = enforceInternalState(value);
        if (!hasOwn(state, "source")) {
          state.source = join(TEMPLATE, typeof name == "string" ? name : "");
        }
        return value;
      };
      Function.prototype.toString = makeBuiltIn(function toString() {
        return isCallable(this) && getInternalState(this).source || inspectSource(this);
      }, "toString");
    }
  });

  // node_modules/core-js/internals/define-built-in.js
  var require_define_built_in = __commonJS({
    "node_modules/core-js/internals/define-built-in.js": function(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      var definePropertyModule = require_object_define_property();
      var makeBuiltIn = require_make_built_in();
      var defineGlobalProperty = require_define_global_property();
      module.exports = function(O, key, value, options) {
        if (!options) options = {};
        var simple = options.enumerable;
        var name = options.name !== void 0 ? options.name : key;
        if (isCallable(value)) makeBuiltIn(value, name, options);
        if (options.global) {
          if (simple) O[key] = value;
          else defineGlobalProperty(key, value);
        } else {
          try {
            if (!options.unsafe) delete O[key];
            else if (O[key]) simple = true;
          } catch (error) {
          }
          if (simple) O[key] = value;
          else definePropertyModule.f(O, key, {
            value: value,
            enumerable: false,
            configurable: !options.nonConfigurable,
            writable: !options.nonWritable
          });
        }
        return O;
      };
    }
  });

  // node_modules/core-js/internals/math-trunc.js
  var require_math_trunc = __commonJS({
    "node_modules/core-js/internals/math-trunc.js": function(exports, module) {
      "use strict";
      var ceil = Math.ceil;
      var floor = Math.floor;
      module.exports = Math.trunc || function trunc(x) {
        var n = +x;
        return (n > 0 ? floor : ceil)(n);
      };
    }
  });

  // node_modules/core-js/internals/to-integer-or-infinity.js
  var require_to_integer_or_infinity = __commonJS({
    "node_modules/core-js/internals/to-integer-or-infinity.js": function(exports, module) {
      "use strict";
      var trunc = require_math_trunc();
      module.exports = function(argument) {
        var number = +argument;
        return number !== number || number === 0 ? 0 : trunc(number);
      };
    }
  });

  // node_modules/core-js/internals/to-absolute-index.js
  var require_to_absolute_index = __commonJS({
    "node_modules/core-js/internals/to-absolute-index.js": function(exports, module) {
      "use strict";
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var max = Math.max;
      var min = Math.min;
      module.exports = function(index, length) {
        var integer = toIntegerOrInfinity(index);
        return integer < 0 ? max(integer + length, 0) : min(integer, length);
      };
    }
  });

  // node_modules/core-js/internals/to-length.js
  var require_to_length = __commonJS({
    "node_modules/core-js/internals/to-length.js": function(exports, module) {
      "use strict";
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var min = Math.min;
      module.exports = function(argument) {
        var len = toIntegerOrInfinity(argument);
        return len > 0 ? min(len, 9007199254740991) : 0;
      };
    }
  });

  // node_modules/core-js/internals/length-of-array-like.js
  var require_length_of_array_like = __commonJS({
    "node_modules/core-js/internals/length-of-array-like.js": function(exports, module) {
      "use strict";
      var toLength = require_to_length();
      module.exports = function(obj) {
        return toLength(obj.length);
      };
    }
  });

  // node_modules/core-js/internals/array-includes.js
  var require_array_includes = __commonJS({
    "node_modules/core-js/internals/array-includes.js": function(exports, module) {
      "use strict";
      var toIndexedObject = require_to_indexed_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var lengthOfArrayLike = require_length_of_array_like();
      var createMethod = function(IS_INCLUDES) {
        return function($this, el, fromIndex) {
          var O = toIndexedObject($this);
          var length = lengthOfArrayLike(O);
          if (length === 0) return !IS_INCLUDES && -1;
          var index = toAbsoluteIndex(fromIndex, length);
          var value;
          if (IS_INCLUDES && el !== el) while (length > index) {
            value = O[index++];
            if (value !== value) return true;
          }
          else for (; length > index; index++) {
            if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
          }
          return !IS_INCLUDES && -1;
        };
      };
      module.exports = {
        // `Array.prototype.includes` method
        // https://tc39.es/ecma262/#sec-array.prototype.includes
        includes: createMethod(true),
        // `Array.prototype.indexOf` method
        // https://tc39.es/ecma262/#sec-array.prototype.indexof
        indexOf: createMethod(false)
      };
    }
  });

  // node_modules/core-js/internals/object-keys-internal.js
  var require_object_keys_internal = __commonJS({
    "node_modules/core-js/internals/object-keys-internal.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var toIndexedObject = require_to_indexed_object();
      var indexOf = require_array_includes().indexOf;
      var hiddenKeys = require_hidden_keys();
      var push = uncurryThis([].push);
      module.exports = function(object, names) {
        var O = toIndexedObject(object);
        var i = 0;
        var result = [];
        var key;
        for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
        while (names.length > i) if (hasOwn(O, key = names[i++])) {
          ~indexOf(result, key) || push(result, key);
        }
        return result;
      };
    }
  });

  // node_modules/core-js/internals/enum-bug-keys.js
  var require_enum_bug_keys = __commonJS({
    "node_modules/core-js/internals/enum-bug-keys.js": function(exports, module) {
      "use strict";
      module.exports = [
        "constructor",
        "hasOwnProperty",
        "isPrototypeOf",
        "propertyIsEnumerable",
        "toLocaleString",
        "toString",
        "valueOf"
      ];
    }
  });

  // node_modules/core-js/internals/object-get-own-property-names.js
  var require_object_get_own_property_names = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names.js": function(exports) {
      "use strict";
      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = enumBugKeys.concat("length", "prototype");
      exports.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
        return internalObjectKeys(O, hiddenKeys);
      };
    }
  });

  // node_modules/core-js/internals/object-get-own-property-symbols.js
  var require_object_get_own_property_symbols = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-symbols.js": function(exports) {
      "use strict";
      exports.f = Object.getOwnPropertySymbols;
    }
  });

  // node_modules/core-js/internals/own-keys.js
  var require_own_keys = __commonJS({
    "node_modules/core-js/internals/own-keys.js": function(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var uncurryThis = require_function_uncurry_this();
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var anObject = require_an_object();
      var concat = uncurryThis([].concat);
      module.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys(it) {
        var keys = getOwnPropertyNamesModule.f(anObject(it));
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
      };
    }
  });

  // node_modules/core-js/internals/copy-constructor-properties.js
  var require_copy_constructor_properties = __commonJS({
    "node_modules/core-js/internals/copy-constructor-properties.js": function(exports, module) {
      "use strict";
      var hasOwn = require_has_own_property();
      var ownKeys = require_own_keys();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var definePropertyModule = require_object_define_property();
      module.exports = function(target, source, exceptions) {
        var keys = ownKeys(source);
        var defineProperty = definePropertyModule.f;
        var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
            defineProperty(target, key, getOwnPropertyDescriptor(source, key));
          }
        }
      };
    }
  });

  // node_modules/core-js/internals/is-forced.js
  var require_is_forced = __commonJS({
    "node_modules/core-js/internals/is-forced.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var isCallable = require_is_callable();
      var replacement = /#|\.prototype\./;
      var isForced = function(feature, detection) {
        var value = data[normalize(feature)];
        return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
      };
      var normalize = isForced.normalize = function(string) {
        return String(string).replace(replacement, ".").toLowerCase();
      };
      var data = isForced.data = {};
      var NATIVE = isForced.NATIVE = "N";
      var POLYFILL = isForced.POLYFILL = "P";
      module.exports = isForced;
    }
  });

  // node_modules/core-js/internals/export.js
  var require_export = __commonJS({
    "node_modules/core-js/internals/export.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var defineGlobalProperty = require_define_global_property();
      var copyConstructorProperties = require_copy_constructor_properties();
      var isForced = require_is_forced();
      module.exports = function(options, source) {
        var TARGET = options.target;
        var GLOBAL = options.global;
        var STATIC = options.stat;
        var FORCED, target, key, targetProperty, sourceProperty, descriptor;
        if (GLOBAL) {
          target = globalThis2;
        } else if (STATIC) {
          target = globalThis2[TARGET] || defineGlobalProperty(TARGET, {});
        } else {
          target = globalThis2[TARGET] && globalThis2[TARGET].prototype;
        }
        if (target) for (key in source) {
          sourceProperty = source[key];
          if (options.dontCallGetSet) {
            descriptor = getOwnPropertyDescriptor(target, key);
            targetProperty = descriptor && descriptor.value;
          } else targetProperty = target[key];
          FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
          if (!FORCED && targetProperty !== void 0) {
            if (typeof sourceProperty == typeof targetProperty) continue;
            copyConstructorProperties(sourceProperty, targetProperty);
          }
          if (options.sham || targetProperty && targetProperty.sham) {
            createNonEnumerableProperty(sourceProperty, "sham", true);
          }
          defineBuiltIn(target, key, sourceProperty, options);
        }
      };
    }
  });

  // node_modules/core-js/internals/to-string-tag-support.js
  var require_to_string_tag_support = __commonJS({
    "node_modules/core-js/internals/to-string-tag-support.js": function(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var test = {};
      test[TO_STRING_TAG] = "z";
      module.exports = String(test) === "[object z]";
    }
  });

  // node_modules/core-js/internals/classof.js
  var require_classof = __commonJS({
    "node_modules/core-js/internals/classof.js": function(exports, module) {
      "use strict";
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var isCallable = require_is_callable();
      var classofRaw = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var $Object = Object;
      var CORRECT_ARGUMENTS = classofRaw(/* @__PURE__ */ function() {
        return arguments;
      }()) === "Arguments";
      var tryGet = function(it, key) {
        try {
          return it[key];
        } catch (error) {
        }
      };
      module.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
        var O, tag, result;
        return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
      };
    }
  });

  // node_modules/core-js/internals/to-string.js
  var require_to_string = __commonJS({
    "node_modules/core-js/internals/to-string.js": function(exports, module) {
      "use strict";
      var classof = require_classof();
      var $String = String;
      module.exports = function(argument) {
        if (classof(argument) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
        return $String(argument);
      };
    }
  });

  // node_modules/core-js/internals/object-keys.js
  var require_object_keys = __commonJS({
    "node_modules/core-js/internals/object-keys.js": function(exports, module) {
      "use strict";
      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      module.exports = Object.keys || function keys(O) {
        return internalObjectKeys(O, enumBugKeys);
      };
    }
  });

  // node_modules/core-js/internals/object-define-properties.js
  var require_object_define_properties = __commonJS({
    "node_modules/core-js/internals/object-define-properties.js": function(exports) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var definePropertyModule = require_object_define_property();
      var anObject = require_an_object();
      var toIndexedObject = require_to_indexed_object();
      var objectKeys = require_object_keys();
      exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
        anObject(O);
        var props = toIndexedObject(Properties);
        var keys = objectKeys(Properties);
        var length = keys.length;
        var index = 0;
        var key;
        while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
        return O;
      };
    }
  });

  // node_modules/core-js/internals/html.js
  var require_html = __commonJS({
    "node_modules/core-js/internals/html.js": function(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      module.exports = getBuiltIn("document", "documentElement");
    }
  });

  // node_modules/core-js/internals/object-create.js
  var require_object_create = __commonJS({
    "node_modules/core-js/internals/object-create.js": function(exports, module) {
      "use strict";
      var anObject = require_an_object();
      var definePropertiesModule = require_object_define_properties();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = require_hidden_keys();
      var html = require_html();
      var documentCreateElement = require_document_create_element();
      var sharedKey = require_shared_key();
      var GT = ">";
      var LT = "<";
      var PROTOTYPE = "prototype";
      var SCRIPT = "script";
      var IE_PROTO = sharedKey("IE_PROTO");
      var EmptyConstructor = function() {
      };
      var scriptTag = function(content) {
        return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
      };
      var NullProtoObjectViaActiveX = function(activeXDocument2) {
        activeXDocument2.write(scriptTag(""));
        activeXDocument2.close();
        var temp = activeXDocument2.parentWindow.Object;
        activeXDocument2 = null;
        return temp;
      };
      var NullProtoObjectViaIFrame = function() {
        var iframe = documentCreateElement("iframe");
        var JS = "java" + SCRIPT + ":";
        var iframeDocument;
        iframe.style.display = "none";
        html.appendChild(iframe);
        iframe.src = String(JS);
        iframeDocument = iframe.contentWindow.document;
        iframeDocument.open();
        iframeDocument.write(scriptTag("document.F=Object"));
        iframeDocument.close();
        return iframeDocument.F;
      };
      var activeXDocument;
      var NullProtoObject = function() {
        try {
          activeXDocument = new ActiveXObject("htmlfile");
        } catch (error) {
        }
        NullProtoObject = typeof document != "undefined" ? document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame() : NullProtoObjectViaActiveX(activeXDocument);
        var length = enumBugKeys.length;
        while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
        return NullProtoObject();
      };
      hiddenKeys[IE_PROTO] = true;
      module.exports = Object.create || function create(O, Properties) {
        var result;
        if (O !== null) {
          EmptyConstructor[PROTOTYPE] = anObject(O);
          result = new EmptyConstructor();
          EmptyConstructor[PROTOTYPE] = null;
          result[IE_PROTO] = O;
        } else result = NullProtoObject();
        return Properties === void 0 ? result : definePropertiesModule.f(result, Properties);
      };
    }
  });

  // node_modules/core-js/internals/array-slice.js
  var require_array_slice = __commonJS({
    "node_modules/core-js/internals/array-slice.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis([].slice);
    }
  });

  // node_modules/core-js/internals/object-get-own-property-names-external.js
  var require_object_get_own_property_names_external = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names-external.js": function(exports, module) {
      "use strict";
      var classof = require_classof_raw();
      var toIndexedObject = require_to_indexed_object();
      var $getOwnPropertyNames = require_object_get_own_property_names().f;
      var arraySlice = require_array_slice();
      var windowNames = typeof window == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
      var getWindowNames = function(it) {
        try {
          return $getOwnPropertyNames(it);
        } catch (error) {
          return arraySlice(windowNames);
        }
      };
      module.exports.f = function getOwnPropertyNames(it) {
        return windowNames && classof(it) === "Window" ? getWindowNames(it) : $getOwnPropertyNames(toIndexedObject(it));
      };
    }
  });

  // node_modules/core-js/internals/define-built-in-accessor.js
  var require_define_built_in_accessor = __commonJS({
    "node_modules/core-js/internals/define-built-in-accessor.js": function(exports, module) {
      "use strict";
      var makeBuiltIn = require_make_built_in();
      var defineProperty = require_object_define_property();
      module.exports = function(target, name, descriptor) {
        if (descriptor.get) makeBuiltIn(descriptor.get, name, { getter: true });
        if (descriptor.set) makeBuiltIn(descriptor.set, name, { setter: true });
        return defineProperty.f(target, name, descriptor);
      };
    }
  });

  // node_modules/core-js/internals/well-known-symbol-wrapped.js
  var require_well_known_symbol_wrapped = __commonJS({
    "node_modules/core-js/internals/well-known-symbol-wrapped.js": function(exports) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      exports.f = wellKnownSymbol;
    }
  });

  // node_modules/core-js/internals/path.js
  var require_path = __commonJS({
    "node_modules/core-js/internals/path.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      module.exports = globalThis2;
    }
  });

  // node_modules/core-js/internals/well-known-symbol-define.js
  var require_well_known_symbol_define = __commonJS({
    "node_modules/core-js/internals/well-known-symbol-define.js": function(exports, module) {
      "use strict";
      var path = require_path();
      var hasOwn = require_has_own_property();
      var wrappedWellKnownSymbolModule = require_well_known_symbol_wrapped();
      var defineProperty = require_object_define_property().f;
      module.exports = function(NAME) {
        var Symbol2 = path.Symbol || (path.Symbol = {});
        if (!hasOwn(Symbol2, NAME)) defineProperty(Symbol2, NAME, {
          value: wrappedWellKnownSymbolModule.f(NAME)
        });
      };
    }
  });

  // node_modules/core-js/internals/symbol-define-to-primitive.js
  var require_symbol_define_to_primitive = __commonJS({
    "node_modules/core-js/internals/symbol-define-to-primitive.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var getBuiltIn = require_get_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var defineBuiltIn = require_define_built_in();
      module.exports = function() {
        var Symbol2 = getBuiltIn("Symbol");
        var SymbolPrototype = Symbol2 && Symbol2.prototype;
        var valueOf = SymbolPrototype && SymbolPrototype.valueOf;
        var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
        if (SymbolPrototype && !SymbolPrototype[TO_PRIMITIVE]) {
          defineBuiltIn(SymbolPrototype, TO_PRIMITIVE, function(hint) {
            return call(valueOf, this);
          }, { arity: 1 });
        }
      };
    }
  });

  // node_modules/core-js/internals/set-to-string-tag.js
  var require_set_to_string_tag = __commonJS({
    "node_modules/core-js/internals/set-to-string-tag.js": function(exports, module) {
      "use strict";
      var defineProperty = require_object_define_property().f;
      var hasOwn = require_has_own_property();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      module.exports = function(target, TAG, STATIC) {
        if (target && !STATIC) target = target.prototype;
        if (target && !hasOwn(target, TO_STRING_TAG)) {
          defineProperty(target, TO_STRING_TAG, { configurable: true, value: TAG });
        }
      };
    }
  });

  // node_modules/core-js/internals/function-uncurry-this-clause.js
  var require_function_uncurry_this_clause = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-clause.js": function(exports, module) {
      "use strict";
      var classofRaw = require_classof_raw();
      var uncurryThis = require_function_uncurry_this();
      module.exports = function(fn) {
        if (classofRaw(fn) === "Function") return uncurryThis(fn);
      };
    }
  });

  // node_modules/core-js/internals/function-bind-context.js
  var require_function_bind_context = __commonJS({
    "node_modules/core-js/internals/function-bind-context.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this_clause();
      var aCallable = require_a_callable();
      var NATIVE_BIND = require_function_bind_native();
      var bind = uncurryThis(uncurryThis.bind);
      module.exports = function(fn, that) {
        aCallable(fn);
        return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function() {
          return fn.apply(that, arguments);
        };
      };
    }
  });

  // node_modules/core-js/internals/is-array.js
  var require_is_array = __commonJS({
    "node_modules/core-js/internals/is-array.js": function(exports, module) {
      "use strict";
      var classof = require_classof_raw();
      module.exports = Array.isArray || function isArray(argument) {
        return classof(argument) === "Array";
      };
    }
  });

  // node_modules/core-js/internals/is-constructor.js
  var require_is_constructor = __commonJS({
    "node_modules/core-js/internals/is-constructor.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var classof = require_classof();
      var getBuiltIn = require_get_built_in();
      var inspectSource = require_inspect_source();
      var noop = function() {
      };
      var construct = getBuiltIn("Reflect", "construct");
      var constructorRegExp = /^\s*(?:class|function)\b/;
      var exec = uncurryThis(constructorRegExp.exec);
      var INCORRECT_TO_STRING = !constructorRegExp.test(noop);
      var isConstructorModern = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        try {
          construct(noop, [], argument);
          return true;
        } catch (error) {
          return false;
        }
      };
      var isConstructorLegacy = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        switch (classof(argument)) {
          case "AsyncFunction":
          case "GeneratorFunction":
          case "AsyncGeneratorFunction":
            return false;
        }
        try {
          return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
        } catch (error) {
          return true;
        }
      };
      isConstructorLegacy.sham = true;
      module.exports = !construct || fails(function() {
        var called;
        return isConstructorModern(isConstructorModern.call) || !isConstructorModern(Object) || !isConstructorModern(function() {
          called = true;
        }) || called;
      }) ? isConstructorLegacy : isConstructorModern;
    }
  });

  // node_modules/core-js/internals/array-species-constructor.js
  var require_array_species_constructor = __commonJS({
    "node_modules/core-js/internals/array-species-constructor.js": function(exports, module) {
      "use strict";
      var isArray = require_is_array();
      var isConstructor = require_is_constructor();
      var isObject = require_is_object();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      var $Array = Array;
      module.exports = function(originalArray) {
        var C;
        if (isArray(originalArray)) {
          C = originalArray.constructor;
          if (isConstructor(C) && (C === $Array || isArray(C.prototype))) C = void 0;
          else if (isObject(C)) {
            C = C[SPECIES];
            if (C === null) C = void 0;
          }
        }
        return C === void 0 ? $Array : C;
      };
    }
  });

  // node_modules/core-js/internals/array-species-create.js
  var require_array_species_create = __commonJS({
    "node_modules/core-js/internals/array-species-create.js": function(exports, module) {
      "use strict";
      var arraySpeciesConstructor = require_array_species_constructor();
      module.exports = function(originalArray, length) {
        return new (arraySpeciesConstructor(originalArray))(length === 0 ? 0 : length);
      };
    }
  });

  // node_modules/core-js/internals/create-property.js
  var require_create_property = __commonJS({
    "node_modules/core-js/internals/create-property.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = function(object, key, value) {
        if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
        else object[key] = value;
      };
    }
  });

  // node_modules/core-js/internals/array-iteration.js
  var require_array_iteration = __commonJS({
    "node_modules/core-js/internals/array-iteration.js": function(exports, module) {
      "use strict";
      var bind = require_function_bind_context();
      var IndexedObject = require_indexed_object();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var arraySpeciesCreate = require_array_species_create();
      var createProperty = require_create_property();
      var createMethod = function(TYPE) {
        var IS_MAP = TYPE === 1;
        var IS_FILTER = TYPE === 2;
        var IS_SOME = TYPE === 3;
        var IS_EVERY = TYPE === 4;
        var IS_FIND_INDEX = TYPE === 6;
        var IS_FILTER_REJECT = TYPE === 7;
        var NO_HOLES = TYPE === 5 || IS_FIND_INDEX;
        return function($this, callbackfn, that) {
          var O = toObject($this);
          var self2 = IndexedObject(O);
          var length = lengthOfArrayLike(self2);
          var boundFunction = bind(callbackfn, that);
          var index = 0;
          var resIndex = 0;
          var target = IS_MAP ? arraySpeciesCreate($this, length) : IS_FILTER || IS_FILTER_REJECT ? arraySpeciesCreate($this, 0) : void 0;
          var value, result;
          for (; length > index; index++) if (NO_HOLES || index in self2) {
            value = self2[index];
            result = boundFunction(value, index, O);
            if (TYPE) {
              if (IS_MAP) createProperty(target, index, result);
              else if (result) switch (TYPE) {
                case 3:
                  return true;
                // some
                case 5:
                  return value;
                // find
                case 6:
                  return index;
                // findIndex
                case 2:
                  createProperty(target, resIndex++, value);
              }
              else switch (TYPE) {
                case 4:
                  return false;
                // every
                case 7:
                  createProperty(target, resIndex++, value);
              }
            }
          }
          return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
        };
      };
      module.exports = {
        // `Array.prototype.forEach` method
        // https://tc39.es/ecma262/#sec-array.prototype.foreach
        forEach: createMethod(0),
        // `Array.prototype.map` method
        // https://tc39.es/ecma262/#sec-array.prototype.map
        map: createMethod(1),
        // `Array.prototype.filter` method
        // https://tc39.es/ecma262/#sec-array.prototype.filter
        filter: createMethod(2),
        // `Array.prototype.some` method
        // https://tc39.es/ecma262/#sec-array.prototype.some
        some: createMethod(3),
        // `Array.prototype.every` method
        // https://tc39.es/ecma262/#sec-array.prototype.every
        every: createMethod(4),
        // `Array.prototype.find` method
        // https://tc39.es/ecma262/#sec-array.prototype.find
        find: createMethod(5),
        // `Array.prototype.findIndex` method
        // https://tc39.es/ecma262/#sec-array.prototype.findIndex
        findIndex: createMethod(6),
        // `Array.prototype.filterReject` method
        // https://github.com/tc39/proposal-array-filtering
        filterReject: createMethod(7)
      };
    }
  });

  // node_modules/core-js/modules/es.symbol.constructor.js
  var require_es_symbol_constructor = __commonJS({
    "node_modules/core-js/modules/es.symbol.constructor.js": function() {
      "use strict";
      var $ = require_export();
      var globalThis2 = require_global_this();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var IS_PURE = require_is_pure();
      var DESCRIPTORS = require_descriptors();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var fails = require_fails();
      var hasOwn = require_has_own_property();
      var isPrototypeOf = require_object_is_prototype_of();
      var anObject = require_an_object();
      var toIndexedObject = require_to_indexed_object();
      var toPropertyKey = require_to_property_key();
      var $toString = require_to_string();
      var createPropertyDescriptor = require_create_property_descriptor();
      var nativeObjectCreate = require_object_create();
      var objectKeys = require_object_keys();
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertyNamesExternal = require_object_get_own_property_names_external();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var definePropertyModule = require_object_define_property();
      var definePropertiesModule = require_object_define_properties();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var defineBuiltIn = require_define_built_in();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var shared = require_shared();
      var sharedKey = require_shared_key();
      var hiddenKeys = require_hidden_keys();
      var uid = require_uid();
      var wellKnownSymbol = require_well_known_symbol();
      var wrappedWellKnownSymbolModule = require_well_known_symbol_wrapped();
      var defineWellKnownSymbol = require_well_known_symbol_define();
      var defineSymbolToPrimitive = require_symbol_define_to_primitive();
      var setToStringTag = require_set_to_string_tag();
      var InternalStateModule = require_internal_state();
      var $forEach = require_array_iteration().forEach;
      var HIDDEN = sharedKey("hidden");
      var SYMBOL = "Symbol";
      var PROTOTYPE = "prototype";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(SYMBOL);
      var ObjectPrototype = Object[PROTOTYPE];
      var $Symbol = globalThis2.Symbol;
      var SymbolPrototype = $Symbol && $Symbol[PROTOTYPE];
      var RangeError2 = globalThis2.RangeError;
      var TypeError2 = globalThis2.TypeError;
      var QObject = globalThis2.QObject;
      var nativeGetOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
      var nativeDefineProperty = definePropertyModule.f;
      var nativeGetOwnPropertyNames = getOwnPropertyNamesExternal.f;
      var nativePropertyIsEnumerable = propertyIsEnumerableModule.f;
      var push = uncurryThis([].push);
      var AllSymbols = shared("symbols");
      var ObjectPrototypeSymbols = shared("op-symbols");
      var WellKnownSymbolsStore = shared("wks");
      var USE_SETTER = !QObject || !QObject[PROTOTYPE] || !QObject[PROTOTYPE].findChild;
      var fallbackDefineProperty = function(O, P, Attributes) {
        var ObjectPrototypeDescriptor = nativeGetOwnPropertyDescriptor(ObjectPrototype, P);
        if (ObjectPrototypeDescriptor) delete ObjectPrototype[P];
        nativeDefineProperty(O, P, Attributes);
        if (ObjectPrototypeDescriptor && O !== ObjectPrototype) {
          nativeDefineProperty(ObjectPrototype, P, ObjectPrototypeDescriptor);
        }
        return O;
      };
      var setSymbolDescriptor = DESCRIPTORS && fails(function() {
        return nativeObjectCreate(nativeDefineProperty({}, "a", {
          get: function() {
            return nativeDefineProperty(this, "a", { value: 7 }).a;
          }
        })).a !== 7;
      }) ? fallbackDefineProperty : nativeDefineProperty;
      var wrap = function(tag, description) {
        var symbol = AllSymbols[tag] = nativeObjectCreate(SymbolPrototype);
        setInternalState(symbol, {
          type: SYMBOL,
          tag: tag,
          description: description
        });
        if (!DESCRIPTORS) symbol.description = description;
        return symbol;
      };
      var $defineProperty = function defineProperty(O, P, Attributes) {
        if (O === ObjectPrototype) $defineProperty(ObjectPrototypeSymbols, P, Attributes);
        anObject(O);
        var key = toPropertyKey(P);
        anObject(Attributes);
        if (hasOwn(AllSymbols, key)) {
          if (!("enumerable" in Attributes) ? !hasOwn(O, key) || hasOwn(O, HIDDEN) && O[HIDDEN][key] : !Attributes.enumerable) {
            if (!hasOwn(O, HIDDEN)) nativeDefineProperty(O, HIDDEN, createPropertyDescriptor(1, nativeObjectCreate(null)));
            O[HIDDEN][key] = true;
          } else {
            if (hasOwn(O, HIDDEN) && O[HIDDEN][key]) O[HIDDEN][key] = false;
            Attributes = nativeObjectCreate(Attributes, { enumerable: createPropertyDescriptor(0, false) });
          }
          return setSymbolDescriptor(O, key, Attributes);
        }
        return nativeDefineProperty(O, key, Attributes);
      };
      var $defineProperties = function defineProperties(O, Properties) {
        anObject(O);
        var properties = toIndexedObject(Properties);
        var keys = objectKeys(properties).concat($getOwnPropertySymbols(properties));
        $forEach(keys, function(key) {
          if (!DESCRIPTORS || call($propertyIsEnumerable, properties, key)) $defineProperty(O, key, properties[key]);
        });
        return O;
      };
      var $create = function create(O, Properties) {
        return Properties === void 0 ? nativeObjectCreate(O) : $defineProperties(nativeObjectCreate(O), Properties);
      };
      var $propertyIsEnumerable = function propertyIsEnumerable(V) {
        var P = toPropertyKey(V);
        var enumerable = call(nativePropertyIsEnumerable, this, P);
        if (this === ObjectPrototype && hasOwn(AllSymbols, P) && !hasOwn(ObjectPrototypeSymbols, P)) return false;
        return enumerable || !hasOwn(this, P) || !hasOwn(AllSymbols, P) || hasOwn(this, HIDDEN) && this[HIDDEN][P] ? enumerable : true;
      };
      var $getOwnPropertyDescriptor = function getOwnPropertyDescriptor(O, P) {
        var it = toIndexedObject(O);
        var key = toPropertyKey(P);
        if (it === ObjectPrototype && hasOwn(AllSymbols, key) && !hasOwn(ObjectPrototypeSymbols, key)) return;
        var descriptor = nativeGetOwnPropertyDescriptor(it, key);
        if (descriptor && hasOwn(AllSymbols, key) && !(hasOwn(it, HIDDEN) && it[HIDDEN][key])) {
          descriptor.enumerable = true;
        }
        return descriptor;
      };
      var $getOwnPropertyNames = function getOwnPropertyNames(O) {
        var names = nativeGetOwnPropertyNames(toIndexedObject(O));
        var result = [];
        $forEach(names, function(key) {
          if (!hasOwn(AllSymbols, key) && !hasOwn(hiddenKeys, key)) push(result, key);
        });
        return result;
      };
      var $getOwnPropertySymbols = function(O) {
        var IS_OBJECT_PROTOTYPE = O === ObjectPrototype;
        var names = nativeGetOwnPropertyNames(IS_OBJECT_PROTOTYPE ? ObjectPrototypeSymbols : toIndexedObject(O));
        var result = [];
        $forEach(names, function(key) {
          if (hasOwn(AllSymbols, key) && (!IS_OBJECT_PROTOTYPE || hasOwn(ObjectPrototype, key))) {
            push(result, AllSymbols[key]);
          }
        });
        return result;
      };
      if (!NATIVE_SYMBOL) {
        $Symbol = function Symbol2() {
          if (isPrototypeOf(SymbolPrototype, this)) throw new TypeError2("Symbol is not a constructor");
          var description = !arguments.length || arguments[0] === void 0 ? void 0 : $toString(arguments[0]);
          var tag = uid(description);
          var setter = function(value) {
            var $this = this === void 0 ? globalThis2 : this;
            if ($this === ObjectPrototype) call(setter, ObjectPrototypeSymbols, value);
            if (hasOwn($this, HIDDEN) && hasOwn($this[HIDDEN], tag)) $this[HIDDEN][tag] = false;
            var descriptor = createPropertyDescriptor(1, value);
            try {
              setSymbolDescriptor($this, tag, descriptor);
            } catch (error) {
              if (!(error instanceof RangeError2)) throw error;
              fallbackDefineProperty($this, tag, descriptor);
            }
          };
          if (DESCRIPTORS && USE_SETTER) setSymbolDescriptor(ObjectPrototype, tag, { configurable: true, set: setter });
          return wrap(tag, description);
        };
        SymbolPrototype = $Symbol[PROTOTYPE];
        defineBuiltIn(SymbolPrototype, "toString", function toString() {
          return getInternalState(this).tag;
        });
        defineBuiltIn($Symbol, "withoutSetter", function(description) {
          return wrap(uid(description), description);
        });
        propertyIsEnumerableModule.f = $propertyIsEnumerable;
        definePropertyModule.f = $defineProperty;
        definePropertiesModule.f = $defineProperties;
        getOwnPropertyDescriptorModule.f = $getOwnPropertyDescriptor;
        getOwnPropertyNamesModule.f = getOwnPropertyNamesExternal.f = $getOwnPropertyNames;
        getOwnPropertySymbolsModule.f = $getOwnPropertySymbols;
        wrappedWellKnownSymbolModule.f = function(name) {
          return wrap(wellKnownSymbol(name), name);
        };
        if (DESCRIPTORS) {
          defineBuiltInAccessor(SymbolPrototype, "description", {
            configurable: true,
            get: function description() {
              return getInternalState(this).description;
            }
          });
          if (!IS_PURE) {
            defineBuiltIn(ObjectPrototype, "propertyIsEnumerable", $propertyIsEnumerable, { unsafe: true });
          }
        }
      }
      $({ global: true, constructor: true, wrap: true, forced: !NATIVE_SYMBOL, sham: !NATIVE_SYMBOL }, {
        Symbol: $Symbol
      });
      $forEach(objectKeys(WellKnownSymbolsStore), function(name) {
        defineWellKnownSymbol(name);
      });
      $({ target: SYMBOL, stat: true, forced: !NATIVE_SYMBOL }, {
        useSetter: function() {
          USE_SETTER = true;
        },
        useSimple: function() {
          USE_SETTER = false;
        }
      });
      $({ target: "Object", stat: true, forced: !NATIVE_SYMBOL, sham: !DESCRIPTORS }, {
        // `Object.create` method
        // https://tc39.es/ecma262/#sec-object.create
        create: $create,
        // `Object.defineProperty` method
        // https://tc39.es/ecma262/#sec-object.defineproperty
        defineProperty: $defineProperty,
        // `Object.defineProperties` method
        // https://tc39.es/ecma262/#sec-object.defineproperties
        defineProperties: $defineProperties,
        // `Object.getOwnPropertyDescriptor` method
        // https://tc39.es/ecma262/#sec-object.getownpropertydescriptors
        getOwnPropertyDescriptor: $getOwnPropertyDescriptor
      });
      $({ target: "Object", stat: true, forced: !NATIVE_SYMBOL }, {
        // `Object.getOwnPropertyNames` method
        // https://tc39.es/ecma262/#sec-object.getownpropertynames
        getOwnPropertyNames: $getOwnPropertyNames
      });
      defineSymbolToPrimitive();
      setToStringTag($Symbol, SYMBOL);
      hiddenKeys[HIDDEN] = true;
    }
  });

  // node_modules/core-js/internals/symbol-registry-detection.js
  var require_symbol_registry_detection = __commonJS({
    "node_modules/core-js/internals/symbol-registry-detection.js": function(exports, module) {
      "use strict";
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      module.exports = NATIVE_SYMBOL && !!Symbol["for"] && !!Symbol.keyFor;
    }
  });

  // node_modules/core-js/modules/es.symbol.for.js
  var require_es_symbol_for = __commonJS({
    "node_modules/core-js/modules/es.symbol.for.js": function() {
      "use strict";
      var $ = require_export();
      var getBuiltIn = require_get_built_in();
      var hasOwn = require_has_own_property();
      var toString = require_to_string();
      var shared = require_shared();
      var NATIVE_SYMBOL_REGISTRY = require_symbol_registry_detection();
      var StringToSymbolRegistry = shared("string-to-symbol-registry");
      var SymbolToStringRegistry = shared("symbol-to-string-registry");
      $({ target: "Symbol", stat: true, forced: !NATIVE_SYMBOL_REGISTRY }, {
        "for": function(key) {
          var string = toString(key);
          if (hasOwn(StringToSymbolRegistry, string)) return StringToSymbolRegistry[string];
          var symbol = getBuiltIn("Symbol")(string);
          StringToSymbolRegistry[string] = symbol;
          SymbolToStringRegistry[symbol] = string;
          return symbol;
        }
      });
    }
  });

  // node_modules/core-js/modules/es.symbol.key-for.js
  var require_es_symbol_key_for = __commonJS({
    "node_modules/core-js/modules/es.symbol.key-for.js": function() {
      "use strict";
      var $ = require_export();
      var hasOwn = require_has_own_property();
      var isSymbol = require_is_symbol();
      var tryToString = require_try_to_string();
      var shared = require_shared();
      var NATIVE_SYMBOL_REGISTRY = require_symbol_registry_detection();
      var SymbolToStringRegistry = shared("symbol-to-string-registry");
      $({ target: "Symbol", stat: true, forced: !NATIVE_SYMBOL_REGISTRY }, {
        keyFor: function keyFor(sym) {
          if (!isSymbol(sym)) throw new TypeError(tryToString(sym) + " is not a symbol");
          if (hasOwn(SymbolToStringRegistry, sym)) return SymbolToStringRegistry[sym];
        }
      });
    }
  });

  // node_modules/core-js/internals/is-raw-json.js
  var require_is_raw_json = __commonJS({
    "node_modules/core-js/internals/is-raw-json.js": function(exports, module) {
      "use strict";
      var isObject = require_is_object();
      var getInternalState = require_internal_state().get;
      module.exports = function isRawJSON(O) {
        if (!isObject(O)) return false;
        var state = getInternalState(O);
        return !!state && state.type === "RawJSON";
      };
    }
  });

  // node_modules/core-js/internals/this-number-value.js
  var require_this_number_value = __commonJS({
    "node_modules/core-js/internals/this-number-value.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis(1.1.valueOf);
    }
  });

  // node_modules/core-js/internals/parse-json-string.js
  var require_parse_json_string = __commonJS({
    "node_modules/core-js/internals/parse-json-string.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var $SyntaxError = SyntaxError;
      var $parseInt = parseInt;
      var fromCharCode = String.fromCharCode;
      var at = uncurryThis("".charAt);
      var slice = uncurryThis("".slice);
      var exec = uncurryThis(/./.exec);
      var codePoints = {
        '\\"': '"',
        "\\\\": "\\",
        "\\/": "/",
        "\\b": "\b",
        "\\f": "\f",
        "\\n": "\n",
        "\\r": "\r",
        "\\t": "	"
      };
      var IS_4_HEX_DIGITS = /^[\da-f]{4}$/i;
      var IS_C0_CONTROL_CODE = /^[\u0000-\u001F]$/;
      module.exports = function(source, i) {
        var unterminated = true;
        var value = "";
        while (i < source.length) {
          var chr = at(source, i);
          if (chr === "\\") {
            var twoChars = slice(source, i, i + 2);
            if (hasOwn(codePoints, twoChars)) {
              value += codePoints[twoChars];
              i += 2;
            } else if (twoChars === "\\u") {
              i += 2;
              var fourHexDigits = slice(source, i, i + 4);
              if (!exec(IS_4_HEX_DIGITS, fourHexDigits)) throw new $SyntaxError("Bad Unicode escape at: " + i);
              value += fromCharCode($parseInt(fourHexDigits, 16));
              i += 4;
            } else throw new $SyntaxError('Unknown escape sequence: "' + twoChars + '"');
          } else if (chr === '"') {
            unterminated = false;
            i++;
            break;
          } else {
            if (exec(IS_C0_CONTROL_CODE, chr)) throw new $SyntaxError("Bad control character in string literal at: " + i);
            value += chr;
            i++;
          }
        }
        if (unterminated) throw new $SyntaxError("Unterminated string at: " + i);
        return { value: value, end: i };
      };
    }
  });

  // node_modules/core-js/internals/native-raw-json.js
  var require_native_raw_json = __commonJS({
    "node_modules/core-js/internals/native-raw-json.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        var unsafeInt = "9007199254740993";
        var raw = JSON.rawJSON(unsafeInt);
        return !JSON.isRawJSON(raw) || JSON.stringify(raw) !== unsafeInt;
      });
    }
  });

  // node_modules/core-js/modules/es.json.stringify.js
  var require_es_json_stringify = __commonJS({
    "node_modules/core-js/modules/es.json.stringify.js": function() {
      "use strict";
      var $ = require_export();
      var getBuiltIn = require_get_built_in();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isArray = require_is_array();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var create = require_object_create();
      var isRawJSON = require_is_raw_json();
      var isSymbol = require_is_symbol();
      var classof = require_classof_raw();
      var thisNumberValue = require_this_number_value();
      var includes = require_array_includes().includes;
      var hasOwn = require_has_own_property();
      var toString = require_to_string();
      var parseJSONString = require_parse_json_string();
      var uid = require_uid();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var NATIVE_RAW_JSON = require_native_raw_json();
      var $String = String;
      var $TypeError = TypeError;
      var $stringify = getBuiltIn("JSON", "stringify");
      var $BigInt = getBuiltIn("BigInt");
      var stringValueOf = uncurryThis("".valueOf);
      var booleanValueOf = uncurryThis(true.valueOf);
      var bigIntValueOf = $BigInt && uncurryThis($BigInt.prototype.valueOf);
      var exec = uncurryThis(/./.exec);
      var charAt = uncurryThis("".charAt);
      var charCodeAt = uncurryThis("".charCodeAt);
      var replace = uncurryThis("".replace);
      var slice = uncurryThis("".slice);
      var push = uncurryThis([].push);
      var pop = uncurryThis([].pop);
      var numberToString = uncurryThis(1.1.toString);
      var surrogates = /[\uD800-\uDFFF]/g;
      var leadingSurrogates = /^[\uD800-\uDBFF]$/;
      var trailingSurrogates = /^[\uDC00-\uDFFF]$/;
      var digits = /^\d+$/;
      var RAW_MARK = uid();
      var KEY_MARK = uid();
      var END_MARK = uid();
      var RAW_MARK_LENGTH = RAW_MARK.length;
      var KEY_MARK_LENGTH = KEY_MARK.length;
      var WRONG_SYMBOLS_CONVERSION = !NATIVE_SYMBOL || fails(function() {
        var symbol = getBuiltIn("Symbol")("stringify detection");
        return $stringify([symbol]) !== "[null]" || $stringify({ a: symbol }) !== "{}" || $stringify(Object(symbol)) !== "{}";
      });
      var ILL_FORMED_UNICODE = fails(function() {
        return $stringify("\uDF06\uD834") !== '"\\udf06\\ud834"' || $stringify("\uDEAD") !== '"\\udead"';
      });
      var isRawJSONValue = NATIVE_RAW_JSON ? getBuiltIn("JSON", "isRawJSON") : isRawJSON;
      var stringifyWithProperSymbolsConversion = WRONG_SYMBOLS_CONVERSION ? function(it, replacer, space) {
        return $stringify(it, function(key, value) {
          var replaced = call(replacer, this, key, value);
          if (!isSymbol(replaced)) return replaced;
        }, space);
      } : $stringify;
      var fixIllFormedJSON = function(match, offset, string) {
        var prev = charAt(string, offset - 1);
        var next = charAt(string, offset + 1);
        if (exec(leadingSurrogates, match) && !exec(trailingSurrogates, next) || exec(trailingSurrogates, match) && !exec(leadingSurrogates, prev)) {
          return "\\u" + numberToString(charCodeAt(match, 0), 16);
        }
        return match;
      };
      var getPropertyList = function(replacer) {
        if (!isArray(replacer)) return;
        var rawLength = replacer.length;
        var propertyList = [];
        var addedKeys = create(null);
        for (var i = 0; i < rawLength; i++) {
          var element = replacer[i];
          var key;
          if (typeof element == "string") key = element;
          else if (typeof element == "number" || classof(element) === "Number" || classof(element) === "String") key = toString(element);
          else continue;
          if (!hasOwn(addedKeys, key)) {
            addedKeys[key] = true;
            push(propertyList, key);
          }
        }
        return propertyList;
      };
      var hasInternalSlot = function(valueOf, it) {
        try {
          valueOf(it);
          return true;
        } catch (error) {
          return false;
        }
      };
      var isBoxedPrimitive = function(it) {
        var kind = classof(it);
        return kind === "Number" && hasInternalSlot(thisNumberValue, it) || kind === "String" && hasInternalSlot(stringValueOf, it) || kind === "Boolean" && hasInternalSlot(booleanValueOf, it) || !!bigIntValueOf && kind === "BigInt" && hasInternalSlot(bigIntValueOf, it);
      };
      var isSerializedAsObject = function(it) {
        if (!isObject(it) || isCallable(it) || isArray(it)) return false;
        try {
          return !isBoxedPrimitive(it);
        } catch (error) {
          return true;
        }
      };
      var createElementHolder = function(holder, key) {
        return {
          toJSON: function() {
            var element = holder[key];
            if (isObject(element) || typeof element == "bigint") {
              var elementToJSON = element.toJSON;
              if (isCallable(elementToJSON)) element = call(elementToJSON, element, key);
            }
            return element;
          }
        };
      };
      var getKeyPrefix = function(propertyList) {
        for (var i = 0, length = propertyList.length; i < length; i++) {
          if (exec(digits, propertyList[i])) return KEY_MARK;
        }
        return "";
      };
      var createOrderedObject = function(value, propertyList, keyPrefix) {
        var ordered = create(null);
        for (var i = 0, length = propertyList.length; i < length; i++) {
          var key = propertyList[i];
          ordered[keyPrefix + key] = createElementHolder(value, key);
        }
        ordered[END_MARK] = null;
        return ordered;
      };
      if ($stringify) $({ target: "JSON", stat: true, arity: 3, forced: WRONG_SYMBOLS_CONVERSION || ILL_FORMED_UNICODE || !NATIVE_RAW_JSON }, {
        stringify: function stringify(text, replacer, space) {
          var replacerFunction = isCallable(replacer) ? replacer : void 0;
          var propertyList = replacerFunction ? void 0 : getPropertyList(replacer);
          var keyPrefix = propertyList && getKeyPrefix(propertyList);
          var rawStrings = [];
          var openObjects = [];
          var parentOrdered = [];
          var currentOrdered;
          var marked = false;
          var root = true;
          var json = stringifyWithProperSymbolsConversion(text, function(key, value) {
            key = $String(key);
            if (propertyList) {
              if (key === END_MARK) {
                pop(openObjects);
                currentOrdered = pop(parentOrdered);
                return;
              }
              if (root) root = false;
              else if (this !== currentOrdered && !isArray(this) && !includes(propertyList, key)) return;
            } else if (replacerFunction) value = call(replacerFunction, this, key, value);
            if (isRawJSONValue(value)) {
              if (NATIVE_RAW_JSON) return value;
              marked = true;
              return RAW_MARK + (push(rawStrings, value.rawJSON) - 1);
            }
            if (propertyList && isSerializedAsObject(value)) {
              if (includes(openObjects, value)) throw new $TypeError("Converting circular structure to JSON");
              var ordered = createOrderedObject(value, propertyList, keyPrefix);
              push(openObjects, value);
              push(parentOrdered, currentOrdered);
              currentOrdered = ordered;
              if (keyPrefix) marked = true;
              return ordered;
            }
            return value;
          }, space);
          if (typeof json != "string") return json;
          if (ILL_FORMED_UNICODE) json = replace(json, surrogates, fixIllFormedJSON);
          if (!marked) return json;
          var result = "";
          var length = json.length;
          for (var i = 0; i < length; i++) {
            var chr = charAt(json, i);
            if (chr === '"') {
              var end = parseJSONString(json, ++i).end - 1;
              var string = slice(json, i, end);
              if (slice(string, 0, RAW_MARK_LENGTH) === RAW_MARK) result += rawStrings[slice(string, RAW_MARK_LENGTH)];
              else if (slice(string, 0, KEY_MARK_LENGTH) === KEY_MARK) result += '"' + slice(string, KEY_MARK_LENGTH) + '"';
              else result += '"' + string + '"';
              i = end;
            } else result += chr;
          }
          return result;
        }
      });
    }
  });

  // node_modules/core-js/modules/es.object.get-own-property-symbols.js
  var require_es_object_get_own_property_symbols = __commonJS({
    "node_modules/core-js/modules/es.object.get-own-property-symbols.js": function() {
      "use strict";
      var $ = require_export();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var fails = require_fails();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var toObject = require_to_object();
      var FORCED = !NATIVE_SYMBOL || fails(function() {
        getOwnPropertySymbolsModule.f(1);
      });
      $({ target: "Object", stat: true, forced: FORCED }, {
        getOwnPropertySymbols: function getOwnPropertySymbols(it) {
          var $getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
          return $getOwnPropertySymbols ? $getOwnPropertySymbols(toObject(it)) : [];
        }
      });
    }
  });

  // node_modules/core-js/modules/es.symbol.js
  var require_es_symbol = __commonJS({
    "node_modules/core-js/modules/es.symbol.js": function() {
      "use strict";
      require_es_symbol_constructor();
      require_es_symbol_for();
      require_es_symbol_key_for();
      require_es_json_stringify();
      require_es_object_get_own_property_symbols();
    }
  });

  // node_modules/core-js/modules/es.symbol.description.js
  var require_es_symbol_description = __commonJS({
    "node_modules/core-js/modules/es.symbol.description.js": function() {
      "use strict";
      var $ = require_export();
      var DESCRIPTORS = require_descriptors();
      var globalThis2 = require_global_this();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var isCallable = require_is_callable();
      var isPrototypeOf = require_object_is_prototype_of();
      var toString = require_to_string();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var copyConstructorProperties = require_copy_constructor_properties();
      var NativeSymbol = globalThis2.Symbol;
      var SymbolPrototype = NativeSymbol && NativeSymbol.prototype;
      if (DESCRIPTORS && isCallable(NativeSymbol) && (!("description" in SymbolPrototype) || // Safari 12 bug
      NativeSymbol().description !== void 0)) {
        EmptyStringDescriptionStore = {};
        SymbolWrapper = function Symbol2() {
          var description = arguments.length < 1 || arguments[0] === void 0 ? void 0 : toString(arguments[0]);
          var result = isPrototypeOf(SymbolPrototype, this) ? new NativeSymbol(description) : description === void 0 ? NativeSymbol() : NativeSymbol(description);
          if (description === "") EmptyStringDescriptionStore[result] = true;
          return result;
        };
        copyConstructorProperties(SymbolWrapper, NativeSymbol);
        nativeFor = SymbolWrapper["for"];
        SymbolWrapper["for"] = { "for": function(key) {
          var stringKey = toString(key);
          var symbol = call(nativeFor, this, stringKey);
          if (stringKey === "") EmptyStringDescriptionStore[symbol] = true;
          return symbol;
        } }["for"];
        SymbolWrapper.prototype = SymbolPrototype;
        SymbolPrototype.constructor = SymbolWrapper;
        NATIVE_SYMBOL = String(NativeSymbol("description detection")) === "Symbol(description detection)";
        thisSymbolValue = uncurryThis(SymbolPrototype.valueOf);
        symbolDescriptiveString = uncurryThis(SymbolPrototype.toString);
        regexp = /^Symbol\((.*)\)[^)]+$/;
        replace = uncurryThis("".replace);
        stringSlice = uncurryThis("".slice);
        defineBuiltInAccessor(SymbolPrototype, "description", {
          configurable: true,
          get: function description() {
            var symbol = thisSymbolValue(this);
            if (hasOwn(EmptyStringDescriptionStore, symbol)) return "";
            var string = symbolDescriptiveString(symbol);
            var desc = NATIVE_SYMBOL ? stringSlice(string, 7, -1) : replace(string, regexp, "$1");
            return desc === "" ? void 0 : desc;
          }
        });
        $({ global: true, constructor: true, forced: true }, {
          Symbol: SymbolWrapper
        });
      }
      var EmptyStringDescriptionStore;
      var SymbolWrapper;
      var nativeFor;
      var NATIVE_SYMBOL;
      var thisSymbolValue;
      var symbolDescriptiveString;
      var regexp;
      var replace;
      var stringSlice;
    }
  });

  // node_modules/core-js/modules/es.symbol.iterator.js
  var require_es_symbol_iterator = __commonJS({
    "node_modules/core-js/modules/es.symbol.iterator.js": function() {
      "use strict";
      var defineWellKnownSymbol = require_well_known_symbol_define();
      defineWellKnownSymbol("iterator");
    }
  });

  // node_modules/core-js/modules/es.symbol.to-primitive.js
  var require_es_symbol_to_primitive = __commonJS({
    "node_modules/core-js/modules/es.symbol.to-primitive.js": function() {
      "use strict";
      var defineWellKnownSymbol = require_well_known_symbol_define();
      var defineSymbolToPrimitive = require_symbol_define_to_primitive();
      defineWellKnownSymbol("toPrimitive");
      defineSymbolToPrimitive();
    }
  });

  // node_modules/core-js/internals/does-not-exceed-safe-integer.js
  var require_does_not_exceed_safe_integer = __commonJS({
    "node_modules/core-js/internals/does-not-exceed-safe-integer.js": function(exports, module) {
      "use strict";
      var $TypeError = TypeError;
      var MAX_SAFE_INTEGER = 9007199254740991;
      module.exports = function(it) {
        if (it > MAX_SAFE_INTEGER) throw new $TypeError("Maximum allowed index exceeded");
        return it;
      };
    }
  });

  // node_modules/core-js/internals/array-set-length.js
  var require_array_set_length = __commonJS({
    "node_modules/core-js/internals/array-set-length.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var isArray = require_is_array();
      var $TypeError = TypeError;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function() {
        if (this !== void 0) return true;
        try {
          Object.defineProperty([], "length", { writable: false }).length = 1;
        } catch (error) {
          return error instanceof TypeError;
        }
      }();
      module.exports = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function(O, length) {
        if (isArray(O) && !getOwnPropertyDescriptor(O, "length").writable) {
          throw new $TypeError("Cannot set read only .length");
        }
        return O.length = length;
      } : function(O, length) {
        return O.length = length;
      };
    }
  });

  // node_modules/core-js/internals/array-method-has-species-support.js
  var require_array_method_has_species_support = __commonJS({
    "node_modules/core-js/internals/array-method-has-species-support.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var wellKnownSymbol = require_well_known_symbol();
      var V8_VERSION = require_environment_v8_version();
      var SPECIES = wellKnownSymbol("species");
      module.exports = function(METHOD_NAME) {
        return V8_VERSION >= 51 || !fails(function() {
          var array = [];
          var constructor = array.constructor = {};
          constructor[SPECIES] = function() {
            return { foo: 1 };
          };
          return array[METHOD_NAME](Boolean).foo !== 1;
        });
      };
    }
  });

  // node_modules/core-js/modules/es.array.concat.js
  var require_es_array_concat = __commonJS({
    "node_modules/core-js/modules/es.array.concat.js": function() {
      "use strict";
      var $ = require_export();
      var fails = require_fails();
      var isArray = require_is_array();
      var isObject = require_is_object();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var createProperty = require_create_property();
      var setArrayLength = require_array_set_length();
      var arraySpeciesCreate = require_array_species_create();
      var arrayMethodHasSpeciesSupport = require_array_method_has_species_support();
      var wellKnownSymbol = require_well_known_symbol();
      var V8_VERSION = require_environment_v8_version();
      var IS_CONCAT_SPREADABLE = wellKnownSymbol("isConcatSpreadable");
      var IS_CONCAT_SPREADABLE_SUPPORT = V8_VERSION >= 51 || !fails(function() {
        var array = [];
        array[IS_CONCAT_SPREADABLE] = false;
        return array.concat()[0] !== array;
      });
      var isConcatSpreadable = function(O) {
        if (!isObject(O)) return false;
        var spreadable = O[IS_CONCAT_SPREADABLE];
        return spreadable !== void 0 ? !!spreadable : isArray(O);
      };
      var FORCED = !IS_CONCAT_SPREADABLE_SUPPORT || !arrayMethodHasSpeciesSupport("concat");
      $({ target: "Array", proto: true, arity: 1, forced: FORCED }, {
        // eslint-disable-next-line no-unused-vars -- required for `.length`
        concat: function concat(arg) {
          var O = toObject(this);
          var A = arraySpeciesCreate(O, 0);
          var n = 0;
          var i, k, length, len, E;
          for (i = -1, length = arguments.length; i < length; i++) {
            E = i === -1 ? O : arguments[i];
            if (isConcatSpreadable(E)) {
              len = lengthOfArrayLike(E);
              doesNotExceedSafeInteger(n + len);
              for (k = 0; k < len; k++, n++) if (k in E) createProperty(A, n, E[k]);
            } else {
              doesNotExceedSafeInteger(n + 1);
              createProperty(A, n++, E);
            }
          }
          setArrayLength(A, n);
          return A;
        }
      });
    }
  });

  // node_modules/core-js/internals/array-fill.js
  var require_array_fill = __commonJS({
    "node_modules/core-js/internals/array-fill.js": function(exports, module) {
      "use strict";
      var toObject = require_to_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var lengthOfArrayLike = require_length_of_array_like();
      module.exports = [].fill || function fill(value) {
        var O = toObject(this);
        var length = lengthOfArrayLike(O);
        var argumentsLength = arguments.length;
        var index = toAbsoluteIndex(argumentsLength > 1 ? arguments[1] : void 0, length);
        var end = argumentsLength > 2 ? arguments[2] : void 0;
        var endPos = end === void 0 ? length : toAbsoluteIndex(end, length);
        while (endPos > index) O[index++] = value;
        return O;
      };
    }
  });

  // node_modules/core-js/internals/add-to-unscopables.js
  var require_add_to_unscopables = __commonJS({
    "node_modules/core-js/internals/add-to-unscopables.js": function(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var create = require_object_create();
      var defineProperty = require_object_define_property().f;
      var UNSCOPABLES = wellKnownSymbol("unscopables");
      var ArrayPrototype = Array.prototype;
      if (ArrayPrototype[UNSCOPABLES] === void 0) {
        defineProperty(ArrayPrototype, UNSCOPABLES, {
          configurable: true,
          value: create(null)
        });
      }
      module.exports = function(key) {
        ArrayPrototype[UNSCOPABLES][key] = true;
      };
    }
  });

  // node_modules/core-js/modules/es.array.fill.js
  var require_es_array_fill = __commonJS({
    "node_modules/core-js/modules/es.array.fill.js": function() {
      "use strict";
      var $ = require_export();
      var fill = require_array_fill();
      var addToUnscopables = require_add_to_unscopables();
      $({ target: "Array", proto: true }, {
        fill: fill
      });
      addToUnscopables("fill");
    }
  });

  // node_modules/core-js/modules/es.array.filter.js
  var require_es_array_filter = __commonJS({
    "node_modules/core-js/modules/es.array.filter.js": function() {
      "use strict";
      var $ = require_export();
      var $filter = require_array_iteration().filter;
      var arrayMethodHasSpeciesSupport = require_array_method_has_species_support();
      var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("filter");
      $({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT }, {
        filter: function filter(callbackfn) {
          return $filter(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });

  // node_modules/core-js/modules/es.array.find.js
  var require_es_array_find = __commonJS({
    "node_modules/core-js/modules/es.array.find.js": function() {
      "use strict";
      var $ = require_export();
      var $find = require_array_iteration().find;
      var addToUnscopables = require_add_to_unscopables();
      var FIND = "find";
      var SKIPS_HOLES = true;
      if (FIND in []) Array(1)[FIND](function() {
        SKIPS_HOLES = false;
      });
      $({ target: "Array", proto: true, forced: SKIPS_HOLES }, {
        find: function find(callbackfn) {
          return $find(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables(FIND);
    }
  });

  // node_modules/core-js/modules/es.array.find-index.js
  var require_es_array_find_index = __commonJS({
    "node_modules/core-js/modules/es.array.find-index.js": function() {
      "use strict";
      var $ = require_export();
      var $findIndex = require_array_iteration().findIndex;
      var addToUnscopables = require_add_to_unscopables();
      var FIND_INDEX = "findIndex";
      var SKIPS_HOLES = true;
      if (FIND_INDEX in []) Array(1)[FIND_INDEX](function() {
        SKIPS_HOLES = false;
      });
      $({ target: "Array", proto: true, forced: SKIPS_HOLES }, {
        findIndex: function findIndex(callbackfn) {
          return $findIndex(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables(FIND_INDEX);
    }
  });

  // node_modules/core-js/internals/iterator-close.js
  var require_iterator_close = __commonJS({
    "node_modules/core-js/internals/iterator-close.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var anObject = require_an_object();
      var getMethod = require_get_method();
      module.exports = function(iterator, kind, value) {
        var innerResult, innerError;
        anObject(iterator);
        try {
          innerResult = getMethod(iterator, "return");
          if (!innerResult) {
            if (kind === "throw") throw value;
            return value;
          }
          innerResult = call(innerResult, iterator);
        } catch (error) {
          innerError = true;
          innerResult = error;
        }
        if (kind === "throw") throw value;
        if (innerError) throw innerResult;
        anObject(innerResult);
        return value;
      };
    }
  });

  // node_modules/core-js/internals/call-with-safe-iteration-closing.js
  var require_call_with_safe_iteration_closing = __commonJS({
    "node_modules/core-js/internals/call-with-safe-iteration-closing.js": function(exports, module) {
      "use strict";
      var anObject = require_an_object();
      var iteratorClose = require_iterator_close();
      module.exports = function(iterator, fn, value, ENTRIES) {
        try {
          return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
        } catch (error) {
          iteratorClose(iterator, "throw", error);
        }
      };
    }
  });

  // node_modules/core-js/internals/iterators.js
  var require_iterators = __commonJS({
    "node_modules/core-js/internals/iterators.js": function(exports, module) {
      "use strict";
      module.exports = Object.create ? /* @__PURE__ */ Object.create(null) : {};
    }
  });

  // node_modules/core-js/internals/is-array-iterator-method.js
  var require_is_array_iterator_method = __commonJS({
    "node_modules/core-js/internals/is-array-iterator-method.js": function(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module.exports = function(it) {
        return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
      };
    }
  });

  // node_modules/core-js/internals/get-iterator-method-internal.js
  var require_get_iterator_method_internal = __commonJS({
    "node_modules/core-js/internals/get-iterator-method-internal.js": function(exports, module) {
      "use strict";
      var classof = require_classof_raw();
      var isNullOrUndefined = require_is_null_or_undefined();
      var getMethod = require_get_method();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module.exports = function(it) {
        if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR) || getMethod(it, "@@iterator") || (classof(it) === "Arguments" ? ArrayPrototype[ITERATOR] : void 0);
      };
    }
  });

  // node_modules/core-js/internals/get-iterator-internal.js
  var require_get_iterator_internal = __commonJS({
    "node_modules/core-js/internals/get-iterator-internal.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var isCallable = require_is_callable();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var getIteratorMethod = require_get_iterator_method_internal();
      var $TypeError = TypeError;
      module.exports = function(argument, usingIterator) {
        var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
        if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
        throw new $TypeError(tryToString(argument) + " is not iterable");
      };
    }
  });

  // node_modules/core-js/internals/array-from.js
  var require_array_from = __commonJS({
    "node_modules/core-js/internals/array-from.js": function(exports, module) {
      "use strict";
      var bind = require_function_bind_context();
      var call = require_function_call();
      var toObject = require_to_object();
      var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var isConstructor = require_is_constructor();
      var lengthOfArrayLike = require_length_of_array_like();
      var createProperty = require_create_property();
      var setArrayLength = require_array_set_length();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var $Array = Array;
      module.exports = function from(arrayLike) {
        var IS_CONSTRUCTOR = isConstructor(this);
        var argumentsLength = arguments.length;
        var mapfn = argumentsLength > 1 ? arguments[1] : void 0;
        var mapping = mapfn !== void 0;
        if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : void 0);
        var O = toObject(arrayLike);
        var iteratorMethod = getIteratorMethod(O);
        var index = 0;
        var length, result, step, iterator, next, value;
        if (iteratorMethod && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
          result = IS_CONSTRUCTOR ? new this() : [];
          iterator = getIterator(O, iteratorMethod);
          next = iterator.next;
          for (; !(step = call(next, iterator)).done; index++) {
            try {
              doesNotExceedSafeInteger(index);
            } catch (error) {
              iteratorClose(iterator, "throw", error);
            }
            value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [step.value, index], true) : step.value;
            try {
              createProperty(result, index, value);
            } catch (error) {
              iteratorClose(iterator, "throw", error);
            }
          }
        } else {
          length = lengthOfArrayLike(O);
          result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
          for (; length > index; index++) {
            value = mapping ? mapfn(O[index], index) : O[index];
            createProperty(result, index, value);
          }
        }
        setArrayLength(result, index);
        return result;
      };
    }
  });

  // node_modules/core-js/internals/check-correctness-of-iteration.js
  var require_check_correctness_of_iteration = __commonJS({
    "node_modules/core-js/internals/check-correctness-of-iteration.js": function(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var SAFE_CLOSING = false;
      try {
        called = 0;
        iteratorWithReturn = {
          next: function() {
            return { done: !!called++ };
          },
          "return": function() {
            SAFE_CLOSING = true;
          }
        };
        iteratorWithReturn[ITERATOR] = function() {
          return this;
        };
        Array.from(iteratorWithReturn, function() {
          throw 2;
        });
      } catch (error) {
      }
      var called;
      var iteratorWithReturn;
      module.exports = function(exec, SKIP_CLOSING) {
        try {
          if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
        } catch (error) {
          return false;
        }
        var ITERATION_SUPPORT = false;
        try {
          var object = {};
          object[ITERATOR] = function() {
            return {
              next: function() {
                return { done: ITERATION_SUPPORT = true };
              }
            };
          };
          exec(object);
        } catch (error) {
        }
        return ITERATION_SUPPORT;
      };
    }
  });

  // node_modules/core-js/modules/es.array.from.js
  var require_es_array_from = __commonJS({
    "node_modules/core-js/modules/es.array.from.js": function() {
      "use strict";
      var $ = require_export();
      var from = require_array_from();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var INCORRECT_ITERATION = !checkCorrectnessOfIteration(function(iterable) {
        Array.from(iterable);
      });
      $({ target: "Array", stat: true, forced: INCORRECT_ITERATION }, {
        from: from
      });
    }
  });

  // node_modules/core-js/modules/es.array.includes.js
  var require_es_array_includes = __commonJS({
    "node_modules/core-js/modules/es.array.includes.js": function() {
      "use strict";
      var $ = require_export();
      var $includes = require_array_includes().includes;
      var fails = require_fails();
      var addToUnscopables = require_add_to_unscopables();
      var BROKEN_ON_SPARSE = fails(function() {
        return !Array(1).includes();
      });
      var BROKEN_ON_SPARSE_WITH_FROM_INDEX = fails(function() {
        return [, 1].includes(void 0, 1);
      });
      $({ target: "Array", proto: true, forced: BROKEN_ON_SPARSE || BROKEN_ON_SPARSE_WITH_FROM_INDEX }, {
        includes: function includes(el) {
          return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables("includes");
    }
  });

  // node_modules/core-js/internals/correct-prototype-getter.js
  var require_correct_prototype_getter = __commonJS({
    "node_modules/core-js/internals/correct-prototype-getter.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        function F() {
        }
        F.prototype.constructor = null;
        return Object.getPrototypeOf(new F()) !== F.prototype;
      });
    }
  });

  // node_modules/core-js/internals/object-get-prototype-of.js
  var require_object_get_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-get-prototype-of.js": function(exports, module) {
      "use strict";
      var hasOwn = require_has_own_property();
      var isCallable = require_is_callable();
      var toObject = require_to_object();
      var sharedKey = require_shared_key();
      var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
      var IE_PROTO = sharedKey("IE_PROTO");
      var $Object = Object;
      var ObjectPrototype = $Object.prototype;
      module.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function(O) {
        var object = toObject(O);
        if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
        var constructor = object.constructor;
        if (isCallable(constructor) && object instanceof constructor) {
          return constructor.prototype;
        }
        return object instanceof $Object ? ObjectPrototype : null;
      };
    }
  });

  // node_modules/core-js/internals/iterators-core.js
  var require_iterators_core = __commonJS({
    "node_modules/core-js/internals/iterators-core.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var create = require_object_create();
      var getPrototypeOf = require_object_get_prototype_of();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var IS_PURE = require_is_pure();
      var ITERATOR = wellKnownSymbol("iterator");
      var BUGGY_SAFARI_ITERATORS = false;
      var IteratorPrototype;
      var PrototypeOfArrayIteratorPrototype;
      var arrayIterator;
      if ([].keys) {
        arrayIterator = [].keys();
        if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
        else {
          PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
          if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
        }
      }
      var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function() {
        var test = {};
        return IteratorPrototype[ITERATOR].call(test) !== test;
      });
      if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};
      else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);
      if (!isCallable(IteratorPrototype[ITERATOR])) {
        defineBuiltIn(IteratorPrototype, ITERATOR, function() {
          return this;
        });
      }
      module.exports = {
        IteratorPrototype: IteratorPrototype,
        BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
      };
    }
  });

  // node_modules/core-js/internals/iterator-create-constructor.js
  var require_iterator_create_constructor = __commonJS({
    "node_modules/core-js/internals/iterator-create-constructor.js": function(exports, module) {
      "use strict";
      var IteratorPrototype = require_iterators_core().IteratorPrototype;
      var create = require_object_create();
      var createPropertyDescriptor = require_create_property_descriptor();
      var setToStringTag = require_set_to_string_tag();
      var Iterators = require_iterators();
      var returnThis = function() {
        return this;
      };
      module.exports = function(IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
        var TO_STRING_TAG = NAME + " Iterator";
        IteratorConstructor.prototype = create(IteratorPrototype, { next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next) });
        setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
        Iterators[TO_STRING_TAG] = returnThis;
        return IteratorConstructor;
      };
    }
  });

  // node_modules/core-js/internals/function-uncurry-this-accessor.js
  var require_function_uncurry_this_accessor = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-accessor.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      module.exports = function(object, key, method) {
        try {
          return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
        } catch (error) {
        }
      };
    }
  });

  // node_modules/core-js/internals/is-possible-prototype.js
  var require_is_possible_prototype = __commonJS({
    "node_modules/core-js/internals/is-possible-prototype.js": function(exports, module) {
      "use strict";
      var isObject = require_is_object();
      module.exports = function(argument) {
        return isObject(argument) || argument === null;
      };
    }
  });

  // node_modules/core-js/internals/a-possible-prototype.js
  var require_a_possible_prototype = __commonJS({
    "node_modules/core-js/internals/a-possible-prototype.js": function(exports, module) {
      "use strict";
      var isPossiblePrototype = require_is_possible_prototype();
      var $String = String;
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isPossiblePrototype(argument)) return argument;
        throw new $TypeError("Can't set " + $String(argument) + " as a prototype");
      };
    }
  });

  // node_modules/core-js/internals/object-set-prototype-of.js
  var require_object_set_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-set-prototype-of.js": function(exports, module) {
      "use strict";
      var uncurryThisAccessor = require_function_uncurry_this_accessor();
      var isObject = require_is_object();
      var requireObjectCoercible = require_require_object_coercible();
      var aPossiblePrototype = require_a_possible_prototype();
      module.exports = Object.setPrototypeOf || ("__proto__" in {} ? function() {
        var CORRECT_SETTER = false;
        var test = {};
        var setter;
        try {
          setter = uncurryThisAccessor(Object.prototype, "__proto__", "set");
          setter(test, []);
          CORRECT_SETTER = test instanceof Array;
        } catch (error) {
        }
        return function setPrototypeOf(O, proto) {
          requireObjectCoercible(O);
          aPossiblePrototype(proto);
          if (!isObject(O)) return O;
          if (CORRECT_SETTER) setter(O, proto);
          else O.__proto__ = proto;
          return O;
        };
      }() : void 0);
    }
  });

  // node_modules/core-js/internals/iterator-define.js
  var require_iterator_define = __commonJS({
    "node_modules/core-js/internals/iterator-define.js": function(exports, module) {
      "use strict";
      var $ = require_export();
      var call = require_function_call();
      var IS_PURE = require_is_pure();
      var FunctionName = require_function_name();
      var isCallable = require_is_callable();
      var createIteratorConstructor = require_iterator_create_constructor();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var setToStringTag = require_set_to_string_tag();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var IteratorsCore = require_iterators_core();
      var PROPER_FUNCTION_NAME = FunctionName.PROPER;
      var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
      var IteratorPrototype = IteratorsCore.IteratorPrototype;
      var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
      var ITERATOR = wellKnownSymbol("iterator");
      var KEYS = "keys";
      var VALUES = "values";
      var ENTRIES = "entries";
      var returnThis = function() {
        return this;
      };
      module.exports = function(Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
        createIteratorConstructor(IteratorConstructor, NAME, next);
        var getIterationMethod = function(KIND) {
          if (KIND === DEFAULT && defaultIterator) return defaultIterator;
          if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];
          switch (KIND) {
            case KEYS:
              return function keys() {
                return new IteratorConstructor(this, KIND);
              };
            case VALUES:
              return function values() {
                return new IteratorConstructor(this, KIND);
              };
            case ENTRIES:
              return function entries() {
                return new IteratorConstructor(this, KIND);
              };
          }
          return function() {
            return new IteratorConstructor(this);
          };
        };
        var TO_STRING_TAG = NAME + " Iterator";
        var INCORRECT_VALUES_NAME = false;
        var IterablePrototype = Iterable.prototype;
        var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype["@@iterator"] || DEFAULT && IterablePrototype[DEFAULT];
        var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
        var anyNativeIterator = NAME === "Array" ? IterablePrototype.entries || nativeIterator : nativeIterator;
        var CurrentIteratorPrototype, methods, KEY;
        if (anyNativeIterator) {
          CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
          if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
            if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
              if (setPrototypeOf) {
                setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
              } else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
                defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
              }
            }
            setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
            if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
          }
        }
        if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
          if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
            createNonEnumerableProperty(IterablePrototype, "name", VALUES);
          } else {
            INCORRECT_VALUES_NAME = true;
            defaultIterator = function values() {
              return call(nativeIterator, this);
            };
          }
        }
        if (DEFAULT) {
          methods = {
            values: getIterationMethod(VALUES),
            keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
            entries: getIterationMethod(ENTRIES)
          };
          if (FORCED) for (KEY in methods) {
            if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
              defineBuiltIn(IterablePrototype, KEY, methods[KEY]);
            }
          }
          else $({ target: NAME, proto: true, forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME }, methods);
        }
        if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
          defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, { name: DEFAULT });
        }
        Iterators[NAME] = defaultIterator;
        return methods;
      };
    }
  });

  // node_modules/core-js/internals/create-iter-result-object.js
  var require_create_iter_result_object = __commonJS({
    "node_modules/core-js/internals/create-iter-result-object.js": function(exports, module) {
      "use strict";
      module.exports = function(value, done) {
        return { value: value, done: done };
      };
    }
  });

  // node_modules/core-js/modules/es.array.iterator.js
  var require_es_array_iterator = __commonJS({
    "node_modules/core-js/modules/es.array.iterator.js": function(exports, module) {
      "use strict";
      var toIndexedObject = require_to_indexed_object();
      var addToUnscopables = require_add_to_unscopables();
      var Iterators = require_iterators();
      var InternalStateModule = require_internal_state();
      var defineProperty = require_object_define_property().f;
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var IS_PURE = require_is_pure();
      var DESCRIPTORS = require_descriptors();
      var ARRAY_ITERATOR = "Array Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);
      module.exports = defineIterator(Array, "Array", function(iterated, kind) {
        setInternalState(this, {
          type: ARRAY_ITERATOR,
          target: toIndexedObject(iterated),
          // target
          index: 0,
          // next index
          kind: kind
          // kind
        });
      }, function() {
        var state = getInternalState(this);
        var target = state.target;
        var index = state.index++;
        if (!target || index >= target.length) {
          state.target = null;
          return createIterResultObject(void 0, true);
        }
        switch (state.kind) {
          case "keys":
            return createIterResultObject(index, false);
          case "values":
            return createIterResultObject(target[index], false);
        }
        return createIterResultObject([index, target[index]], false);
      }, "values");
      var values = Iterators.Arguments = Iterators.Array;
      addToUnscopables("keys");
      addToUnscopables("values");
      addToUnscopables("entries");
      if (!IS_PURE && DESCRIPTORS && values.name !== "values") try {
        defineProperty(values, "name", { value: "values" });
      } catch (error) {
      }
    }
  });

  // node_modules/core-js/internals/array-method-is-strict.js
  var require_array_method_is_strict = __commonJS({
    "node_modules/core-js/internals/array-method-is-strict.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = function(METHOD_NAME, argument) {
        var method = [][METHOD_NAME];
        return !!method && fails(function() {
          method.call(null, argument || function() {
            return 1;
          }, 1);
        });
      };
    }
  });

  // node_modules/core-js/modules/es.array.join.js
  var require_es_array_join = __commonJS({
    "node_modules/core-js/modules/es.array.join.js": function() {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var IndexedObject = require_indexed_object();
      var toIndexedObject = require_to_indexed_object();
      var arrayMethodIsStrict = require_array_method_is_strict();
      var nativeJoin = uncurryThis([].join);
      var ES3_STRINGS = IndexedObject !== Object;
      var FORCED = ES3_STRINGS || !arrayMethodIsStrict("join", ",");
      $({ target: "Array", proto: true, forced: FORCED }, {
        join: function join(separator) {
          return nativeJoin(toIndexedObject(this), separator === void 0 ? "," : separator);
        }
      });
    }
  });

  // node_modules/core-js/modules/es.array.map.js
  var require_es_array_map = __commonJS({
    "node_modules/core-js/modules/es.array.map.js": function() {
      "use strict";
      var $ = require_export();
      var $map = require_array_iteration().map;
      var arrayMethodHasSpeciesSupport = require_array_method_has_species_support();
      var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("map");
      $({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT }, {
        map: function map(callbackfn) {
          return $map(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });

  // node_modules/core-js/modules/es.array.slice.js
  var require_es_array_slice = __commonJS({
    "node_modules/core-js/modules/es.array.slice.js": function() {
      "use strict";
      var $ = require_export();
      var isArray = require_is_array();
      var isConstructor = require_is_constructor();
      var isObject = require_is_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var lengthOfArrayLike = require_length_of_array_like();
      var toIndexedObject = require_to_indexed_object();
      var createProperty = require_create_property();
      var setArrayLength = require_array_set_length();
      var wellKnownSymbol = require_well_known_symbol();
      var arrayMethodHasSpeciesSupport = require_array_method_has_species_support();
      var nativeSlice = require_array_slice();
      var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("slice");
      var SPECIES = wellKnownSymbol("species");
      var $Array = Array;
      var max = Math.max;
      $({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT }, {
        slice: function slice(start, end) {
          var O = toIndexedObject(this);
          var length = lengthOfArrayLike(O);
          var k = toAbsoluteIndex(start, length);
          var fin = toAbsoluteIndex(end === void 0 ? length : end, length);
          var Constructor, result, n;
          if (isArray(O)) {
            Constructor = O.constructor;
            if (isConstructor(Constructor) && (Constructor === $Array || isArray(Constructor.prototype))) {
              Constructor = void 0;
            } else if (isObject(Constructor)) {
              Constructor = Constructor[SPECIES];
              if (Constructor === null) Constructor = void 0;
            }
            if (Constructor === $Array || Constructor === void 0) {
              return nativeSlice(O, k, fin);
            }
          }
          result = new (Constructor === void 0 ? $Array : Constructor)(max(fin - k, 0));
          for (n = 0; k < fin; k++, n++) if (k in O) createProperty(result, n, O[k]);
          setArrayLength(result, n);
          return result;
        }
      });
    }
  });

  // node_modules/core-js/internals/delete-property-or-throw.js
  var require_delete_property_or_throw = __commonJS({
    "node_modules/core-js/internals/delete-property-or-throw.js": function(exports, module) {
      "use strict";
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function(O, P) {
        if (!delete O[P]) throw new $TypeError("Cannot delete property " + tryToString(P) + " of " + tryToString(O));
      };
    }
  });

  // node_modules/core-js/internals/array-sort.js
  var require_array_sort = __commonJS({
    "node_modules/core-js/internals/array-sort.js": function(exports, module) {
      "use strict";
      var arraySlice = require_array_slice();
      var floor = Math.floor;
      var sort = function(array, comparefn) {
        var length = array.length;
        if (length < 8) {
          var i = 1;
          var element, j;
          while (i < length) {
            j = i;
            element = array[i];
            while (j && comparefn(array[j - 1], element) > 0) {
              array[j] = array[--j];
            }
            if (j !== i++) array[j] = element;
          }
        } else {
          var middle = floor(length / 2);
          var left = sort(arraySlice(array, 0, middle), comparefn);
          var right = sort(arraySlice(array, middle), comparefn);
          var llength = left.length;
          var rlength = right.length;
          var lindex = 0;
          var rindex = 0;
          while (lindex < llength || rindex < rlength) {
            array[lindex + rindex] = lindex < llength && rindex < rlength ? comparefn(left[lindex], right[rindex]) <= 0 ? left[lindex++] : right[rindex++] : lindex < llength ? left[lindex++] : right[rindex++];
          }
        }
        return array;
      };
      module.exports = sort;
    }
  });

  // node_modules/core-js/internals/environment-ff-version.js
  var require_environment_ff_version = __commonJS({
    "node_modules/core-js/internals/environment-ff-version.js": function(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      var firefox = userAgent.match(/firefox\/(\d+)/i);
      module.exports = !!firefox && +firefox[1];
    }
  });

  // node_modules/core-js/internals/environment-is-ie-or-edge.js
  var require_environment_is_ie_or_edge = __commonJS({
    "node_modules/core-js/internals/environment-is-ie-or-edge.js": function(exports, module) {
      "use strict";
      var UA = require_environment_user_agent();
      module.exports = /MSIE|Trident/.test(UA);
    }
  });

  // node_modules/core-js/internals/environment-webkit-version.js
  var require_environment_webkit_version = __commonJS({
    "node_modules/core-js/internals/environment-webkit-version.js": function(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      var webkit = userAgent.match(/AppleWebKit\/(\d+)\./);
      module.exports = !!webkit && +webkit[1];
    }
  });

  // node_modules/core-js/modules/es.array.sort.js
  var require_es_array_sort = __commonJS({
    "node_modules/core-js/modules/es.array.sort.js": function() {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var deletePropertyOrThrow = require_delete_property_or_throw();
      var toString = require_to_string();
      var fails = require_fails();
      var internalSort = require_array_sort();
      var arrayMethodIsStrict = require_array_method_is_strict();
      var FF = require_environment_ff_version();
      var IE_OR_EDGE = require_environment_is_ie_or_edge();
      var V8 = require_environment_v8_version();
      var WEBKIT = require_environment_webkit_version();
      var test = [];
      var nativeSort = uncurryThis(test.sort);
      var push = uncurryThis(test.push);
      var FAILS_ON_UNDEFINED = fails(function() {
        test.sort(void 0);
      });
      var FAILS_ON_NULL = fails(function() {
        test.sort(null);
      });
      var STRICT_METHOD = arrayMethodIsStrict("sort");
      var STABLE_SORT = !fails(function() {
        if (V8) return V8 < 70;
        if (FF && FF > 3) return;
        if (IE_OR_EDGE) return true;
        if (WEBKIT) return WEBKIT < 603;
        var result = "";
        var code, chr, value, index;
        for (code = 65; code < 76; code++) {
          chr = String.fromCharCode(code);
          switch (code) {
            case 66:
            case 69:
            case 70:
            case 72:
              value = 3;
              break;
            case 68:
            case 71:
              value = 4;
              break;
            default:
              value = 2;
          }
          for (index = 0; index < 47; index++) {
            test.push({ k: chr + index, v: value });
          }
        }
        test.sort(function(a, b) {
          return b.v - a.v;
        });
        for (index = 0; index < test.length; index++) {
          chr = test[index].k.charAt(0);
          if (result.charAt(result.length - 1) !== chr) result += chr;
        }
        return result !== "DGBEFHACIJK";
      });
      var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD || !STABLE_SORT;
      var getSortCompare = function(comparefn) {
        return function(x, y) {
          if (y === void 0) return -1;
          if (x === void 0) return 1;
          if (comparefn !== void 0) return +comparefn(x, y) || 0;
          var xString = toString(x);
          var yString = toString(y);
          return xString === yString ? 0 : xString > yString ? 1 : -1;
        };
      };
      $({ target: "Array", proto: true, forced: FORCED }, {
        sort: function sort(comparefn) {
          if (comparefn !== void 0) aCallable(comparefn);
          var array = toObject(this);
          if (STABLE_SORT) return comparefn === void 0 ? nativeSort(array) : nativeSort(array, comparefn);
          var items = [];
          var arrayLength = lengthOfArrayLike(array);
          var itemsLength, index;
          for (index = 0; index < arrayLength; index++) {
            if (index in array) push(items, array[index]);
          }
          internalSort(items, getSortCompare(comparefn));
          itemsLength = lengthOfArrayLike(items);
          index = 0;
          while (index < itemsLength) array[index] = items[index++];
          while (index < arrayLength) deletePropertyOrThrow(array, index++);
          return array;
        }
      });
    }
  });

  // node_modules/core-js/modules/es.array.splice.js
  var require_es_array_splice = __commonJS({
    "node_modules/core-js/modules/es.array.splice.js": function() {
      "use strict";
      var $ = require_export();
      var toObject = require_to_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var lengthOfArrayLike = require_length_of_array_like();
      var setArrayLength = require_array_set_length();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var arraySpeciesCreate = require_array_species_create();
      var createProperty = require_create_property();
      var deletePropertyOrThrow = require_delete_property_or_throw();
      var arrayMethodHasSpeciesSupport = require_array_method_has_species_support();
      var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("splice");
      var max = Math.max;
      var min = Math.min;
      $({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT }, {
        splice: function splice(start, deleteCount) {
          var O = toObject(this);
          var len = lengthOfArrayLike(O);
          var actualStart = toAbsoluteIndex(start, len);
          var argumentsLength = arguments.length;
          var insertCount, actualDeleteCount, A, k, from, to;
          if (argumentsLength === 0) {
            insertCount = actualDeleteCount = 0;
          } else if (argumentsLength === 1) {
            insertCount = 0;
            actualDeleteCount = len - actualStart;
          } else {
            insertCount = argumentsLength - 2;
            actualDeleteCount = min(max(toIntegerOrInfinity(deleteCount), 0), len - actualStart);
          }
          doesNotExceedSafeInteger(len + insertCount - actualDeleteCount);
          A = arraySpeciesCreate(O, actualDeleteCount);
          for (k = 0; k < actualDeleteCount; k++) {
            from = actualStart + k;
            if (from in O) createProperty(A, k, O[from]);
          }
          setArrayLength(A, actualDeleteCount);
          if (insertCount < actualDeleteCount) {
            for (k = actualStart; k < len - actualDeleteCount; k++) {
              from = k + actualDeleteCount;
              to = k + insertCount;
              if (from in O) O[to] = O[from];
              else deletePropertyOrThrow(O, to);
            }
            for (k = len; k > len - actualDeleteCount + insertCount; k--) deletePropertyOrThrow(O, k - 1);
          } else if (insertCount > actualDeleteCount) {
            for (k = len - actualDeleteCount; k > actualStart; k--) {
              from = k + actualDeleteCount - 1;
              to = k + insertCount - 1;
              if (from in O) O[to] = O[from];
              else deletePropertyOrThrow(O, to);
            }
          }
          for (k = 0; k < insertCount; k++) {
            O[k + actualStart] = arguments[k + 2];
          }
          setArrayLength(O, len - actualDeleteCount + insertCount);
          return A;
        }
      });
    }
  });

  // node_modules/core-js/internals/date-to-primitive.js
  var require_date_to_primitive = __commonJS({
    "node_modules/core-js/internals/date-to-primitive.js": function(exports, module) {
      "use strict";
      var anObject = require_an_object();
      var ordinaryToPrimitive = require_ordinary_to_primitive();
      var $TypeError = TypeError;
      module.exports = function(hint) {
        anObject(this);
        if (hint === "string" || hint === "default") hint = "string";
        else if (hint !== "number") throw new $TypeError("Incorrect hint");
        return ordinaryToPrimitive(this, hint);
      };
    }
  });

  // node_modules/core-js/modules/es.date.to-primitive.js
  var require_es_date_to_primitive = __commonJS({
    "node_modules/core-js/modules/es.date.to-primitive.js": function() {
      "use strict";
      var hasOwn = require_has_own_property();
      var defineBuiltIn = require_define_built_in();
      var dateToPrimitive = require_date_to_primitive();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
      var DatePrototype = Date.prototype;
      if (!hasOwn(DatePrototype, TO_PRIMITIVE)) {
        defineBuiltIn(DatePrototype, TO_PRIMITIVE, dateToPrimitive);
      }
    }
  });

  // node_modules/core-js/modules/es.function.name.js
  var require_es_function_name = __commonJS({
    "node_modules/core-js/modules/es.function.name.js": function() {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var FUNCTION_NAME_EXISTS = require_function_name().EXISTS;
      var uncurryThis = require_function_uncurry_this();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var FunctionPrototype = Function.prototype;
      var functionToString = uncurryThis(FunctionPrototype.toString);
      var nameRE = /function\b(?:\s|\/\*[\S\s]*?\*\/|\/\/[^\n\r]*[\n\r]+)*([^\s(/]*)/;
      var regExpExec = uncurryThis(nameRE.exec);
      var NAME = "name";
      if (DESCRIPTORS && !FUNCTION_NAME_EXISTS) {
        defineBuiltInAccessor(FunctionPrototype, NAME, {
          configurable: true,
          get: function() {
            try {
              return regExpExec(nameRE, functionToString(this))[1];
            } catch (error) {
              return "";
            }
          }
        });
      }
    }
  });

  // node_modules/core-js/internals/array-buffer-non-extensible.js
  var require_array_buffer_non_extensible = __commonJS({
    "node_modules/core-js/internals/array-buffer-non-extensible.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = fails(function() {
        if (typeof ArrayBuffer == "function") {
          var buffer = new ArrayBuffer(8);
          if (Object.isExtensible(buffer)) Object.defineProperty(buffer, "a", { value: 8 });
        }
      });
    }
  });

  // node_modules/core-js/internals/object-is-extensible.js
  var require_object_is_extensible = __commonJS({
    "node_modules/core-js/internals/object-is-extensible.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var isObject = require_is_object();
      var classof = require_classof_raw();
      var ARRAY_BUFFER_NON_EXTENSIBLE = require_array_buffer_non_extensible();
      var $isExtensible = Object.isExtensible;
      var FAILS_ON_PRIMITIVES = fails(function() {
        $isExtensible(1);
      });
      module.exports = FAILS_ON_PRIMITIVES || ARRAY_BUFFER_NON_EXTENSIBLE ? function isExtensible(it) {
        if (!isObject(it)) return false;
        if (ARRAY_BUFFER_NON_EXTENSIBLE && classof(it) === "ArrayBuffer") return false;
        return $isExtensible ? $isExtensible(it) : true;
      } : $isExtensible;
    }
  });

  // node_modules/core-js/internals/freezing.js
  var require_freezing = __commonJS({
    "node_modules/core-js/internals/freezing.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        return Object.isExtensible(Object.preventExtensions({}));
      });
    }
  });

  // node_modules/core-js/internals/internal-metadata.js
  var require_internal_metadata = __commonJS({
    "node_modules/core-js/internals/internal-metadata.js": function(exports, module) {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var hiddenKeys = require_hidden_keys();
      var isObject = require_is_object();
      var hasOwn = require_has_own_property();
      var defineProperty = require_object_define_property().f;
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertyNamesExternalModule = require_object_get_own_property_names_external();
      var isExtensible = require_object_is_extensible();
      var uid = require_uid();
      var FREEZING = require_freezing();
      var REQUIRED = false;
      var METADATA = uid("meta");
      var id = 0;
      var setMetadata = function(it) {
        defineProperty(it, METADATA, { value: {
          objectID: "O" + id++,
          // object ID
          weakData: {}
          // weak collections IDs
        } });
      };
      var fastKey = function(it, create) {
        if (!isObject(it)) return typeof it == "symbol" ? it : (typeof it == "string" ? "S" : "P") + it;
        if (!hasOwn(it, METADATA)) {
          if (!isExtensible(it)) return "F";
          if (!create) return "E";
          setMetadata(it);
        }
        return it[METADATA].objectID;
      };
      var getWeakData = function(it, create) {
        if (!hasOwn(it, METADATA)) {
          if (!isExtensible(it)) return true;
          if (!create) return false;
          setMetadata(it);
        }
        return it[METADATA].weakData;
      };
      var onFreeze = function(it) {
        if (FREEZING && REQUIRED && isExtensible(it) && !hasOwn(it, METADATA)) setMetadata(it);
        return it;
      };
      var enable = function() {
        meta.enable = function() {
        };
        REQUIRED = true;
        var getOwnPropertyNames = getOwnPropertyNamesModule.f;
        var splice = uncurryThis([].splice);
        var test = {};
        test[METADATA] = 1;
        if (getOwnPropertyNames(test).length) {
          getOwnPropertyNamesModule.f = function(it) {
            var result = getOwnPropertyNames(it);
            for (var i = 0, length = result.length; i < length; i++) {
              if (result[i] === METADATA) {
                splice(result, i, 1);
                break;
              }
            }
            return result;
          };
          $({ target: "Object", stat: true, forced: true }, {
            getOwnPropertyNames: getOwnPropertyNamesExternalModule.f
          });
        }
      };
      var meta = module.exports = {
        enable: enable,
        fastKey: fastKey,
        getWeakData: getWeakData,
        onFreeze: onFreeze
      };
      hiddenKeys[METADATA] = true;
    }
  });

  // node_modules/core-js/internals/iterate.js
  var require_iterate = __commonJS({
    "node_modules/core-js/internals/iterate.js": function(exports, module) {
      "use strict";
      var bind = require_function_bind_context();
      var call = require_function_call();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var lengthOfArrayLike = require_length_of_array_like();
      var isPrototypeOf = require_object_is_prototype_of();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var $TypeError = TypeError;
      var Result = function(stopped, result) {
        this.stopped = stopped;
        this.result = result;
      };
      var ResultPrototype = Result.prototype;
      module.exports = function(iterable, unboundFunction, options) {
        var that = options && options.that;
        var AS_ENTRIES = !!(options && options.AS_ENTRIES);
        var IS_RECORD = !!(options && options.IS_RECORD);
        var IS_ITERATOR = !!(options && options.IS_ITERATOR);
        var INTERRUPTED = !!(options && options.INTERRUPTED);
        var fn = bind(unboundFunction, that);
        var iterator, iterFn, index, length, result, next, step;
        var stop = function(condition) {
          var $iterator = iterator;
          iterator = void 0;
          if ($iterator) iteratorClose($iterator, "normal");
          return new Result(true, condition);
        };
        var callFn = function(value2) {
          if (AS_ENTRIES) {
            anObject(value2);
            return INTERRUPTED ? fn(value2[0], value2[1], stop) : fn(value2[0], value2[1]);
          }
          return INTERRUPTED ? fn(value2, stop) : fn(value2);
        };
        if (IS_RECORD) {
          iterator = iterable.iterator;
        } else if (IS_ITERATOR) {
          iterator = iterable;
        } else {
          iterFn = getIteratorMethod(iterable);
          if (!iterFn) throw new $TypeError(tryToString(iterable) + " is not iterable");
          if (isArrayIteratorMethod(iterFn)) {
            for (index = 0, length = lengthOfArrayLike(iterable); length > index; index++) {
              result = callFn(iterable[index]);
              if (result && isPrototypeOf(ResultPrototype, result)) return result;
            }
            return new Result(false);
          }
          iterator = getIterator(iterable, iterFn);
        }
        next = IS_RECORD ? iterable.next : iterator.next;
        while (!(step = call(next, iterator)).done) {
          var value = step.value;
          try {
            result = callFn(value);
          } catch (error) {
            if (iterator) iteratorClose(iterator, "throw", error);
            else throw error;
          }
          if (typeof result == "object" && result && isPrototypeOf(ResultPrototype, result)) return result;
        }
        return new Result(false);
      };
    }
  });

  // node_modules/core-js/internals/an-instance.js
  var require_an_instance = __commonJS({
    "node_modules/core-js/internals/an-instance.js": function(exports, module) {
      "use strict";
      var isPrototypeOf = require_object_is_prototype_of();
      var $TypeError = TypeError;
      module.exports = function(it, Prototype) {
        if (isPrototypeOf(Prototype, it)) return it;
        throw new $TypeError("Incorrect invocation");
      };
    }
  });

  // node_modules/core-js/internals/inherit-if-required.js
  var require_inherit_if_required = __commonJS({
    "node_modules/core-js/internals/inherit-if-required.js": function(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var setPrototypeOf = require_object_set_prototype_of();
      module.exports = function($this, dummy, Wrapper) {
        var NewTarget, NewTargetPrototype;
        if (
          // it can work only with native `setPrototypeOf`
          setPrototypeOf && // we haven't completely correct pre-ES6 way for getting `new.target`, so use this
          isCallable(NewTarget = dummy.constructor) && NewTarget !== Wrapper && isObject(NewTargetPrototype = NewTarget.prototype) && NewTargetPrototype !== Wrapper.prototype
        ) setPrototypeOf($this, NewTargetPrototype);
        return $this;
      };
    }
  });

  // node_modules/core-js/internals/collection.js
  var require_collection = __commonJS({
    "node_modules/core-js/internals/collection.js": function(exports, module) {
      "use strict";
      var $ = require_export();
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      var isForced = require_is_forced();
      var defineBuiltIn = require_define_built_in();
      var InternalMetadataModule = require_internal_metadata();
      var iterate = require_iterate();
      var anInstance = require_an_instance();
      var isCallable = require_is_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      var isObject = require_is_object();
      var fails = require_fails();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var setToStringTag = require_set_to_string_tag();
      var inheritIfRequired = require_inherit_if_required();
      module.exports = function(CONSTRUCTOR_NAME, wrapper, common) {
        var IS_MAP = CONSTRUCTOR_NAME.indexOf("Map") !== -1;
        var IS_WEAK = CONSTRUCTOR_NAME.indexOf("Weak") !== -1;
        var ADDER = IS_MAP ? "set" : "add";
        var NativeConstructor = globalThis2[CONSTRUCTOR_NAME];
        var NativePrototype = NativeConstructor && NativeConstructor.prototype;
        var Constructor = NativeConstructor;
        var exported = {};
        var fixMethod = function(KEY) {
          var uncurriedNativeMethod = uncurryThis(NativePrototype[KEY]);
          defineBuiltIn(
            NativePrototype,
            KEY,
            KEY === "add" ? function add(value) {
              uncurriedNativeMethod(this, value === 0 ? 0 : value);
              return this;
            } : KEY === "delete" ? function(key) {
              return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
            } : KEY === "get" ? function get(key) {
              return IS_WEAK && !isObject(key) ? void 0 : uncurriedNativeMethod(this, key === 0 ? 0 : key);
            } : KEY === "has" ? function has(key) {
              return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
            } : function set(key, value) {
              uncurriedNativeMethod(this, key === 0 ? 0 : key, value);
              return this;
            }
          );
        };
        var REPLACE = isForced(
          CONSTRUCTOR_NAME,
          !isCallable(NativeConstructor) || !(IS_WEAK || NativePrototype.forEach && !fails(function() {
            new NativeConstructor().entries().next();
          }))
        );
        if (REPLACE) {
          Constructor = common.getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER);
          InternalMetadataModule.enable();
        } else if (isForced(CONSTRUCTOR_NAME, true)) {
          var instance = new Constructor();
          var HASNT_CHAINING = instance[ADDER](IS_WEAK ? {} : -0, 1) !== instance;
          var THROWS_ON_PRIMITIVES = fails(function() {
            instance.has(1);
          });
          var ACCEPT_ITERABLES = checkCorrectnessOfIteration(function(iterable) {
            new NativeConstructor(iterable);
          });
          var BUGGY_ZERO = !IS_WEAK && fails(function() {
            var $instance = new NativeConstructor();
            var index = 5;
            while (index--) $instance[ADDER](index, index);
            return !$instance.has(-0);
          });
          if (!ACCEPT_ITERABLES) {
            Constructor = wrapper(function(dummy, iterable) {
              anInstance(dummy, NativePrototype);
              var that = inheritIfRequired(new NativeConstructor(), dummy, Constructor);
              if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], { that: that, AS_ENTRIES: IS_MAP });
              return that;
            });
            Constructor.prototype = NativePrototype;
            NativePrototype.constructor = Constructor;
          }
          if (THROWS_ON_PRIMITIVES || BUGGY_ZERO) {
            fixMethod("delete");
            fixMethod("has");
            IS_MAP && fixMethod("get");
          }
          if (BUGGY_ZERO || HASNT_CHAINING) fixMethod(ADDER);
          if (IS_WEAK && NativePrototype.clear) delete NativePrototype.clear;
        }
        exported[CONSTRUCTOR_NAME] = Constructor;
        $({ global: true, constructor: true, forced: Constructor !== NativeConstructor }, exported);
        setToStringTag(Constructor, CONSTRUCTOR_NAME);
        if (!IS_WEAK) common.setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP);
        return Constructor;
      };
    }
  });

  // node_modules/core-js/internals/define-built-ins.js
  var require_define_built_ins = __commonJS({
    "node_modules/core-js/internals/define-built-ins.js": function(exports, module) {
      "use strict";
      var defineBuiltIn = require_define_built_in();
      module.exports = function(target, src, options) {
        for (var key in src) defineBuiltIn(target, key, src[key], options);
        return target;
      };
    }
  });

  // node_modules/core-js/internals/set-species.js
  var require_set_species = __commonJS({
    "node_modules/core-js/internals/set-species.js": function(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var wellKnownSymbol = require_well_known_symbol();
      var DESCRIPTORS = require_descriptors();
      var SPECIES = wellKnownSymbol("species");
      module.exports = function(CONSTRUCTOR_NAME) {
        var Constructor = getBuiltIn(CONSTRUCTOR_NAME);
        if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
          defineBuiltInAccessor(Constructor, SPECIES, {
            configurable: true,
            get: function() {
              return this;
            }
          });
        }
      };
    }
  });

  // node_modules/core-js/internals/collection-strong.js
  var require_collection_strong = __commonJS({
    "node_modules/core-js/internals/collection-strong.js": function(exports, module) {
      "use strict";
      var create = require_object_create();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var defineBuiltIns = require_define_built_ins();
      var bind = require_function_bind_context();
      var anInstance = require_an_instance();
      var isNullOrUndefined = require_is_null_or_undefined();
      var iterate = require_iterate();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var setSpecies = require_set_species();
      var DESCRIPTORS = require_descriptors();
      var fastKey = require_internal_metadata().fastKey;
      var InternalStateModule = require_internal_state();
      var setInternalState = InternalStateModule.set;
      var internalStateGetterFor = InternalStateModule.getterFor;
      module.exports = {
        getConstructor: function(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
          var Constructor = wrapper(function(that, iterable) {
            anInstance(that, Prototype);
            setInternalState(that, {
              type: CONSTRUCTOR_NAME,
              index: create(null),
              first: null,
              last: null,
              size: 0
            });
            if (!DESCRIPTORS) that.size = 0;
            if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], { that: that, AS_ENTRIES: IS_MAP });
          });
          var Prototype = Constructor.prototype;
          var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var define = function(that, key, value) {
            var state = getInternalState(that);
            var entry = getEntry(that, key);
            var previous, index;
            if (entry) {
              entry.value = value;
            } else {
              state.last = entry = {
                index: index = fastKey(key, true),
                key: key,
                value: value,
                previous: previous = state.last,
                next: null,
                removed: false
              };
              if (!state.first) state.first = entry;
              if (previous) previous.next = entry;
              if (DESCRIPTORS) state.size++;
              else that.size++;
              if (index !== "F") state.index[index] = entry;
            }
            return that;
          };
          var getEntry = function(that, key) {
            var state = getInternalState(that);
            var index = fastKey(key);
            var entry;
            if (index !== "F") return state.index[index];
            for (entry = state.first; entry; entry = entry.next) {
              if (entry.key === key) return entry;
            }
          };
          defineBuiltIns(Prototype, {
            // `{ Map, Set }.prototype.clear()` methods
            // https://tc39.es/ecma262/#sec-map.prototype.clear
            // https://tc39.es/ecma262/#sec-set.prototype.clear
            clear: function clear() {
              var that = this;
              var state = getInternalState(that);
              var entry = state.first;
              while (entry) {
                entry.removed = true;
                if (entry.previous) entry.previous = entry.previous.next = null;
                entry = entry.next;
              }
              state.first = state.last = null;
              state.index = create(null);
              if (DESCRIPTORS) state.size = 0;
              else that.size = 0;
            },
            // `{ Map, Set }.prototype.delete(key)` methods
            // https://tc39.es/ecma262/#sec-map.prototype.delete
            // https://tc39.es/ecma262/#sec-set.prototype.delete
            "delete": function(key) {
              var that = this;
              var state = getInternalState(that);
              var entry = getEntry(that, key);
              if (entry) {
                var next = entry.next;
                var prev = entry.previous;
                delete state.index[entry.index];
                entry.removed = true;
                if (prev) prev.next = next;
                if (next) next.previous = prev;
                if (state.first === entry) state.first = next;
                if (state.last === entry) state.last = prev;
                if (DESCRIPTORS) state.size--;
                else that.size--;
              }
              return !!entry;
            },
            // `{ Map, Set }.prototype.forEach(callbackfn, thisArg = undefined)` methods
            // https://tc39.es/ecma262/#sec-map.prototype.foreach
            // https://tc39.es/ecma262/#sec-set.prototype.foreach
            forEach: function forEach(callbackfn) {
              var state = getInternalState(this);
              var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : void 0);
              var entry;
              while (entry = entry ? entry.next : state.first) {
                boundFunction(entry.value, entry.key, this);
                while (entry && entry.removed) entry = entry.previous;
              }
            },
            // `{ Map, Set}.prototype.has(key)` methods
            // https://tc39.es/ecma262/#sec-map.prototype.has
            // https://tc39.es/ecma262/#sec-set.prototype.has
            has: function has(key) {
              return !!getEntry(this, key);
            }
          });
          defineBuiltIns(Prototype, IS_MAP ? {
            // `Map.prototype.get(key)` method
            // https://tc39.es/ecma262/#sec-map.prototype.get
            get: function get(key) {
              var entry = getEntry(this, key);
              return entry && entry.value;
            },
            // `Map.prototype.set(key, value)` method
            // https://tc39.es/ecma262/#sec-map.prototype.set
            set: function set(key, value) {
              return define(this, key === 0 ? 0 : key, value);
            }
          } : {
            // `Set.prototype.add(value)` method
            // https://tc39.es/ecma262/#sec-set.prototype.add
            add: function add(value) {
              return define(this, value = value === 0 ? 0 : value, value);
            }
          });
          if (DESCRIPTORS) defineBuiltInAccessor(Prototype, "size", {
            configurable: true,
            get: function() {
              return getInternalState(this).size;
            }
          });
          return Constructor;
        },
        setStrong: function(Constructor, CONSTRUCTOR_NAME, IS_MAP) {
          var ITERATOR_NAME = CONSTRUCTOR_NAME + " Iterator";
          var getInternalCollectionState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var getInternalIteratorState = internalStateGetterFor(ITERATOR_NAME);
          defineIterator(Constructor, CONSTRUCTOR_NAME, function(iterated, kind) {
            setInternalState(this, {
              type: ITERATOR_NAME,
              target: iterated,
              state: getInternalCollectionState(iterated),
              kind: kind,
              last: null
            });
          }, function() {
            var state = getInternalIteratorState(this);
            var kind = state.kind;
            var entry = state.last;
            while (entry && entry.removed) entry = entry.previous;
            if (!state.target || !(state.last = entry = entry ? entry.next : state.state.first)) {
              state.target = null;
              return createIterResultObject(void 0, true);
            }
            if (kind === "keys") return createIterResultObject(entry.key, false);
            if (kind === "values") return createIterResultObject(entry.value, false);
            return createIterResultObject([entry.key, entry.value], false);
          }, IS_MAP ? "entries" : "values", !IS_MAP, true);
          setSpecies(CONSTRUCTOR_NAME);
        }
      };
    }
  });

  // node_modules/core-js/modules/es.map.constructor.js
  var require_es_map_constructor = __commonJS({
    "node_modules/core-js/modules/es.map.constructor.js": function() {
      "use strict";
      var collection = require_collection();
      var collectionStrong = require_collection_strong();
      collection("Map", function(init) {
        return function Map2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionStrong);
    }
  });

  // node_modules/core-js/modules/es.map.js
  var require_es_map = __commonJS({
    "node_modules/core-js/modules/es.map.js": function() {
      "use strict";
      require_es_map_constructor();
    }
  });

  // node_modules/core-js/modules/es.math.imul.js
  var require_es_math_imul = __commonJS({
    "node_modules/core-js/modules/es.math.imul.js": function() {
      "use strict";
      var $ = require_export();
      var fails = require_fails();
      var $imul = Math.imul;
      var FORCED = fails(function() {
        return $imul(4294967295, 5) !== -5 || $imul.length !== 2;
      });
      $({ target: "Math", stat: true, forced: FORCED }, {
        imul: function imul(x, y) {
          var UINT16 = 65535;
          var xn = +x;
          var yn = +y;
          var xl = UINT16 & xn;
          var yl = UINT16 & yn;
          return 0 | xl * yl + ((UINT16 & xn >>> 16) * yl + xl * (UINT16 & yn >>> 16) << 16 >>> 0);
        }
      });
    }
  });

  // node_modules/core-js/internals/whitespaces.js
  var require_whitespaces = __commonJS({
    "node_modules/core-js/internals/whitespaces.js": function(exports, module) {
      "use strict";
      module.exports = "	\n\v\f\r \xA0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";
    }
  });

  // node_modules/core-js/internals/string-trim.js
  var require_string_trim = __commonJS({
    "node_modules/core-js/internals/string-trim.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var requireObjectCoercible = require_require_object_coercible();
      var toString = require_to_string();
      var whitespaces = require_whitespaces();
      var replace = uncurryThis("".replace);
      var ltrim = RegExp("^[" + whitespaces + "]+");
      var rtrim = RegExp("(^|[^" + whitespaces + "])[" + whitespaces + "]+$");
      var createMethod = function(TYPE) {
        return function($this) {
          var string = toString(requireObjectCoercible($this));
          if (TYPE & 1) string = replace(string, ltrim, "");
          if (TYPE & 2) string = replace(string, rtrim, "$1");
          return string;
        };
      };
      module.exports = {
        // `String.prototype.{ trimLeft, trimStart }` methods
        // https://tc39.es/ecma262/#sec-string.prototype.trimstart
        start: createMethod(1),
        // `String.prototype.{ trimRight, trimEnd }` methods
        // https://tc39.es/ecma262/#sec-string.prototype.trimend
        end: createMethod(2),
        // `String.prototype.trim` method
        // https://tc39.es/ecma262/#sec-string.prototype.trim
        trim: createMethod(3)
      };
    }
  });

  // node_modules/core-js/modules/es.number.constructor.js
  var require_es_number_constructor = __commonJS({
    "node_modules/core-js/modules/es.number.constructor.js": function() {
      "use strict";
      var $ = require_export();
      var IS_PURE = require_is_pure();
      var DESCRIPTORS = require_descriptors();
      var globalThis2 = require_global_this();
      var path = require_path();
      var uncurryThis = require_function_uncurry_this();
      var isForced = require_is_forced();
      var hasOwn = require_has_own_property();
      var inheritIfRequired = require_inherit_if_required();
      var isPrototypeOf = require_object_is_prototype_of();
      var isSymbol = require_is_symbol();
      var toPrimitive = require_to_primitive();
      var fails = require_fails();
      var getOwnPropertyNames = require_object_get_own_property_names().f;
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var defineProperty = require_object_define_property().f;
      var thisNumberValue = require_this_number_value();
      var trim = require_string_trim().trim;
      var NUMBER = "Number";
      var NativeNumber = globalThis2[NUMBER];
      var PureNumberNamespace = path[NUMBER];
      var NumberPrototype = NativeNumber.prototype;
      var TypeError2 = globalThis2.TypeError;
      var stringSlice = uncurryThis("".slice);
      var charCodeAt = uncurryThis("".charCodeAt);
      var toNumeric = function(value) {
        var primValue = toPrimitive(value, "number");
        return typeof primValue == "bigint" ? primValue : toNumber(primValue);
      };
      var toNumber = function(argument) {
        var it = toPrimitive(argument, "number");
        var first, third, radix, maxCode, digits, length, index, code;
        if (isSymbol(it)) throw new TypeError2("Cannot convert a Symbol value to a number");
        if (typeof it == "string" && it.length > 2) {
          it = trim(it);
          first = charCodeAt(it, 0);
          if (first === 43 || first === 45) {
            third = charCodeAt(it, 2);
            if (third === 88 || third === 120) return NaN;
          } else if (first === 48) {
            switch (charCodeAt(it, 1)) {
              // fast equal of /^0b[01]+$/i
              case 66:
              case 98:
                radix = 2;
                maxCode = 49;
                break;
              // fast equal of /^0o[0-7]+$/i
              case 79:
              case 111:
                radix = 8;
                maxCode = 55;
                break;
              default:
                return +it;
            }
            digits = stringSlice(it, 2);
            length = digits.length;
            for (index = 0; index < length; index++) {
              code = charCodeAt(digits, index);
              if (code < 48 || code > maxCode) return NaN;
            }
            return parseInt(digits, radix);
          }
        }
        return +it;
      };
      var FORCED = isForced(NUMBER, !NativeNumber(" 0o1") || !NativeNumber("0b1") || NativeNumber("+0x1"));
      var calledWithNew = function(dummy) {
        return isPrototypeOf(NumberPrototype, dummy) && fails(function() {
          thisNumberValue(dummy);
        });
      };
      var NumberWrapper = function Number2(value) {
        var n = arguments.length < 1 ? 0 : NativeNumber(toNumeric(value));
        return calledWithNew(this) ? inheritIfRequired(Object(n), this, NumberWrapper) : n;
      };
      NumberWrapper.prototype = NumberPrototype;
      if (FORCED && !IS_PURE) NumberPrototype.constructor = NumberWrapper;
      $({ global: true, constructor: true, wrap: true, forced: FORCED }, {
        Number: NumberWrapper
      });
      var copyConstructorProperties = function(target, source) {
        for (var keys = DESCRIPTORS ? getOwnPropertyNames(source) : (
          // ES3:
          "MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,isFinite,isInteger,isNaN,isSafeInteger,parseFloat,parseInt,fromString,range".split(",")
        ), j = 0, key; keys.length > j; j++) {
          if (hasOwn(source, key = keys[j]) && !hasOwn(target, key)) {
            defineProperty(target, key, getOwnPropertyDescriptor(source, key));
          }
        }
      };
      if (IS_PURE && PureNumberNamespace) copyConstructorProperties(path[NUMBER], PureNumberNamespace);
      if (FORCED || IS_PURE) copyConstructorProperties(path[NUMBER], NativeNumber);
    }
  });

  // node_modules/core-js/internals/is-integral-number.js
  var require_is_integral_number = __commonJS({
    "node_modules/core-js/internals/is-integral-number.js": function(exports, module) {
      "use strict";
      var isObject = require_is_object();
      var floor = Math.floor;
      module.exports = Number.isInteger || function isInteger(it) {
        return !isObject(it) && isFinite(it) && floor(it) === it;
      };
    }
  });

  // node_modules/core-js/modules/es.number.is-integer.js
  var require_es_number_is_integer = __commonJS({
    "node_modules/core-js/modules/es.number.is-integer.js": function() {
      "use strict";
      var $ = require_export();
      var isIntegralNumber = require_is_integral_number();
      $({ target: "Number", stat: true }, {
        isInteger: isIntegralNumber
      });
    }
  });

  // node_modules/core-js/internals/object-assign.js
  var require_object_assign = __commonJS({
    "node_modules/core-js/internals/object-assign.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var uncurryThis = require_function_uncurry_this();
      var call = require_function_call();
      var fails = require_fails();
      var objectKeys = require_object_keys();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var toObject = require_to_object();
      var IndexedObject = require_indexed_object();
      var $assign = Object.assign;
      var defineProperty = Object.defineProperty;
      var concat = uncurryThis([].concat);
      module.exports = !$assign || fails(function() {
        if (DESCRIPTORS && $assign({ b: 1 }, $assign(defineProperty({}, "a", {
          enumerable: true,
          get: function() {
            defineProperty(this, "b", {
              value: 3,
              enumerable: false
            });
          }
        }), { b: 2 })).b !== 1) return true;
        var A = {};
        var B = {};
        var symbol = Symbol("assign detection");
        var alphabet = "abcdefghijklmnopqrst";
        A[symbol] = 7;
        alphabet.split("").forEach(function(chr) {
          B[chr] = chr;
        });
        return $assign({}, A)[symbol] !== 7 || objectKeys($assign({}, B)).join("") !== alphabet;
      }) ? function assign(target, source) {
        var T = toObject(target);
        var argumentsLength = arguments.length;
        var index = 1;
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        var propertyIsEnumerable = propertyIsEnumerableModule.f;
        while (argumentsLength > index) {
          var S = IndexedObject(arguments[index++]);
          var keys = getOwnPropertySymbols ? concat(objectKeys(S), getOwnPropertySymbols(S)) : objectKeys(S);
          var length = keys.length;
          var j = 0;
          var key;
          while (length > j) {
            key = keys[j++];
            if (!DESCRIPTORS || call(propertyIsEnumerable, S, key)) T[key] = S[key];
          }
        }
        return T;
      } : $assign;
    }
  });

  // node_modules/core-js/modules/es.object.assign.js
  var require_es_object_assign = __commonJS({
    "node_modules/core-js/modules/es.object.assign.js": function() {
      "use strict";
      var $ = require_export();
      var assign = require_object_assign();
      $({ target: "Object", stat: true, arity: 2, forced: Object.assign !== assign }, {
        assign: assign
      });
    }
  });

  // node_modules/core-js/modules/es.object.from-entries.js
  var require_es_object_from_entries = __commonJS({
    "node_modules/core-js/modules/es.object.from-entries.js": function() {
      "use strict";
      var $ = require_export();
      var iterate = require_iterate();
      var createProperty = require_create_property();
      $({ target: "Object", stat: true }, {
        fromEntries: function fromEntries(iterable) {
          var obj = {};
          iterate(iterable, function(k, v) {
            createProperty(obj, k, v);
          }, { AS_ENTRIES: true });
          return obj;
        }
      });
    }
  });

  // node_modules/core-js/modules/es.object.get-own-property-names.js
  var require_es_object_get_own_property_names = __commonJS({
    "node_modules/core-js/modules/es.object.get-own-property-names.js": function() {
      "use strict";
      var $ = require_export();
      var fails = require_fails();
      var getOwnPropertyNames = require_object_get_own_property_names_external().f;
      var FAILS_ON_PRIMITIVES = fails(function() {
        return !Object.getOwnPropertyNames(1);
      });
      $({ target: "Object", stat: true, forced: FAILS_ON_PRIMITIVES }, {
        getOwnPropertyNames: getOwnPropertyNames
      });
    }
  });

  // node_modules/core-js/modules/es.object.keys.js
  var require_es_object_keys = __commonJS({
    "node_modules/core-js/modules/es.object.keys.js": function() {
      "use strict";
      var $ = require_export();
      var toObject = require_to_object();
      var nativeKeys = require_object_keys();
      var fails = require_fails();
      var FAILS_ON_PRIMITIVES = fails(function() {
        nativeKeys(1);
      });
      $({ target: "Object", stat: true, forced: FAILS_ON_PRIMITIVES }, {
        keys: function keys(it) {
          return nativeKeys(toObject(it));
        }
      });
    }
  });

  // node_modules/core-js/internals/object-to-string.js
  var require_object_to_string = __commonJS({
    "node_modules/core-js/internals/object-to-string.js": function(exports, module) {
      "use strict";
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var classof = require_classof();
      module.exports = TO_STRING_TAG_SUPPORT ? {}.toString : function toString() {
        return "[object " + classof(this) + "]";
      };
    }
  });

  // node_modules/core-js/modules/es.object.to-string.js
  var require_es_object_to_string = __commonJS({
    "node_modules/core-js/modules/es.object.to-string.js": function() {
      "use strict";
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var defineBuiltIn = require_define_built_in();
      var toString = require_object_to_string();
      if (!TO_STRING_TAG_SUPPORT) {
        defineBuiltIn(Object.prototype, "toString", toString, { unsafe: true });
      }
    }
  });

  // node_modules/core-js/internals/object-to-array.js
  var require_object_to_array = __commonJS({
    "node_modules/core-js/internals/object-to-array.js": function(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var uncurryThis = require_function_uncurry_this();
      var objectGetPrototypeOf = require_object_get_prototype_of();
      var objectKeys = require_object_keys();
      var toIndexedObject = require_to_indexed_object();
      var $propertyIsEnumerable = require_object_property_is_enumerable().f;
      var propertyIsEnumerable = uncurryThis($propertyIsEnumerable);
      var push = uncurryThis([].push);
      var IE_BUG = DESCRIPTORS && fails(function() {
        var O = /* @__PURE__ */ Object.create(null);
        O[2] = 2;
        return !propertyIsEnumerable(O, 2);
      });
      var createMethod = function(TO_ENTRIES) {
        return function(it) {
          var O = toIndexedObject(it);
          var keys = objectKeys(O);
          var IE_WORKAROUND = IE_BUG && objectGetPrototypeOf(O) === null;
          var length = keys.length;
          var i = 0;
          var result = [];
          var key;
          while (length > i) {
            key = keys[i++];
            if (!DESCRIPTORS || (IE_WORKAROUND ? key in O : propertyIsEnumerable(O, key))) {
              push(result, TO_ENTRIES ? [key, O[key]] : O[key]);
            }
          }
          return result;
        };
      };
      module.exports = {
        // `Object.entries` method
        // https://tc39.es/ecma262/#sec-object.entries
        entries: createMethod(true),
        // `Object.values` method
        // https://tc39.es/ecma262/#sec-object.values
        values: createMethod(false)
      };
    }
  });

  // node_modules/core-js/modules/es.object.values.js
  var require_es_object_values = __commonJS({
    "node_modules/core-js/modules/es.object.values.js": function() {
      "use strict";
      var $ = require_export();
      var $values = require_object_to_array().values;
      $({ target: "Object", stat: true }, {
        values: function values(O) {
          return $values(O);
        }
      });
    }
  });

  // node_modules/core-js/internals/regexp-flags.js
  var require_regexp_flags = __commonJS({
    "node_modules/core-js/internals/regexp-flags.js": function(exports, module) {
      "use strict";
      var anObject = require_an_object();
      module.exports = function() {
        var that = anObject(this);
        var result = "";
        if (that.hasIndices) result += "d";
        if (that.global) result += "g";
        if (that.ignoreCase) result += "i";
        if (that.multiline) result += "m";
        if (that.dotAll) result += "s";
        if (that.unicode) result += "u";
        if (that.unicodeSets) result += "v";
        if (that.sticky) result += "y";
        return result;
      };
    }
  });

  // node_modules/core-js/internals/regexp-sticky-helpers.js
  var require_regexp_sticky_helpers = __commonJS({
    "node_modules/core-js/internals/regexp-sticky-helpers.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $RegExp = globalThis2.RegExp;
      var UNSUPPORTED_Y = fails(function() {
        var re = $RegExp("a", "y");
        re.lastIndex = 2;
        return re.exec("abcd") !== null;
      });
      var MISSED_STICKY = UNSUPPORTED_Y || fails(function() {
        return !$RegExp("a", "y").sticky;
      });
      var BROKEN_CARET = UNSUPPORTED_Y || fails(function() {
        var re = $RegExp("^r", "gy");
        re.lastIndex = 2;
        return re.exec("str") !== null;
      });
      module.exports = {
        BROKEN_CARET: BROKEN_CARET,
        MISSED_STICKY: MISSED_STICKY,
        UNSUPPORTED_Y: UNSUPPORTED_Y
      };
    }
  });

  // node_modules/core-js/internals/regexp-unsupported-dot-all.js
  var require_regexp_unsupported_dot_all = __commonJS({
    "node_modules/core-js/internals/regexp-unsupported-dot-all.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $RegExp = globalThis2.RegExp;
      module.exports = fails(function() {
        var re = $RegExp(".", "s");
        return !(re.dotAll && re.test("\n") && re.flags === "s");
      });
    }
  });

  // node_modules/core-js/internals/regexp-unsupported-ncg.js
  var require_regexp_unsupported_ncg = __commonJS({
    "node_modules/core-js/internals/regexp-unsupported-ncg.js": function(exports, module) {
      "use strict";
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $RegExp = globalThis2.RegExp;
      module.exports = fails(function() {
        var re = $RegExp("(?<a>b)", "g");
        return re.exec("b").groups.a !== "b" || "b".replace(re, "$<a>c") !== "bc";
      });
    }
  });

  // node_modules/core-js/internals/regexp-exec.js
  var require_regexp_exec = __commonJS({
    "node_modules/core-js/internals/regexp-exec.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var toString = require_to_string();
      var regexpFlags = require_regexp_flags();
      var stickyHelpers = require_regexp_sticky_helpers();
      var shared = require_shared();
      var create = require_object_create();
      var getInternalState = require_internal_state().get;
      var UNSUPPORTED_DOT_ALL = require_regexp_unsupported_dot_all();
      var UNSUPPORTED_NCG = require_regexp_unsupported_ncg();
      var nativeReplace = shared("native-string-replace", String.prototype.replace);
      var nativeExec = RegExp.prototype.exec;
      var patchedExec = nativeExec;
      var charAt = uncurryThis("".charAt);
      var indexOf = uncurryThis("".indexOf);
      var replace = uncurryThis("".replace);
      var stringSlice = uncurryThis("".slice);
      var UPDATES_LAST_INDEX_WRONG = function() {
        var re1 = /a/;
        var re2 = /b*/g;
        call(nativeExec, re1, "a");
        call(nativeExec, re2, "a");
        return re1.lastIndex !== 0 || re2.lastIndex !== 0;
      }();
      var UNSUPPORTED_Y = stickyHelpers.BROKEN_CARET;
      var NPCG_INCLUDED = /()??/.exec("")[1] !== void 0;
      var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG;
      var setGroups = function(re, groups) {
        var object = re.groups = create(null);
        for (var i = 0; i < groups.length; i++) {
          var group = groups[i];
          object[group[0]] = re[group[1]];
        }
      };
      if (PATCH) {
        patchedExec = function exec(string) {
          var re = this;
          var state = getInternalState(re);
          var str = toString(string);
          var raw = state.raw;
          var result, reCopy, lastIndex;
          if (raw) {
            raw.lastIndex = re.lastIndex;
            result = call(patchedExec, raw, str);
            re.lastIndex = raw.lastIndex;
            if (result && state.groups) setGroups(result, state.groups);
            return result;
          }
          var groups = state.groups;
          var sticky = UNSUPPORTED_Y && re.sticky;
          var flags = call(regexpFlags, re);
          var source = re.source;
          var charsAdded = 0;
          var strCopy = str;
          if (sticky) {
            flags = replace(flags, "y", "");
            if (indexOf(flags, "g") === -1) {
              flags += "g";
            }
            strCopy = stringSlice(str, re.lastIndex);
            var prevChar = re.lastIndex > 0 && charAt(str, re.lastIndex - 1);
            if (re.lastIndex > 0 && (!re.multiline || re.multiline && prevChar !== "\n" && prevChar !== "\r" && prevChar !== "\u2028" && prevChar !== "\u2029")) {
              source = "(?: (?:" + source + "))";
              strCopy = " " + strCopy;
              charsAdded++;
            }
            reCopy = new RegExp("^(?:" + source + ")", flags);
          }
          if (NPCG_INCLUDED) {
            reCopy = new RegExp("^" + source + "$(?!\\s)", flags);
          }
          if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;
          var match = call(nativeExec, sticky ? reCopy : re, strCopy);
          if (sticky) {
            if (match) {
              match.input = str;
              match[0] = stringSlice(match[0], charsAdded);
              match.index = re.lastIndex;
              re.lastIndex += match[0].length;
            } else re.lastIndex = 0;
          } else if (UPDATES_LAST_INDEX_WRONG && match) {
            re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
          }
          if (NPCG_INCLUDED && match && match.length > 1) {
            call(nativeReplace, match[0], reCopy, function() {
              for (var i = 1; i < arguments.length - 2; i++) {
                if (arguments[i] === void 0) match[i] = void 0;
              }
            });
          }
          if (match && groups) setGroups(match, groups);
          return match;
        };
      }
      module.exports = patchedExec;
    }
  });

  // node_modules/core-js/modules/es.regexp.exec.js
  var require_es_regexp_exec = __commonJS({
    "node_modules/core-js/modules/es.regexp.exec.js": function() {
      "use strict";
      var $ = require_export();
      var exec = require_regexp_exec();
      $({ target: "RegExp", proto: true, forced: /./.exec !== exec }, {
        exec: exec
      });
    }
  });

  // node_modules/core-js/internals/regexp-flags-detection.js
  var require_regexp_flags_detection = __commonJS({
    "node_modules/core-js/internals/regexp-flags-detection.js": function(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var fails = require_fails();
      var RegExp2 = globalThis2.RegExp;
      var FLAGS_GETTER_IS_CORRECT = !fails(function() {
        var INDICES_SUPPORT = true;
        try {
          RegExp2(".", "d");
        } catch (error) {
          INDICES_SUPPORT = false;
        }
        var O = {};
        var calls = "";
        var expected = INDICES_SUPPORT ? "dgimsy" : "gimsy";
        var addGetter = function(key2, chr) {
          Object.defineProperty(O, key2, { get: function() {
            calls += chr;
            return true;
          } });
        };
        var pairs = {
          dotAll: "s",
          global: "g",
          ignoreCase: "i",
          multiline: "m",
          sticky: "y"
        };
        if (INDICES_SUPPORT) pairs.hasIndices = "d";
        for (var key in pairs) addGetter(key, pairs[key]);
        var result = Object.getOwnPropertyDescriptor(RegExp2.prototype, "flags").get.call(O);
        return result !== expected || calls !== expected;
      });
      module.exports = { correct: FLAGS_GETTER_IS_CORRECT };
    }
  });

  // node_modules/core-js/internals/regexp-get-flags.js
  var require_regexp_get_flags = __commonJS({
    "node_modules/core-js/internals/regexp-get-flags.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var hasOwn = require_has_own_property();
      var isPrototypeOf = require_object_is_prototype_of();
      var regExpFlagsDetection = require_regexp_flags_detection();
      var regExpFlagsGetterImplementation = require_regexp_flags();
      var RegExpPrototype = RegExp.prototype;
      module.exports = regExpFlagsDetection.correct ? function(it) {
        return it.flags;
      } : function(it) {
        return !regExpFlagsDetection.correct && isPrototypeOf(RegExpPrototype, it) && !hasOwn(it, "flags") ? call(regExpFlagsGetterImplementation, it) : it.flags;
      };
    }
  });

  // node_modules/core-js/modules/es.regexp.to-string.js
  var require_es_regexp_to_string = __commonJS({
    "node_modules/core-js/modules/es.regexp.to-string.js": function() {
      "use strict";
      var PROPER_FUNCTION_NAME = require_function_name().PROPER;
      var defineBuiltIn = require_define_built_in();
      var anObject = require_an_object();
      var $toString = require_to_string();
      var fails = require_fails();
      var getRegExpFlags = require_regexp_get_flags();
      var TO_STRING = "toString";
      var RegExpPrototype = RegExp.prototype;
      var nativeToString = RegExpPrototype[TO_STRING];
      var NOT_GENERIC = fails(function() {
        return nativeToString.call({ source: "a", flags: "b" }) !== "/a/b";
      });
      var INCORRECT_NAME = PROPER_FUNCTION_NAME && nativeToString.name !== TO_STRING;
      if (NOT_GENERIC || INCORRECT_NAME) {
        defineBuiltIn(RegExpPrototype, TO_STRING, function toString() {
          var R = anObject(this);
          var pattern = $toString(R.source);
          var flags = $toString(getRegExpFlags(R));
          return "/" + pattern + "/" + flags;
        }, { unsafe: true });
      }
    }
  });

  // node_modules/core-js/modules/es.set.constructor.js
  var require_es_set_constructor = __commonJS({
    "node_modules/core-js/modules/es.set.constructor.js": function() {
      "use strict";
      var collection = require_collection();
      var collectionStrong = require_collection_strong();
      collection("Set", function(init) {
        return function Set2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      }, collectionStrong);
    }
  });

  // node_modules/core-js/modules/es.set.js
  var require_es_set = __commonJS({
    "node_modules/core-js/modules/es.set.js": function() {
      "use strict";
      require_es_set_constructor();
    }
  });

  // node_modules/core-js/internals/is-regexp.js
  var require_is_regexp = __commonJS({
    "node_modules/core-js/internals/is-regexp.js": function(exports, module) {
      "use strict";
      var isObject = require_is_object();
      var classof = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module.exports = function(it) {
        var isRegExp;
        return isObject(it) && ((isRegExp = it[MATCH]) !== void 0 ? !!isRegExp : classof(it) === "RegExp");
      };
    }
  });

  // node_modules/core-js/internals/not-a-regexp.js
  var require_not_a_regexp = __commonJS({
    "node_modules/core-js/internals/not-a-regexp.js": function(exports, module) {
      "use strict";
      var isRegExp = require_is_regexp();
      var $TypeError = TypeError;
      module.exports = function(it) {
        if (isRegExp(it)) {
          throw new $TypeError("The method doesn't accept regular expressions");
        }
        return it;
      };
    }
  });

  // node_modules/core-js/internals/correct-is-regexp-logic.js
  var require_correct_is_regexp_logic = __commonJS({
    "node_modules/core-js/internals/correct-is-regexp-logic.js": function(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module.exports = function(METHOD_NAME) {
        var regexp = /./;
        try {
          "/./"[METHOD_NAME](regexp);
        } catch (error1) {
          try {
            regexp[MATCH] = false;
            return "/./"[METHOD_NAME](regexp);
          } catch (error2) {
          }
        }
        return false;
      };
    }
  });

  // node_modules/core-js/modules/es.string.includes.js
  var require_es_string_includes = __commonJS({
    "node_modules/core-js/modules/es.string.includes.js": function() {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var notARegExp = require_not_a_regexp();
      var requireObjectCoercible = require_require_object_coercible();
      var toString = require_to_string();
      var correctIsRegExpLogic = require_correct_is_regexp_logic();
      var stringIndexOf = uncurryThis("".indexOf);
      $({ target: "String", proto: true, forced: !correctIsRegExpLogic("includes") }, {
        includes: function includes(searchString) {
          return !!~stringIndexOf(
            toString(requireObjectCoercible(this)),
            toString(notARegExp(searchString)),
            arguments.length > 1 ? arguments[1] : void 0
          );
        }
      });
    }
  });

  // node_modules/core-js/internals/string-multibyte.js
  var require_string_multibyte = __commonJS({
    "node_modules/core-js/internals/string-multibyte.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var charAt = uncurryThis("".charAt);
      var charCodeAt = uncurryThis("".charCodeAt);
      var stringSlice = uncurryThis("".slice);
      var createMethod = function(CONVERT_TO_STRING) {
        return function($this, pos) {
          var S = toString(requireObjectCoercible($this));
          var position = toIntegerOrInfinity(pos);
          var size = S.length;
          var first, second;
          if (position < 0 || position >= size) return CONVERT_TO_STRING ? "" : void 0;
          first = charCodeAt(S, position);
          return first < 55296 || first > 56319 || position + 1 === size || (second = charCodeAt(S, position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ? charAt(S, position) : first : CONVERT_TO_STRING ? stringSlice(S, position, position + 2) : (first - 55296 << 10) + (second - 56320) + 65536;
        };
      };
      module.exports = {
        // `String.prototype.codePointAt` method
        // https://tc39.es/ecma262/#sec-string.prototype.codepointat
        codeAt: createMethod(false),
        // `String.prototype.at` method
        // https://github.com/mathiasbynens/String.prototype.at
        charAt: createMethod(true)
      };
    }
  });

  // node_modules/core-js/modules/es.string.iterator.js
  var require_es_string_iterator = __commonJS({
    "node_modules/core-js/modules/es.string.iterator.js": function() {
      "use strict";
      var charAt = require_string_multibyte().charAt;
      var toString = require_to_string();
      var InternalStateModule = require_internal_state();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var STRING_ITERATOR = "String Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);
      defineIterator(String, "String", function(iterated) {
        setInternalState(this, {
          type: STRING_ITERATOR,
          string: toString(iterated),
          index: 0
        });
      }, function next() {
        var state = getInternalState(this);
        var string = state.string;
        var index = state.index;
        var point;
        if (index >= string.length) return createIterResultObject(void 0, true);
        point = charAt(string, index);
        state.index += point.length;
        return createIterResultObject(point, false);
      });
    }
  });

  // node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js
  var require_fix_regexp_well_known_symbol_logic = __commonJS({
    "node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js": function(exports, module) {
      "use strict";
      require_es_regexp_exec();
      var call = require_function_call();
      var defineBuiltIn = require_define_built_in();
      var regexpExec = require_regexp_exec();
      var fails = require_fails();
      var wellKnownSymbol = require_well_known_symbol();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var SPECIES = wellKnownSymbol("species");
      var RegExpPrototype = RegExp.prototype;
      module.exports = function(KEY, exec, FORCED, SHAM) {
        var SYMBOL = wellKnownSymbol(KEY);
        var DELEGATES_TO_SYMBOL = !fails(function() {
          var O = {};
          O[SYMBOL] = function() {
            return 7;
          };
          return ""[KEY](O) !== 7;
        });
        var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function() {
          var execCalled = false;
          var re = /a/;
          if (KEY === "split") {
            var constructor = {};
            constructor[SPECIES] = function() {
              return re;
            };
            re = { constructor: constructor, flags: "" };
            re[SYMBOL] = /./[SYMBOL];
          }
          re.exec = function() {
            execCalled = true;
            return null;
          };
          re[SYMBOL]("");
          return !execCalled;
        });
        if (!DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || FORCED) {
          var nativeRegExpMethod = /./[SYMBOL];
          var methods = exec(SYMBOL, ""[KEY], function(nativeMethod, regexp, str, arg2, forceStringMethod) {
            var $exec = regexp.exec;
            if ($exec === regexpExec || $exec === RegExpPrototype.exec) {
              if (DELEGATES_TO_SYMBOL && !forceStringMethod) {
                return { done: true, value: call(nativeRegExpMethod, regexp, str, arg2) };
              }
              return { done: true, value: call(nativeMethod, str, regexp, arg2) };
            }
            return { done: false };
          });
          defineBuiltIn(String.prototype, KEY, methods[0]);
          defineBuiltIn(RegExpPrototype, SYMBOL, methods[1]);
        }
        if (SHAM) createNonEnumerableProperty(RegExpPrototype[SYMBOL], "sham", true);
      };
    }
  });

  // node_modules/core-js/internals/advance-string-index.js
  var require_advance_string_index = __commonJS({
    "node_modules/core-js/internals/advance-string-index.js": function(exports, module) {
      "use strict";
      var charAt = require_string_multibyte().charAt;
      module.exports = function(S, index, unicode) {
        return index + (unicode ? charAt(S, index).length || 1 : 1);
      };
    }
  });

  // node_modules/core-js/internals/regexp-exec-abstract.js
  var require_regexp_exec_abstract = __commonJS({
    "node_modules/core-js/internals/regexp-exec-abstract.js": function(exports, module) {
      "use strict";
      var call = require_function_call();
      var anObject = require_an_object();
      var isCallable = require_is_callable();
      var classof = require_classof_raw();
      var regexpExec = require_regexp_exec();
      var $TypeError = TypeError;
      module.exports = function(R, S) {
        var exec = R.exec;
        if (isCallable(exec)) {
          var result = call(exec, R, S);
          if (result !== null) anObject(result);
          return result;
        }
        if (classof(R) === "RegExp") return call(regexpExec, R, S);
        throw new $TypeError("RegExp#exec called on incompatible receiver");
      };
    }
  });

  // node_modules/core-js/modules/es.string.match.js
  var require_es_string_match = __commonJS({
    "node_modules/core-js/modules/es.string.match.js": function() {
      "use strict";
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var anObject = require_an_object();
      var isObject = require_is_object();
      var toLength = require_to_length();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var getMethod = require_get_method();
      var advanceStringIndex = require_advance_string_index();
      var getRegExpFlags = require_regexp_get_flags();
      var regExpExec = require_regexp_exec_abstract();
      var stringIndexOf = uncurryThis("".indexOf);
      fixRegExpWellKnownSymbolLogic("match", function(MATCH, nativeMatch, maybeCallNative) {
        return [
          // `String.prototype.match` method
          // https://tc39.es/ecma262/#sec-string.prototype.match
          function match(regexp) {
            var O = requireObjectCoercible(this);
            var matcher = isObject(regexp) ? getMethod(regexp, MATCH) : void 0;
            if (matcher) return call(matcher, regexp, O);
            var S = toString(O);
            return new RegExp(regexp)[MATCH](S);
          },
          // `RegExp.prototype[@@match]` method
          // https://tc39.es/ecma262/#sec-regexp.prototype-@@match
          function(string) {
            var rx = anObject(this);
            var S = toString(string);
            var res = maybeCallNative(nativeMatch, rx, S);
            if (res.done) return res.value;
            var flags = toString(getRegExpFlags(rx));
            if (!~stringIndexOf(flags, "g")) return regExpExec(rx, S);
            var fullUnicode = !!~stringIndexOf(flags, "u") || !!~stringIndexOf(flags, "v");
            rx.lastIndex = 0;
            var A = [];
            var n = 0;
            var result;
            while ((result = regExpExec(rx, S)) !== null) {
              var matchStr = toString(result[0]);
              A[n] = matchStr;
              if (matchStr === "") rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
              n++;
            }
            return n === 0 ? null : A;
          }
        ];
      });
    }
  });

  // node_modules/core-js/internals/string-repeat.js
  var require_string_repeat = __commonJS({
    "node_modules/core-js/internals/string-repeat.js": function(exports, module) {
      "use strict";
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var $RangeError = RangeError;
      var floor = Math.floor;
      module.exports = function repeat(count) {
        var str = toString(requireObjectCoercible(this));
        var result = "";
        var n = toIntegerOrInfinity(count);
        if (n < 0 || n === Infinity) throw new $RangeError("Wrong number of repetitions");
        for (; n > 0; (n = floor(n / 2)) && (str += str)) if (n % 2) result += str;
        return result;
      };
    }
  });

  // node_modules/core-js/internals/string-pad.js
  var require_string_pad = __commonJS({
    "node_modules/core-js/internals/string-pad.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toLength = require_to_length();
      var toString = require_to_string();
      var $repeat = require_string_repeat();
      var requireObjectCoercible = require_require_object_coercible();
      var repeat = uncurryThis($repeat);
      var stringSlice = uncurryThis("".slice);
      var ceil = Math.ceil;
      var createMethod = function(IS_END) {
        return function($this, maxLength, fillString) {
          var S = toString(requireObjectCoercible($this));
          var intMaxLength = toLength(maxLength);
          var stringLength = S.length;
          if (intMaxLength <= stringLength) return S;
          var fillStr = fillString === void 0 ? " " : toString(fillString);
          var fillLen, stringFiller;
          if (fillStr === "") return S;
          fillLen = intMaxLength - stringLength;
          stringFiller = repeat(fillStr, ceil(fillLen / fillStr.length));
          if (stringFiller.length > fillLen) stringFiller = stringSlice(stringFiller, 0, fillLen);
          return IS_END ? S + stringFiller : stringFiller + S;
        };
      };
      module.exports = {
        // `String.prototype.padStart` method
        // https://tc39.es/ecma262/#sec-string.prototype.padstart
        start: createMethod(false),
        // `String.prototype.padEnd` method
        // https://tc39.es/ecma262/#sec-string.prototype.padend
        end: createMethod(true)
      };
    }
  });

  // node_modules/core-js/internals/string-pad-webkit-bug.js
  var require_string_pad_webkit_bug = __commonJS({
    "node_modules/core-js/internals/string-pad-webkit-bug.js": function(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      module.exports = /Version\/10(?:\.\d+){1,2}(?: [\w./]+)?(?: Mobile\/\w+)? Safari\//.test(userAgent);
    }
  });

  // node_modules/core-js/modules/es.string.pad-start.js
  var require_es_string_pad_start = __commonJS({
    "node_modules/core-js/modules/es.string.pad-start.js": function() {
      "use strict";
      var $ = require_export();
      var $padStart = require_string_pad().start;
      var WEBKIT_BUG = require_string_pad_webkit_bug();
      $({ target: "String", proto: true, forced: WEBKIT_BUG }, {
        padStart: function padStart(maxLength) {
          return $padStart(this, maxLength, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });

  // node_modules/core-js/internals/function-apply.js
  var require_function_apply = __commonJS({
    "node_modules/core-js/internals/function-apply.js": function(exports, module) {
      "use strict";
      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var apply = FunctionPrototype.apply;
      var call = FunctionPrototype.call;
      module.exports = typeof Reflect == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function() {
        return call.apply(apply, arguments);
      });
    }
  });

  // node_modules/core-js/internals/get-substitution.js
  var require_get_substitution = __commonJS({
    "node_modules/core-js/internals/get-substitution.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toObject = require_to_object();
      var floor = Math.floor;
      var charAt = uncurryThis("".charAt);
      var replace = uncurryThis("".replace);
      var stringSlice = uncurryThis("".slice);
      var SUBSTITUTION_SYMBOLS = /\$([$&'`]|\d{1,2}|<[^>]*>)/g;
      var SUBSTITUTION_SYMBOLS_NO_NAMED = /\$([$&'`]|\d{1,2})/g;
      module.exports = function(matched, str, position, captures, namedCaptures, replacement) {
        var tailPos = position + matched.length;
        var m = captures.length;
        var symbols = SUBSTITUTION_SYMBOLS_NO_NAMED;
        if (namedCaptures !== void 0) {
          namedCaptures = toObject(namedCaptures);
          symbols = SUBSTITUTION_SYMBOLS;
        }
        return replace(replacement, symbols, function(match, ch) {
          var capture;
          switch (charAt(ch, 0)) {
            case "$":
              return "$";
            case "&":
              return matched;
            case "`":
              return stringSlice(str, 0, position);
            case "'":
              return stringSlice(str, tailPos);
            case "<":
              capture = namedCaptures[stringSlice(ch, 1, -1)];
              break;
            default:
              var n = +ch;
              if (n === 0) return match;
              if (n > m) {
                var f = floor(n / 10);
                if (f === 0) return match;
                if (f <= m) return captures[f - 1] === void 0 ? charAt(ch, 1) : captures[f - 1] + charAt(ch, 1);
                return match;
              }
              capture = captures[n - 1];
          }
          return capture === void 0 ? "" : capture;
        });
      };
    }
  });

  // node_modules/core-js/modules/es.string.replace.js
  var require_es_string_replace = __commonJS({
    "node_modules/core-js/modules/es.string.replace.js": function() {
      "use strict";
      var apply = require_function_apply();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var fails = require_fails();
      var anObject = require_an_object();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toLength = require_to_length();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var advanceStringIndex = require_advance_string_index();
      var getMethod = require_get_method();
      var getSubstitution = require_get_substitution();
      var getRegExpFlags = require_regexp_get_flags();
      var regExpExec = require_regexp_exec_abstract();
      var wellKnownSymbol = require_well_known_symbol();
      var REPLACE = wellKnownSymbol("replace");
      var max = Math.max;
      var min = Math.min;
      var concat = uncurryThis([].concat);
      var push = uncurryThis([].push);
      var stringIndexOf = uncurryThis("".indexOf);
      var stringSlice = uncurryThis("".slice);
      var maybeToString = function(it) {
        return it === void 0 ? it : String(it);
      };
      var REPLACE_KEEPS_$0 = function() {
        return "a".replace(/./, "$0") === "$0";
      }();
      var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = function() {
        if (/./[REPLACE]) {
          return /./[REPLACE]("a", "$0") === "";
        }
        return false;
      }();
      var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function() {
        var re = /./;
        re.exec = function() {
          var result = [];
          result.groups = { a: "7" };
          return result;
        };
        return "".replace(re, "$<a>") !== "7";
      });
      fixRegExpWellKnownSymbolLogic("replace", function(_, nativeReplace, maybeCallNative) {
        var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? "$" : "$0";
        return [
          // `String.prototype.replace` method
          // https://tc39.es/ecma262/#sec-string.prototype.replace
          function replace(searchValue, replaceValue) {
            var O = requireObjectCoercible(this);
            var replacer = isObject(searchValue) ? getMethod(searchValue, REPLACE) : void 0;
            return replacer ? call(replacer, searchValue, O, replaceValue) : call(nativeReplace, toString(O), searchValue, replaceValue);
          },
          // `RegExp.prototype[@@replace]` method
          // https://tc39.es/ecma262/#sec-regexp.prototype-@@replace
          function(string, replaceValue) {
            var rx = anObject(this);
            var S = toString(string);
            var functionalReplace = isCallable(replaceValue);
            if (!functionalReplace) replaceValue = toString(replaceValue);
            var flags = toString(getRegExpFlags(rx));
            if (typeof replaceValue == "string" && !~stringIndexOf(replaceValue, UNSAFE_SUBSTITUTE) && !~stringIndexOf(replaceValue, "$<") && !~stringIndexOf(flags, "y")) {
              var res = maybeCallNative(nativeReplace, rx, S, replaceValue);
              if (res.done) return res.value;
            }
            var global2 = !!~stringIndexOf(flags, "g");
            var fullUnicode;
            if (global2) {
              fullUnicode = !!~stringIndexOf(flags, "u") || !!~stringIndexOf(flags, "v");
              rx.lastIndex = 0;
            }
            var results = [];
            var result;
            while (true) {
              result = regExpExec(rx, S);
              if (result === null) break;
              push(results, result);
              if (!global2) break;
              var matchStr = toString(result[0]);
              if (matchStr === "") rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
            }
            var accumulatedResult = "";
            var nextSourcePosition = 0;
            for (var i = 0; i < results.length; i++) {
              result = results[i];
              var matched = toString(result[0]);
              var position = max(min(toIntegerOrInfinity(result.index), S.length), 0);
              var captures = [];
              var replacement;
              for (var j = 1; j < result.length; j++) push(captures, maybeToString(result[j]));
              var namedCaptures = result.groups;
              if (functionalReplace) {
                var replacerArgs = concat([matched], captures, position, S);
                if (namedCaptures !== void 0) push(replacerArgs, namedCaptures);
                replacement = toString(apply(replaceValue, void 0, replacerArgs));
              } else {
                replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
              }
              if (position >= nextSourcePosition) {
                accumulatedResult += stringSlice(S, nextSourcePosition, position) + replacement;
                nextSourcePosition = position + matched.length;
              }
            }
            return accumulatedResult + stringSlice(S, nextSourcePosition);
          }
        ];
      }, !REPLACE_SUPPORTS_NAMED_GROUPS || !REPLACE_KEEPS_$0 || REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE);
    }
  });

  // node_modules/core-js/modules/es.string.starts-with.js
  var require_es_string_starts_with = __commonJS({
    "node_modules/core-js/modules/es.string.starts-with.js": function() {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this_clause();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var toLength = require_to_length();
      var toString = require_to_string();
      var notARegExp = require_not_a_regexp();
      var requireObjectCoercible = require_require_object_coercible();
      var correctIsRegExpLogic = require_correct_is_regexp_logic();
      var IS_PURE = require_is_pure();
      var stringSlice = uncurryThis("".slice);
      var min = Math.min;
      var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic("startsWith");
      var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!function() {
        var descriptor = getOwnPropertyDescriptor(String.prototype, "startsWith");
        return descriptor && !descriptor.writable;
      }();
      $({ target: "String", proto: true, forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC }, {
        startsWith: function startsWith(searchString) {
          var that = toString(requireObjectCoercible(this));
          notARegExp(searchString);
          var search = toString(searchString);
          var index = toLength(min(arguments.length > 1 ? arguments[1] : void 0, that.length));
          return stringSlice(that, index, index + search.length) === search;
        }
      });
    }
  });

  // node_modules/core-js/internals/string-trim-forced.js
  var require_string_trim_forced = __commonJS({
    "node_modules/core-js/internals/string-trim-forced.js": function(exports, module) {
      "use strict";
      var PROPER_FUNCTION_NAME = require_function_name().PROPER;
      var fails = require_fails();
      var whitespaces = require_whitespaces();
      var non = "\u200B\x85\u180E";
      module.exports = function(METHOD_NAME) {
        return fails(function() {
          return !!whitespaces[METHOD_NAME]() || non[METHOD_NAME]() !== non || PROPER_FUNCTION_NAME && whitespaces[METHOD_NAME].name !== METHOD_NAME;
        });
      };
    }
  });

  // node_modules/core-js/modules/es.string.trim.js
  var require_es_string_trim = __commonJS({
    "node_modules/core-js/modules/es.string.trim.js": function() {
      "use strict";
      var $ = require_export();
      var $trim = require_string_trim().trim;
      var forcedStringTrimMethod = require_string_trim_forced();
      $({ target: "String", proto: true, forced: forcedStringTrimMethod("trim") }, {
        trim: function trim() {
          return $trim(this);
        }
      });
    }
  });

  // node_modules/core-js/internals/collection-weak.js
  var require_collection_weak = __commonJS({
    "node_modules/core-js/internals/collection-weak.js": function(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var defineBuiltIns = require_define_built_ins();
      var getWeakData = require_internal_metadata().getWeakData;
      var anInstance = require_an_instance();
      var anObject = require_an_object();
      var isNullOrUndefined = require_is_null_or_undefined();
      var isObject = require_is_object();
      var iterate = require_iterate();
      var ArrayIterationModule = require_array_iteration();
      var hasOwn = require_has_own_property();
      var InternalStateModule = require_internal_state();
      var setInternalState = InternalStateModule.set;
      var internalStateGetterFor = InternalStateModule.getterFor;
      var find = ArrayIterationModule.find;
      var findIndex = ArrayIterationModule.findIndex;
      var splice = uncurryThis([].splice);
      var id = 0;
      var uncaughtFrozenStore = function(state) {
        return state.frozen || (state.frozen = new UncaughtFrozenStore());
      };
      var UncaughtFrozenStore = function() {
        this.entries = [];
      };
      var findUncaughtFrozen = function(store, key) {
        return find(store.entries, function(it) {
          return it[0] === key;
        });
      };
      UncaughtFrozenStore.prototype = {
        get: function(key) {
          var entry = findUncaughtFrozen(this, key);
          if (entry) return entry[1];
        },
        has: function(key) {
          return !!findUncaughtFrozen(this, key);
        },
        set: function(key, value) {
          var entry = findUncaughtFrozen(this, key);
          if (entry) entry[1] = value;
          else this.entries.push([key, value]);
        },
        "delete": function(key) {
          var index = findIndex(this.entries, function(it) {
            return it[0] === key;
          });
          if (~index) splice(this.entries, index, 1);
          return !!~index;
        }
      };
      module.exports = {
        getConstructor: function(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
          var Constructor = wrapper(function(that, iterable) {
            anInstance(that, Prototype);
            setInternalState(that, {
              type: CONSTRUCTOR_NAME,
              id: id++,
              frozen: null
            });
            if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], { that: that, AS_ENTRIES: IS_MAP });
          });
          var Prototype = Constructor.prototype;
          var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);
          var define = function(that, key, value) {
            var state = getInternalState(that);
            var data = getWeakData(anObject(key), true);
            if (data === true) uncaughtFrozenStore(state).set(key, value);
            else data[state.id] = value;
            return that;
          };
          defineBuiltIns(Prototype, {
            // `{ WeakMap, WeakSet }.prototype.delete(key)` methods
            // https://tc39.es/ecma262/#sec-weakmap.prototype.delete
            // https://tc39.es/ecma262/#sec-weakset.prototype.delete
            "delete": function(key) {
              var state = getInternalState(this);
              if (!isObject(key)) return false;
              var data = getWeakData(key);
              if (data === true) return uncaughtFrozenStore(state)["delete"](key);
              return data && hasOwn(data, state.id) && delete data[state.id];
            },
            // `{ WeakMap, WeakSet }.prototype.has(key)` methods
            // https://tc39.es/ecma262/#sec-weakmap.prototype.has
            // https://tc39.es/ecma262/#sec-weakset.prototype.has
            has: function has(key) {
              var state = getInternalState(this);
              if (!isObject(key)) return false;
              var data = getWeakData(key);
              if (data === true) return uncaughtFrozenStore(state).has(key);
              return data && hasOwn(data, state.id);
            }
          });
          defineBuiltIns(Prototype, IS_MAP ? {
            // `WeakMap.prototype.get(key)` method
            // https://tc39.es/ecma262/#sec-weakmap.prototype.get
            get: function get(key) {
              var state = getInternalState(this);
              if (isObject(key)) {
                var data = getWeakData(key);
                if (data === true) return uncaughtFrozenStore(state).get(key);
                if (data) return data[state.id];
              }
            },
            // `WeakMap.prototype.set(key, value)` method
            // https://tc39.es/ecma262/#sec-weakmap.prototype.set
            set: function set(key, value) {
              return define(this, key, value);
            }
          } : {
            // `WeakSet.prototype.add(value)` method
            // https://tc39.es/ecma262/#sec-weakset.prototype.add
            add: function add(value) {
              return define(this, value, true);
            }
          });
          return Constructor;
        }
      };
    }
  });

  // node_modules/core-js/modules/es.weak-map.constructor.js
  var require_es_weak_map_constructor = __commonJS({
    "node_modules/core-js/modules/es.weak-map.constructor.js": function() {
      "use strict";
      var FREEZING = require_freezing();
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      var defineBuiltIns = require_define_built_ins();
      var InternalMetadataModule = require_internal_metadata();
      var collection = require_collection();
      var collectionWeak = require_collection_weak();
      var isObject = require_is_object();
      var enforceInternalState = require_internal_state().enforce;
      var fails = require_fails();
      var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
      var $Object = Object;
      var isArray = Array.isArray;
      var isExtensible = $Object.isExtensible;
      var isFrozen = $Object.isFrozen;
      var isSealed = $Object.isSealed;
      var freeze = $Object.freeze;
      var seal = $Object.seal;
      var IS_IE11 = !globalThis2.ActiveXObject && "ActiveXObject" in globalThis2;
      var InternalWeakMap;
      var wrapper = function(init) {
        return function WeakMap2() {
          return init(this, arguments.length ? arguments[0] : void 0);
        };
      };
      var $WeakMap = collection("WeakMap", wrapper, collectionWeak);
      var WeakMapPrototype = $WeakMap.prototype;
      var nativeSet = uncurryThis(WeakMapPrototype.set);
      var hasMSEdgeFreezingBug = function() {
        return FREEZING && fails(function() {
          var frozenArray = freeze([]);
          nativeSet(new $WeakMap(), frozenArray, 1);
          return !isFrozen(frozenArray);
        });
      };
      if (NATIVE_WEAK_MAP) {
        if (IS_IE11) {
          InternalWeakMap = collectionWeak.getConstructor(wrapper, "WeakMap", true);
          InternalMetadataModule.enable();
          nativeDelete = uncurryThis(WeakMapPrototype["delete"]);
          nativeHas = uncurryThis(WeakMapPrototype.has);
          nativeGet = uncurryThis(WeakMapPrototype.get);
          defineBuiltIns(WeakMapPrototype, {
            "delete": function(key) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                return nativeDelete(this, key) || state.frozen["delete"](key);
              }
              return nativeDelete(this, key);
            },
            has: function has(key) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                return nativeHas(this, key) || state.frozen.has(key);
              }
              return nativeHas(this, key);
            },
            get: function get(key) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                return nativeHas(this, key) ? nativeGet(this, key) : state.frozen.get(key);
              }
              return nativeGet(this, key);
            },
            set: function set(key, value) {
              if (isObject(key) && !isExtensible(key)) {
                var state = enforceInternalState(this);
                if (!state.frozen) state.frozen = new InternalWeakMap();
                nativeHas(this, key) ? nativeSet(this, key, value) : state.frozen.set(key, value);
              } else nativeSet(this, key, value);
              return this;
            }
          });
        } else if (hasMSEdgeFreezingBug()) {
          defineBuiltIns(WeakMapPrototype, {
            set: function set(key, value) {
              var arrayIntegrityLevel;
              if (isArray(key)) {
                if (isFrozen(key)) arrayIntegrityLevel = freeze;
                else if (isSealed(key)) arrayIntegrityLevel = seal;
              }
              nativeSet(this, key, value);
              if (arrayIntegrityLevel) arrayIntegrityLevel(key);
              return this;
            }
          });
        }
      }
      var nativeDelete;
      var nativeHas;
      var nativeGet;
    }
  });

  // node_modules/core-js/modules/es.weak-map.js
  var require_es_weak_map = __commonJS({
    "node_modules/core-js/modules/es.weak-map.js": function() {
      "use strict";
      require_es_weak_map_constructor();
    }
  });

  // node_modules/core-js/internals/dom-iterables.js
  var require_dom_iterables = __commonJS({
    "node_modules/core-js/internals/dom-iterables.js": function(exports, module) {
      "use strict";
      module.exports = {
        CSSRuleList: 0,
        CSSStyleDeclaration: 0,
        CSSValueList: 0,
        ClientRectList: 0,
        DOMRectList: 0,
        DOMStringList: 0,
        DOMTokenList: 1,
        DataTransferItemList: 0,
        FileList: 0,
        HTMLAllCollection: 0,
        HTMLCollection: 0,
        HTMLFormElement: 0,
        HTMLSelectElement: 0,
        MediaList: 0,
        MimeTypeArray: 0,
        NamedNodeMap: 0,
        NodeList: 1,
        PaintRequestList: 0,
        Plugin: 0,
        PluginArray: 0,
        SVGLengthList: 0,
        SVGNumberList: 0,
        SVGPathSegList: 0,
        SVGPointList: 0,
        SVGStringList: 0,
        SVGTransformList: 0,
        SourceBufferList: 0,
        StyleSheetList: 0,
        TextTrackCueList: 0,
        TextTrackList: 0,
        TouchList: 0
      };
    }
  });

  // node_modules/core-js/internals/dom-token-list-prototype.js
  var require_dom_token_list_prototype = __commonJS({
    "node_modules/core-js/internals/dom-token-list-prototype.js": function(exports, module) {
      "use strict";
      var documentCreateElement = require_document_create_element();
      var classList = documentCreateElement("span").classList;
      var DOMTokenListPrototype = classList && classList.constructor && classList.constructor.prototype;
      module.exports = DOMTokenListPrototype === Object.prototype ? void 0 : DOMTokenListPrototype;
    }
  });

  // node_modules/core-js/internals/array-for-each.js
  var require_array_for_each = __commonJS({
    "node_modules/core-js/internals/array-for-each.js": function(exports, module) {
      "use strict";
      var $forEach = require_array_iteration().forEach;
      var arrayMethodIsStrict = require_array_method_is_strict();
      var STRICT_METHOD = arrayMethodIsStrict("forEach");
      module.exports = !STRICT_METHOD ? function forEach(callbackfn) {
        return $forEach(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
      } : [].forEach;
    }
  });

  // node_modules/core-js/modules/web.dom-collections.for-each.js
  var require_web_dom_collections_for_each = __commonJS({
    "node_modules/core-js/modules/web.dom-collections.for-each.js": function() {
      "use strict";
      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var forEach = require_array_for_each();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var handlePrototype = function(CollectionPrototype) {
        if (CollectionPrototype && CollectionPrototype.forEach !== forEach) try {
          createNonEnumerableProperty(CollectionPrototype, "forEach", forEach);
        } catch (error) {
          CollectionPrototype.forEach = forEach;
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        if (DOMIterables[COLLECTION_NAME]) {
          handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype);
        }
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype);
    }
  });

  // node_modules/core-js/modules/web.dom-collections.iterator.js
  var require_web_dom_collections_iterator = __commonJS({
    "node_modules/core-js/modules/web.dom-collections.iterator.js": function() {
      "use strict";
      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var ArrayIteratorMethods = require_es_array_iterator();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var setToStringTag = require_set_to_string_tag();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayValues = ArrayIteratorMethods.values;
      var handlePrototype = function(CollectionPrototype, COLLECTION_NAME2) {
        if (CollectionPrototype) {
          if (CollectionPrototype[ITERATOR] !== ArrayValues) try {
            createNonEnumerableProperty(CollectionPrototype, ITERATOR, ArrayValues);
          } catch (error) {
            CollectionPrototype[ITERATOR] = ArrayValues;
          }
          setToStringTag(CollectionPrototype, COLLECTION_NAME2, true);
          if (DOMIterables[COLLECTION_NAME2]) for (var METHOD_NAME in ArrayIteratorMethods) {
            if (CollectionPrototype[METHOD_NAME] !== ArrayIteratorMethods[METHOD_NAME]) try {
              createNonEnumerableProperty(CollectionPrototype, METHOD_NAME, ArrayIteratorMethods[METHOD_NAME]);
            } catch (error) {
              CollectionPrototype[METHOD_NAME] = ArrayIteratorMethods[METHOD_NAME];
            }
          }
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype, COLLECTION_NAME);
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype, "DOMTokenList");
    }
  });

  // offline/.tmp_wrap.js
  var require_tmp_wrap = __commonJS({
    "offline/.tmp_wrap.js": function(exports, module) {
      module.exports = function() {
        var module2 = { exports: {} }, exports2 = module2.exports;
        function _defineProperty(e, r, t) {
          return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
        }
        function _toPropertyKey(t) {
          var i = _toPrimitive(t, "string");
          return "symbol" == _typeof(i) ? i : i + "";
        }
        function _toPrimitive(t, e) {
          if ("object" != _typeof(t) && "function" != typeof t || !t) return t;
          for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
          throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
        }
        function _slicedToArray(r, e) {
          return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
        }
        function _nonIterableRest() {
          throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }
        function _iterableToArrayLimit(r, l) {
          var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
          if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
          if (null != t) {
            var e, n, i, a, o = [], u = true, f = false;
            try {
              if (i = (t = t.call(r)).next, 0 === l) {
                if (Object(t) !== t) return;
                u = false;
              } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
            } catch (r2) {
              f = true, n = r2;
            } finally {
              try {
                if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
              } finally {
                if (f) throw n;
              }
            }
            return o;
          }
        }
        function _callSpread(a, e, l) {
          return a.apply(e, l);
        }
        function _toConsumableArray(r) {
          var a = _iterableToArray(r);
          return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread();
        }
        function _nonIterableSpread() {
          throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }
        function _iterableToArray(r) {
          var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
          if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
          if (null != e) {
            for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
            return o;
          }
        }
        function _typeof(o) {
          "@babel/helpers - typeof";
          return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
            return typeof o2;
          } : function(o2) {
            return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
          }, _typeof(o);
        }
        function _createForOfIteratorHelper(r, t) {
          var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
          if (!e) {
            if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) {
              e && (r = e);
              var _n10 = 0, F = function F2() {
              };
              return { s: F, n: function n() {
                return _n10 >= r.length ? { done: true } : { done: false, value: r[_n10++] };
              }, e: function e2(r2) {
                throw r2;
              }, f: F };
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          }
          var o, a = true, i = false;
          return { s: function s() {
            e = e.call(r);
          }, n: function n() {
            var r2 = e.next();
            return a = r2.done, r2;
          }, e: function e2(r2) {
            i = true, o = r2;
          }, f: function f() {
            try {
              if (!a) {
                var r2 = e.return;
                if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
              }
            } finally {
              if (i) throw o;
            }
          } };
        }
        function _unsupportedIterableToArray(r, a) {
          if (r) {
            if ("string" == typeof r) return _arrayLikeToArray(r, a);
            var t = {}.toString.call(r).slice(8, -1);
            return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
          }
        }
        function _arrayLikeToArray(r, a) {
          (null == a || a > r.length) && (a = r.length);
          for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
          return n;
        }
        require_es_symbol();
        require_es_symbol_description();
        require_es_symbol_iterator();
        require_es_symbol_to_primitive();
        require_es_array_concat();
        require_es_array_fill();
        require_es_array_filter();
        require_es_array_find();
        require_es_array_find_index();
        require_es_array_from();
        require_es_array_includes();
        require_es_array_iterator();
        require_es_array_join();
        require_es_array_map();
        require_es_array_slice();
        require_es_array_sort();
        require_es_array_splice();
        require_es_date_to_primitive();
        require_es_function_name();
        require_es_map();
        require_es_math_imul();
        require_es_number_constructor();
        require_es_number_is_integer();
        require_es_object_assign();
        require_es_object_from_entries();
        require_es_object_get_own_property_names();
        require_es_object_keys();
        require_es_object_to_string();
        require_es_object_values();
        require_es_regexp_exec();
        require_es_regexp_to_string();
        require_es_set();
        require_es_string_includes();
        require_es_string_iterator();
        require_es_string_match();
        require_es_string_pad_start();
        require_es_string_replace();
        require_es_string_starts_with();
        require_es_string_trim();
        require_es_weak_map();
        require_web_dom_collections_for_each();
        require_web_dom_collections_iterator();
        var __getOwnPropNames2 = Object.getOwnPropertyNames;
        var __getOwnPropSymbols = Object.getOwnPropertySymbols;
        var __hasOwnProp = Object.prototype.hasOwnProperty;
        var __propIsEnum = Object.prototype.propertyIsEnumerable;
        var __objRest = function __objRest2(source, exclude) {
          var target = {};
          for (var prop in source) if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0) target[prop] = source[prop];
          if (source != null && __getOwnPropSymbols) {
            var _iterator = _createForOfIteratorHelper(__getOwnPropSymbols(source)), _step;
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                var prop = _step.value;
                if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop)) target[prop] = source[prop];
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
          }
          return target;
        };
        var __esm = function __esm2(fn, res) {
          return function __init() {
            return fn && (res = (0, fn[__getOwnPropNames2(fn)[0]])(fn = 0)), res;
          };
        };
        var __commonJS2 = function __commonJS3(cb, mod) {
          return function __require() {
            return mod || (0, cb[__getOwnPropNames2(cb)[0]])((mod = {
              exports: {}
            }).exports, mod), mod.exports;
          };
        };
        var define_process_env_default;
        var init_define_process_env = __esm({
          "<define:process.env>": function defineProcessEnv() {
            define_process_env_default = {};
          }
        });
        var require_fs = __commonJS2({
          "offline/shims/fs.js": function offline_shims_fsJs(exports3, module22) {
            "use strict";
            init_define_process_env();
            var BASE = "/nr/data/";
            var fu = typeof jsb !== "undefined" && jsb.fileUtils ? jsb.fileUtils : null;
            var mem = {};
            function rel(p) {
              p = String(p).replace(/\\/g, "/");
              var i = p.indexOf(BASE);
              return i >= 0 ? p.slice(i + BASE.length) : p.replace(/^\/+/, "");
            }
            function wpath(p) {
              return fu.getWritablePath() + "nrdata/" + rel(p);
            }
            function bpath(p) {
              return "nrdata/" + rel(p);
            }
            function dirOf(p) {
              return p.slice(0, p.lastIndexOf("/") + 1);
            }
            function enoent(p) {
              var e = new Error("ENOENT: " + p);
              e.code = "ENOENT";
              return e;
            }
            function existsSync(p) {
              if (!fu) return Object.prototype.hasOwnProperty.call(mem, rel(p));
              if (fu.isFileExist(wpath(p)) || fu.isDirectoryExist(wpath(p))) return true;
              if (fu.isFileExist(bpath(p))) return true;
              return false;
            }
            function readFileSync(p) {
              if (!fu) {
                if (!existsSync(p)) throw enoent(p);
                return mem[rel(p)];
              }
              var w = wpath(p);
              if (fu.isFileExist(w)) return fu.getStringFromFile(w);
              var b = bpath(p);
              if (fu.isFileExist(b)) return fu.getStringFromFile(b);
              throw enoent(p);
            }
            function writeFileSync(p, data) {
              if (!fu) {
                mem[rel(p)] = String(data);
                return;
              }
              var w = wpath(p);
              if (!fu.isDirectoryExist(dirOf(w))) fu.createDirectory(dirOf(w));
              if (!fu.writeStringToFile(String(data), w)) {
                var e = new Error("EIO: " + p);
                e.code = "EIO";
                throw e;
              }
            }
            function appendFileSync(p, data) {
              var old = "";
              try {
                old = readFileSync(p);
              } catch (e) {
              }
              writeFileSync(p, old + data);
            }
            function copyFileSync(a, b) {
              writeFileSync(b, readFileSync(a));
            }
            function renameSync(a, b) {
              writeFileSync(b, readFileSync(a));
              unlinkSync(a);
            }
            function unlinkSync(p) {
              if (!fu) {
                delete mem[rel(p)];
                return;
              }
              fu.removeFile(wpath(p));
            }
            function mkdirSync(p) {
              if (fu) {
                var w = wpath(p) + "/";
                if (!fu.isDirectoryExist(w)) fu.createDirectory(w);
              }
            }
            function readdirSync(p) {
              if (!fu) {
                var pre = rel(p).replace(/\/?$/, "/");
                return Object.keys(mem).filter(function(k) {
                  return k.indexOf(pre) === 0;
                }).map(function(k) {
                  return k.slice(pre.length);
                });
              }
              var w = wpath(p).replace(/\/?$/, "/");
              if (!fu.isDirectoryExist(w) || typeof fu.listFiles !== "function") return [];
              return fu.listFiles(w).map(function(f) {
                return String(f).replace(/\/$/, "");
              }).map(function(f) {
                return f.slice(f.lastIndexOf("/") + 1);
              }).filter(function(n) {
                return n && n !== "." && n !== "..";
              });
            }
            function statSync(p) {
              var s = existsSync(p) ? readFileSync(p) : "";
              return {
                size: s.length,
                mtime: /* @__PURE__ */ new Date(),
                mtimeMs: Date.now(),
                isFile: function isFile() {
                  return true;
                },
                isDirectory: function isDirectory() {
                  return false;
                }
              };
            }
            module22.exports = {
              existsSync: existsSync,
              readFileSync: readFileSync,
              writeFileSync: writeFileSync,
              appendFileSync: appendFileSync,
              copyFileSync: copyFileSync,
              renameSync: renameSync,
              unlinkSync: unlinkSync,
              mkdirSync: mkdirSync,
              readdirSync: readdirSync,
              statSync: statSync,
              _mem: mem
            };
          }
        });
        var require_path_browserify = __commonJS2({
          "node_modules/path-browserify/index.js": function node_modules_pathBrowserify_indexJs(exports3, module22) {
            "use strict";
            init_define_process_env();
            function assertPath(path) {
              if (typeof path !== "string") {
                throw new TypeError("Path must be a string. Received " + JSON.stringify(path));
              }
            }
            function normalizeStringPosix(path, allowAboveRoot) {
              var res = "";
              var lastSegmentLength = 0;
              var lastSlash = -1;
              var dots = 0;
              var code;
              for (var i = 0; i <= path.length; ++i) {
                if (i < path.length) code = path.charCodeAt(i);
                else if (code === 47) break;
                else code = 47;
                if (code === 47) {
                  if (lastSlash === i - 1 || dots === 1) {
                  } else if (lastSlash !== i - 1 && dots === 2) {
                    if (res.length < 2 || lastSegmentLength !== 2 || res.charCodeAt(res.length - 1) !== 46 || res.charCodeAt(res.length - 2) !== 46) {
                      if (res.length > 2) {
                        var lastSlashIndex = res.lastIndexOf("/");
                        if (lastSlashIndex !== res.length - 1) {
                          if (lastSlashIndex === -1) {
                            res = "";
                            lastSegmentLength = 0;
                          } else {
                            res = res.slice(0, lastSlashIndex);
                            lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
                          }
                          lastSlash = i;
                          dots = 0;
                          continue;
                        }
                      } else if (res.length === 2 || res.length === 1) {
                        res = "";
                        lastSegmentLength = 0;
                        lastSlash = i;
                        dots = 0;
                        continue;
                      }
                    }
                    if (allowAboveRoot) {
                      if (res.length > 0) res += "/..";
                      else res = "..";
                      lastSegmentLength = 2;
                    }
                  } else {
                    if (res.length > 0) res += "/" + path.slice(lastSlash + 1, i);
                    else res = path.slice(lastSlash + 1, i);
                    lastSegmentLength = i - lastSlash - 1;
                  }
                  lastSlash = i;
                  dots = 0;
                } else if (code === 46 && dots !== -1) {
                  ++dots;
                } else {
                  dots = -1;
                }
              }
              return res;
            }
            function _format(sep, pathObject) {
              var dir = pathObject.dir || pathObject.root;
              var base = pathObject.base || (pathObject.name || "") + (pathObject.ext || "");
              if (!dir) {
                return base;
              }
              if (dir === pathObject.root) {
                return dir + base;
              }
              return dir + sep + base;
            }
            var posix = {
              // path.resolve([from ...], to)
              resolve: function resolve() {
                var resolvedPath = "";
                var resolvedAbsolute = false;
                var cwd;
                for (var i = arguments.length - 1; i >= -1 && !resolvedAbsolute; i--) {
                  var path;
                  if (i >= 0) path = arguments[i];
                  else {
                    if (cwd === void 0) cwd = process.cwd();
                    path = cwd;
                  }
                  assertPath(path);
                  if (path.length === 0) {
                    continue;
                  }
                  resolvedPath = path + "/" + resolvedPath;
                  resolvedAbsolute = path.charCodeAt(0) === 47;
                }
                resolvedPath = normalizeStringPosix(resolvedPath, !resolvedAbsolute);
                if (resolvedAbsolute) {
                  if (resolvedPath.length > 0) return "/" + resolvedPath;
                  else return "/";
                } else if (resolvedPath.length > 0) {
                  return resolvedPath;
                } else {
                  return ".";
                }
              },
              normalize: function normalize(path) {
                assertPath(path);
                if (path.length === 0) return ".";
                var isAbsolute = path.charCodeAt(0) === 47;
                var trailingSeparator = path.charCodeAt(path.length - 1) === 47;
                path = normalizeStringPosix(path, !isAbsolute);
                if (path.length === 0 && !isAbsolute) path = ".";
                if (path.length > 0 && trailingSeparator) path += "/";
                if (isAbsolute) return "/" + path;
                return path;
              },
              isAbsolute: function isAbsolute(path) {
                assertPath(path);
                return path.length > 0 && path.charCodeAt(0) === 47;
              },
              join: function join() {
                if (arguments.length === 0) return ".";
                var joined;
                for (var i = 0; i < arguments.length; ++i) {
                  var arg = arguments[i];
                  assertPath(arg);
                  if (arg.length > 0) {
                    if (joined === void 0) joined = arg;
                    else joined += "/" + arg;
                  }
                }
                if (joined === void 0) return ".";
                return posix.normalize(joined);
              },
              relative: function relative(from, to) {
                assertPath(from);
                assertPath(to);
                if (from === to) return "";
                from = posix.resolve(from);
                to = posix.resolve(to);
                if (from === to) return "";
                var fromStart = 1;
                for (; fromStart < from.length; ++fromStart) {
                  if (from.charCodeAt(fromStart) !== 47) break;
                }
                var fromEnd = from.length;
                var fromLen = fromEnd - fromStart;
                var toStart = 1;
                for (; toStart < to.length; ++toStart) {
                  if (to.charCodeAt(toStart) !== 47) break;
                }
                var toEnd = to.length;
                var toLen = toEnd - toStart;
                var length = fromLen < toLen ? fromLen : toLen;
                var lastCommonSep = -1;
                var i = 0;
                for (; i <= length; ++i) {
                  if (i === length) {
                    if (toLen > length) {
                      if (to.charCodeAt(toStart + i) === 47) {
                        return to.slice(toStart + i + 1);
                      } else if (i === 0) {
                        return to.slice(toStart + i);
                      }
                    } else if (fromLen > length) {
                      if (from.charCodeAt(fromStart + i) === 47) {
                        lastCommonSep = i;
                      } else if (i === 0) {
                        lastCommonSep = 0;
                      }
                    }
                    break;
                  }
                  var fromCode = from.charCodeAt(fromStart + i);
                  var toCode = to.charCodeAt(toStart + i);
                  if (fromCode !== toCode) break;
                  else if (fromCode === 47) lastCommonSep = i;
                }
                var out = "";
                for (i = fromStart + lastCommonSep + 1; i <= fromEnd; ++i) {
                  if (i === fromEnd || from.charCodeAt(i) === 47) {
                    if (out.length === 0) out += "..";
                    else out += "/..";
                  }
                }
                if (out.length > 0) return out + to.slice(toStart + lastCommonSep);
                else {
                  toStart += lastCommonSep;
                  if (to.charCodeAt(toStart) === 47) ++toStart;
                  return to.slice(toStart);
                }
              },
              _makeLong: function _makeLong(path) {
                return path;
              },
              dirname: function dirname(path) {
                assertPath(path);
                if (path.length === 0) return ".";
                var code = path.charCodeAt(0);
                var hasRoot = code === 47;
                var end = -1;
                var matchedSlash = true;
                for (var i = path.length - 1; i >= 1; --i) {
                  code = path.charCodeAt(i);
                  if (code === 47) {
                    if (!matchedSlash) {
                      end = i;
                      break;
                    }
                  } else {
                    matchedSlash = false;
                  }
                }
                if (end === -1) return hasRoot ? "/" : ".";
                if (hasRoot && end === 1) return "//";
                return path.slice(0, end);
              },
              basename: function basename(path, ext) {
                if (ext !== void 0 && typeof ext !== "string") throw new TypeError('"ext" argument must be a string');
                assertPath(path);
                var start = 0;
                var end = -1;
                var matchedSlash = true;
                var i;
                if (ext !== void 0 && ext.length > 0 && ext.length <= path.length) {
                  if (ext.length === path.length && ext === path) return "";
                  var extIdx = ext.length - 1;
                  var firstNonSlashEnd = -1;
                  for (i = path.length - 1; i >= 0; --i) {
                    var code = path.charCodeAt(i);
                    if (code === 47) {
                      if (!matchedSlash) {
                        start = i + 1;
                        break;
                      }
                    } else {
                      if (firstNonSlashEnd === -1) {
                        matchedSlash = false;
                        firstNonSlashEnd = i + 1;
                      }
                      if (extIdx >= 0) {
                        if (code === ext.charCodeAt(extIdx)) {
                          if (--extIdx === -1) {
                            end = i;
                          }
                        } else {
                          extIdx = -1;
                          end = firstNonSlashEnd;
                        }
                      }
                    }
                  }
                  if (start === end) end = firstNonSlashEnd;
                  else if (end === -1) end = path.length;
                  return path.slice(start, end);
                } else {
                  for (i = path.length - 1; i >= 0; --i) {
                    if (path.charCodeAt(i) === 47) {
                      if (!matchedSlash) {
                        start = i + 1;
                        break;
                      }
                    } else if (end === -1) {
                      matchedSlash = false;
                      end = i + 1;
                    }
                  }
                  if (end === -1) return "";
                  return path.slice(start, end);
                }
              },
              extname: function extname(path) {
                assertPath(path);
                var startDot = -1;
                var startPart = 0;
                var end = -1;
                var matchedSlash = true;
                var preDotState = 0;
                for (var i = path.length - 1; i >= 0; --i) {
                  var code = path.charCodeAt(i);
                  if (code === 47) {
                    if (!matchedSlash) {
                      startPart = i + 1;
                      break;
                    }
                    continue;
                  }
                  if (end === -1) {
                    matchedSlash = false;
                    end = i + 1;
                  }
                  if (code === 46) {
                    if (startDot === -1) startDot = i;
                    else if (preDotState !== 1) preDotState = 1;
                  } else if (startDot !== -1) {
                    preDotState = -1;
                  }
                }
                if (startDot === -1 || end === -1 || // We saw a non-dot character immediately before the dot
                preDotState === 0 || // The (right-most) trimmed path component is exactly '..'
                preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
                  return "";
                }
                return path.slice(startDot, end);
              },
              format: function format(pathObject) {
                if (pathObject === null || _typeof(pathObject) !== "object") {
                  throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + _typeof(pathObject));
                }
                return _format("/", pathObject);
              },
              parse: function parse(path) {
                assertPath(path);
                var ret = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (path.length === 0) return ret;
                var code = path.charCodeAt(0);
                var isAbsolute = code === 47;
                var start;
                if (isAbsolute) {
                  ret.root = "/";
                  start = 1;
                } else {
                  start = 0;
                }
                var startDot = -1;
                var startPart = 0;
                var end = -1;
                var matchedSlash = true;
                var i = path.length - 1;
                var preDotState = 0;
                for (; i >= start; --i) {
                  code = path.charCodeAt(i);
                  if (code === 47) {
                    if (!matchedSlash) {
                      startPart = i + 1;
                      break;
                    }
                    continue;
                  }
                  if (end === -1) {
                    matchedSlash = false;
                    end = i + 1;
                  }
                  if (code === 46) {
                    if (startDot === -1) startDot = i;
                    else if (preDotState !== 1) preDotState = 1;
                  } else if (startDot !== -1) {
                    preDotState = -1;
                  }
                }
                if (startDot === -1 || end === -1 || // We saw a non-dot character immediately before the dot
                preDotState === 0 || // The (right-most) trimmed path component is exactly '..'
                preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
                  if (end !== -1) {
                    if (startPart === 0 && isAbsolute) ret.base = ret.name = path.slice(1, end);
                    else ret.base = ret.name = path.slice(startPart, end);
                  }
                } else {
                  if (startPart === 0 && isAbsolute) {
                    ret.name = path.slice(1, startDot);
                    ret.base = path.slice(1, end);
                  } else {
                    ret.name = path.slice(startPart, startDot);
                    ret.base = path.slice(startPart, end);
                  }
                  ret.ext = path.slice(startDot, end);
                }
                if (startPart > 0) ret.dir = path.slice(0, startPart - 1);
                else if (isAbsolute) ret.dir = "/";
                return ret;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            posix.posix = posix;
            module22.exports = posix;
          }
        });
        var require_crypto = __commonJS2({
          "offline/shims/crypto.js": function offline_shims_cryptoJs(exports3, module22) {
            "use strict";
            init_define_process_env();
            var K = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
            function utf8(s) {
              var out = [], i, c;
              for (i = 0; i < s.length; i++) {
                c = s.charCodeAt(i);
                if (c >= 55296 && c < 56320 && i + 1 < s.length) {
                  c = 65536 + (c - 55296 << 10) + (s.charCodeAt(++i) - 56320);
                }
                if (c < 128) out.push(c);
                else if (c < 2048) out.push(192 | c >> 6, 128 | c & 63);
                else if (c < 65536) out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
                else out.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63);
              }
              return out;
            }
            function sha256hex(str) {
              var b = utf8(str), l = b.length, i, j;
              b.push(128);
              while (b.length % 64 !== 56) b.push(0);
              var bits = l * 8;
              b.push(0, 0, 0, 0, bits >>> 24 & 255, bits >>> 16 & 255, bits >>> 8 & 255, bits & 255);
              var H = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], W = new Array(64);
              function r(x, n) {
                return x >>> n | x << 32 - n;
              }
              for (i = 0; i < b.length; i += 64) {
                for (j = 0; j < 16; j++) W[j] = b[i + 4 * j] << 24 | b[i + 4 * j + 1] << 16 | b[i + 4 * j + 2] << 8 | b[i + 4 * j + 3];
                for (j = 16; j < 64; j++) {
                  var s0 = r(W[j - 15], 7) ^ r(W[j - 15], 18) ^ W[j - 15] >>> 3, s1 = r(W[j - 2], 17) ^ r(W[j - 2], 19) ^ W[j - 2] >>> 10;
                  W[j] = W[j - 16] + s0 + W[j - 7] + s1 | 0;
                }
                var a = H[0], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7], bb = H[1];
                for (j = 0; j < 64; j++) {
                  var t1 = h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + (e & f ^ ~e & g) + K[j] + W[j] | 0;
                  var t2 = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + (a & bb ^ a & c ^ bb & c) | 0;
                  h = g;
                  g = f;
                  f = e;
                  e = d + t1 | 0;
                  d = c;
                  c = bb;
                  bb = a;
                  a = t1 + t2 | 0;
                }
                H[0] = H[0] + a | 0;
                H[1] = H[1] + bb | 0;
                H[2] = H[2] + c | 0;
                H[3] = H[3] + d | 0;
                H[4] = H[4] + e | 0;
                H[5] = H[5] + f | 0;
                H[6] = H[6] + g | 0;
                H[7] = H[7] + h | 0;
              }
              var hex = "";
              for (i = 0; i < 8; i++) hex += ("00000000" + (H[i] >>> 0).toString(16)).slice(-8);
              return hex;
            }
            module22.exports = {
              createHash: function createHash() {
                var buf = "";
                var api = {
                  update: function update(s) {
                    buf += String(s);
                    return api;
                  },
                  digest: function digest() {
                    return sha256hex(buf);
                  }
                };
                return api;
              },
              _sha256hex: sha256hex
            };
          }
        });
        var require_store = __commonJS2({
          "server/store.js": function server_storeJs(exports3, module22) {
            init_define_process_env();
            var __dirname = "/nr/server";
            var fs = require_fs();
            var path = require_path_browserify();
            var FILE = define_process_env_default.NR_SAVE_FILE || path.join(__dirname, "..", "data", "save.json");
            var db = {
              nextUserId: 1e3,
              nextPlayerId: 1,
              accounts: {},
              players: {},
              ranking: {}
            };
            function load() {
              if (fs.existsSync(FILE)) Object.assign(db, JSON.parse(fs.readFileSync(FILE, "utf8")));
              if (!db.ranking) db.ranking = {};
            }
            function backup() {
              try {
                if (!fs.existsSync(FILE)) return;
                var dir = path.join(path.dirname(FILE), "backup");
                fs.mkdirSync(dir, {
                  recursive: true
                });
                var d = /* @__PURE__ */ new Date();
                var pad = function pad2(n) {
                  return String(n).padStart(2, "0");
                };
                var name = path.join(dir, "save-".concat(d.getFullYear()).concat(pad(d.getMonth() + 1)).concat(pad(d.getDate()), "-").concat(pad(d.getHours()), ".json"));
                if (!fs.existsSync(name) && JSON.parse(fs.readFileSync(FILE, "utf8")).accounts && Object.keys(JSON.parse(fs.readFileSync(FILE, "utf8")).accounts).length) fs.copyFileSync(FILE, name);
                var all = fs.readdirSync(dir).filter(function(f2) {
                  return f2.startsWith("save-");
                }).sort();
                var _iterator2 = _createForOfIteratorHelper(all.slice(0, Math.max(0, all.length - 48))), _step2;
                try {
                  for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
                    var f = _step2.value;
                    fs.unlinkSync(path.join(dir, f));
                  }
                } catch (err) {
                  _iterator2.e(err);
                } finally {
                  _iterator2.f();
                }
              } catch (e) {
                console.error("backup l\u1ED7i", e.message);
              }
            }
            var timer = null;
            var failCount = 0;
            function writeSave() {
              var data = JSON.stringify(db, null, 1);
              try {
                fs.writeFileSync(FILE, data);
                return null;
              } catch (e1) {
                try {
                  var t = FILE + ".tmp";
                  fs.writeFileSync(t, data);
                  fs.renameSync(t, FILE);
                  return null;
                } catch (e2) {
                  return e1;
                }
              }
            }
            function save() {
              if (define_process_env_default.NR_NO_SAVE) return;
              if (timer) return;
              timer = setTimeout(function() {
                timer = null;
                backup();
                var err = writeSave();
                if (!err) {
                  if (failCount) console.log("[l\u01B0u] \u0111\xE3 ghi \u0111\u01B0\u1EE3c save.json tr\u1EDF l\u1EA1i");
                  failCount = 0;
                  return;
                }
                failCount++;
                if (failCount === 1 || failCount % 12 === 0) {
                  console.error("[L\u01AFU L\u1ED6I] kh\xF4ng ghi \u0111\u01B0\u1EE3c " + FILE + " (" + err.code + ": " + err.message + ")");
                  console.error("  D\u1EEF li\u1EC7u v\u1EABn n\u1EB1m trong b\u1ED9 nh\u1EDB, server v\u1EABn ch\u1EA1y, s\u1EBD t\u1EF1 th\u1EED l\u1EA1i m\u1ED7i 5 gi\xE2y. C\xE1ch x\u1EED l\xFD: \u0111\xF3ng ch\u01B0\u01A1ng tr\xECnh \u0111ang m\u1EDF file (Explorer xem tr\u01B0\u1EDBc, Excel, tr\xECnh di\u1EC7t virus),");
                  console.error('  b\u1ECF ch\u1EC9-\u0111\u1ECDc: attrib -R "' + FILE + '" ; c\u1EA5p quy\u1EC1n ghi: icacls "' + path.dirname(FILE) + '" /grant %USERNAME%:(OI)(CI)F /T ; ho\u1EB7c \u0111\u01B0a th\u01B0 m\u1EE5c ra ngo\xE0i Desktop/Documents/OneDrive, r\u1ED3i m\u1EDF l\u1EA1i server.');
                }
                timer = setTimeout(function() {
                  timer = null;
                  save();
                }, 5e3);
              }, 200);
            }
            function randomKey(n) {
              var chars = "abcdefghijklmnopqrstuvwxyz0123456789";
              var s = "";
              for (var i = 0; i < n; i++) s += chars[Math.floor(Math.random() * chars.length)];
              return s;
            }
            function findAccount(account) {
              return db.accounts[account] || null;
            }
            function createAccount(account, password) {
              var acc = {
                account: account,
                password: password,
                userId: db.nextUserId++,
                sessionKey: randomKey(24)
              };
              db.accounts[account] = acc;
              save();
              return acc;
            }
            function derivedKey(acc) {
              return require_crypto().createHash("sha256").update("nr|" + acc.account + "|" + acc.password).digest("hex").slice(0, 24);
            }
            function newSession(acc) {
              acc.sessionKey = derivedKey(acc);
              save();
              return acc.sessionKey;
            }
            function playerOfUser(userId) {
              for (var id in db.players) if (db.players[id].player.user_id === userId) return db.players[id];
              return null;
            }
            function addPlayer(p) {
              p.player.id = db.nextPlayerId++;
              db.players[p.player.id] = p;
              save();
              return p;
            }
            module22.exports = {
              derivedKey: derivedKey,
              db: db,
              load: load,
              save: save,
              findAccount: findAccount,
              createAccount: createAccount,
              newSession: newSession,
              playerOfUser: playerOfUser,
              addPlayer: addPlayer,
              randomKey: randomKey
            };
          }
        });
        var require_config = __commonJS2({
          "server/config.js": function server_configJs(exports3, module22) {
            init_define_process_env();
            var __dirname = "/nr/server";
            var fs = require_fs();
            var path = require_path_browserify();
            var FILE = path.join(__dirname, "..", "data", "ConfigData.json");
            var raw = JSON.parse(fs.readFileSync(FILE, "utf8"));
            function byId(list, key) {
              var m = {};
              var _iterator3 = _createForOfIteratorHelper(list), _step3;
              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
                  var row = _step3.value;
                  m[row[key]] = row;
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
              return m;
            }
            var Config = {
              raw: raw,
              hero: byId(raw.hero, "id"),
              heroLevel: byId(raw.hero_level, "level"),
              // upg_exp theo cấp tướng
              level: byId(raw.level, "level"),
              // upg_exp, init_sp theo cấp đội
              chapter: byId(raw.chapter, "id"),
              item: byId(raw.item, "id"),
              equip: byId(raw.equip, "id"),
              skill: byId(raw.skill, "id"),
              // heroQuality[quality][hero_id]
              heroQuality: {},
              // chapterNpc[chapter_id][difficult] -> danh sách npc
              chapterNpc: {},
              globalVar: {}
            };
            var _iterator4 = _createForOfIteratorHelper(raw.hero_quality), _step4;
            try {
              for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
                var _q = _step4.value;
                (Config.heroQuality[_q.quality] = Config.heroQuality[_q.quality] || {})[_q.hero_id] = _q;
              }
            } catch (err) {
              _iterator4.e(err);
            } finally {
              _iterator4.f();
            }
            var _iterator5 = _createForOfIteratorHelper(raw.chapter_npc), _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
                var n = _step5.value;
                var c = Config.chapterNpc[n.chapter_id] = Config.chapterNpc[n.chapter_id] || {};
                (c[n.difficult] = c[n.difficult] || []).push(n);
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
            var _iterator6 = _createForOfIteratorHelper(raw.global_var), _step6;
            try {
              for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
                var g = _step6.value;
                Config.globalVar[g.k] = g.v_string;
              }
            } catch (err) {
              _iterator6.e(err);
            } finally {
              _iterator6.f();
            }
            Config.soulItemOfHero = {};
            var _iterator7 = _createForOfIteratorHelper(raw.item), _step7;
            try {
              for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
                var it = _step7.value;
                if (it.item_type === 2 && it.merge_id) Config.soulItemOfHero[it.merge_id] = it.id;
              }
            } catch (err) {
              _iterator7.e(err);
            } finally {
              _iterator7.f();
            }
            Config.goods2 = {};
            var _iterator8 = _createForOfIteratorHelper(raw.goods2), _step8;
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done; ) {
                var _g = _step8.value;
                (Config.goods2[_g.id] = Config.goods2[_g.id] || []).push(_g);
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
            Config.goods = byId(raw.goods, "id");
            Config.box = byId(raw.box, "id");
            Config.headOk = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "head_ok.json"), "utf8")));
            for (var _i = 0, _arr = _toConsumableArray(Config.headOk); _i < _arr.length; _i++) {
              var hid = _arr[_i];
              var _loop = function _loop2() {
                var r2 = (Config.heroQuality[q] || {})[hid];
                if (r2 && [1, 2, 3, 4].some(function(i) {
                  return !Config.equip[r2["equip_" + i]];
                })) {
                  Config.headOk.delete(hid);
                  return 1;
                }
              };
              for (var q = 1; q <= 20; q++) {
                if (_loop()) break;
              }
            }
            Config.boxDrop = {};
            var rowExists = function rowExists2(r2) {
              return r2.type === 2 ? !!raw.equip.find(function(e) {
                return e.id === r2.item_id;
              }) : r2.type === 1 || r2.type === 6 || r2.type === 7 ? !!itemIds.has(r2.item_id) : true;
            };
            var itemIds = new Set(raw.item.map(function(i) {
              return i.id;
            }));
            var _iterator9 = _createForOfIteratorHelper(raw.box_drop), _step9;
            try {
              for (_iterator9.s(); !(_step9 = _iterator9.n()).done; ) {
                var r = _step9.value;
                if (rowExists(r)) (Config.boxDrop[r.box_id] = Config.boxDrop[r.box_id] || []).push(r);
              }
            } catch (err) {
              _iterator9.e(err);
            } finally {
              _iterator9.f();
            }
            Config.vipLevel = byId(raw.vip_level, "vip");
            Config.maxTeamLevel = _callSpread(Math.max, Math, _toConsumableArray(raw.level.map(function(r2) {
              return r2.level;
            })));
            Config.maxHeroLevel = _callSpread(Math.max, Math, _toConsumableArray(raw.hero_level.map(function(r2) {
              return r2.level;
            })));
            Config.dropsFor = function(chapterId) {
              var id = String(chapterId);
              var out = [];
              var _iterator0 = _createForOfIteratorHelper(raw.item), _step0;
              try {
                for (_iterator0.s(); !(_step0 = _iterator0.n()).done; ) {
                  var it2 = _step0.value;
                  if (it2.drop_chapters && it2.drop_chapters.split("/").includes(id)) out.push({
                    id: it2.id,
                    kind: "item"
                  });
                }
              } catch (err) {
                _iterator0.e(err);
              } finally {
                _iterator0.f();
              }
              var _iterator1 = _createForOfIteratorHelper(raw.equip), _step1;
              try {
                for (_iterator1.s(); !(_step1 = _iterator1.n()).done; ) {
                  var eq = _step1.value;
                  if (eq.drop_chapters && eq.drop_chapters.split("/").includes(id)) out.push({
                    id: eq.id,
                    kind: "equip"
                  });
                }
              } catch (err) {
                _iterator1.e(err);
              } finally {
                _iterator1.f();
              }
              return out;
            };
            module22.exports = Config;
          }
        });
        var require_economy = __commonJS2({
          "server/economy.js": function server_economyJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            function gv(k, def) {
              var v = Config.globalVar[k];
              return v === void 0 ? def : Number(v);
            }
            function free(p) {
              return !!p.god;
            }
            function itemPush(p, id) {
              return ["Item", {
                item: {
                  item_id: Number(id),
                  amount: p.items[id] || 0
                }
              }];
            }
            function equipPush(p, id) {
              return ["Equip", {
                equip: {
                  equip_id: Number(id),
                  amount: p.equips[id] || 0
                }
              }];
            }
            function toolPush(p, id) {
              return ["NinjaTool", {
                ninja_tool: {
                  ninja_tool_id: Number(id),
                  amount: (p.ninjaTools || {})[id] || 0
                }
              }];
            }
            function maxSp(p) {
              var row = Config.level[p.attr.team_lv];
              return row ? row.init_sp : 60;
            }
            function tickSp(p) {
              if (free(p)) return;
              var now = Math.floor(Date.now() / 1e3);
              var iv = gv("INTERVAL_SP", 60), add = gv("PER_SP_ADD", 1);
              if (!p.spTime) p.spTime = now;
              var cap = maxSp(p);
              if (p.attr.sp >= cap) {
                p.spTime = now;
                return;
              }
              var n = Math.floor((now - p.spTime) / iv);
              if (n <= 0) return;
              p.attr.sp = Math.min(cap, p.attr.sp + n * add);
              p.spTime = p.attr.sp >= cap ? now : p.spTime + n * iv;
            }
            function spCountdown(p) {
              if (free(p) || p.attr.sp >= maxSp(p)) return 0;
              var iv = gv("INTERVAL_SP", 60);
              return Math.max(0, iv - (Math.floor(Date.now() / 1e3) - (p.spTime || 0)));
            }
            function soulItem(heroId) {
              return Config.soulItemOfHero[heroId];
            }
            function soulCount(p, heroId) {
              var id = soulItem(heroId);
              return id ? p.items[id] || 0 : 0;
            }
            function pay(p, bill) {
              var pushes = [];
              if (free(p)) return {
                pushes: pushes
              };
              var a = p.attr;
              if (bill.gold && a.gold < bill.gold) return {
                error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
              };
              if (bill.stone && a.stone < bill.stone) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              if (bill.sp) {
                tickSp(p);
                if (a.sp < bill.sp) return {
                  error: "Kh\xF4ng \u0111\u1EE7 th\u1EC3 l\u1EF1c"
                };
              }
              for (var id in bill.items || {}) if ((p.items[id] || 0) < bill.items[id]) return {
                error: "Thi\u1EBFu v\u1EADt ph\u1EA9m " + itemName(id)
              };
              for (var _id in bill.equips || {}) if ((p.equips[_id] || 0) < bill.equips[_id]) return {
                error: "Thi\u1EBFu nh\u1EABn thu\u1EADt " + equipName(_id)
              };
              for (var _id2 in bill.tools || {}) if (((p.ninjaTools || {})[_id2] || 0) < bill.tools[_id2]) return {
                error: "Thi\u1EBFu nh\u1EABn c\u1EE5"
              };
              for (var hid in bill.souls || {}) if (soulCount(p, hid) < bill.souls[hid]) return {
                error: "Thi\u1EBFu h\u1ED3n t\u01B0\u1EDBng (" + soulCount(p, hid) + "/" + bill.souls[hid] + ")"
              };
              if (bill.gold) a.gold -= bill.gold;
              if (bill.stone) a.stone -= bill.stone;
              if (bill.sp) a.sp -= bill.sp;
              for (var _id3 in bill.items || {}) {
                p.items[_id3] -= bill.items[_id3];
                if (p.items[_id3] <= 0) delete p.items[_id3];
                pushes.push(itemPush(p, _id3));
              }
              for (var _id4 in bill.equips || {}) {
                p.equips[_id4] -= bill.equips[_id4];
                if (p.equips[_id4] <= 0) delete p.equips[_id4];
                pushes.push(equipPush(p, _id4));
              }
              for (var _id5 in bill.tools || {}) {
                p.ninjaTools[_id5] -= bill.tools[_id5];
                if (p.ninjaTools[_id5] <= 0) delete p.ninjaTools[_id5];
                pushes.push(toolPush(p, _id5));
              }
              for (var _hid in bill.souls || {}) {
                var _id6 = soulItem(_hid);
                p.items[_id6] -= bill.souls[_hid];
                if (p.items[_id6] <= 0) delete p.items[_id6];
                pushes.push(itemPush(p, _id6));
              }
              return {
                pushes: pushes
              };
            }
            function itemName(id) {
              var it = Config.item[id];
              return it ? String(it.name).trim() : String(id);
            }
            function equipName(id) {
              var e = Config.equip[id];
              return e ? String(e.name).trim() : String(id);
            }
            function parseItemList(str) {
              var out = {};
              var _iterator10 = _createForOfIteratorHelper(String(str || "0").split(";")), _step10;
              try {
                for (_iterator10.s(); !(_step10 = _iterator10.n()).done; ) {
                  var part = _step10.value;
                  var _part$split$map = part.split(",").map(Number), _part$split$map2 = _slicedToArray(_part$split$map, 2), id = _part$split$map2[0], n = _part$split$map2[1];
                  if (id > 0) out[id] = (out[id] || 0) + (n || 1);
                }
              } catch (err) {
                _iterator10.e(err);
              } finally {
                _iterator10.f();
              }
              return out;
            }
            function starterKit(p) {
              var _iterator11 = _createForOfIteratorHelper(String(Config.globalVar.INIT_EQUIPS || "").split(",").map(Number)), _step11;
              try {
                for (_iterator11.s(); !(_step11 = _iterator11.n()).done; ) {
                  var _id7 = _step11.value;
                  if (_id7 > 0) p.equips[_id7] = (p.equips[_id7] || 0) + 1;
                }
              } catch (err) {
                _iterator11.e(err);
              } finally {
                _iterator11.f();
              }
              var give = {
                40010: 10
              };
              var _iterator12 = _createForOfIteratorHelper(Config.raw.item), _step12;
              try {
                for (_iterator12.s(); !(_step12 = _iterator12.n()).done; ) {
                  var it = _step12.value;
                  if (it.item_type === 1 && it.add_exp > 0 && it.quality <= 2) give[it.id] = 5;
                }
              } catch (err) {
                _iterator12.e(err);
              } finally {
                _iterator12.f();
              }
              for (var id in give) p.items[id] = (p.items[id] || 0) + give[id];
              p.ninjaTools = p.ninjaTools || {};
              p.secrets = p.secrets || [];
              p.spTime = Math.floor(Date.now() / 1e3);
            }
            var TZ_OFFSET = 25200;
            function dayIndex(ts) {
              return Math.floor(((ts || Math.floor(Date.now() / 1e3)) + TZ_OFFSET) / 86400);
            }
            function dailyReset(p) {
              var d = dayIndex();
              if (!p.daily) p.daily = {};
              if (p.dailyDay === void 0) {
                p.dailyDay = d;
                for (var _i2 = 0, _Object$keys = Object.keys(p.daily); _i2 < _Object$keys.length; _i2++) {
                  var k = _Object$keys[_i2];
                  if (k.indexOf("PLAYER_GOODS2_COUNT_ID_") === 0) delete p.daily[k];
                }
                return;
              }
              if (p.dailyDay === d) return;
              p.dailyDay = d;
              for (var _i3 = 0, _Object$keys2 = Object.keys(p.daily); _i3 < _Object$keys2.length; _i3++) {
                var _k = _Object$keys2[_i3];
                if (_k.indexOf("PLAYER_GOODS2_COUNT_ID_") === 0) delete p.daily[_k];
              }
            }
            function dayCounters(p) {
              var d = dayIndex();
              dailyReset(p);
              if (!p.counters || p.counters.day !== d) p.counters = {
                day: d
              };
              return p.counters;
            }
            function bump(p, key, n) {
              var c = dayCounters(p);
              c[key] = (c[key] || 0) + (n === void 0 ? 1 : n);
              return c[key];
            }
            function count(p, key) {
              return dayCounters(p)[key] || 0;
            }
            var SKILL_REGEN_SEC = 60;
            function skillMax(p) {
              var v = p.attr && p.attr.vip_lv || 0;
              return v >= 5 ? 50 + v - 5 : 10;
            }
            function skillState(p) {
              var nowSec = Math.floor(Date.now() / 1e3);
              if (!p.skillRegen) {
                var old = Math.max(0, 10 - (dayCounters(p).skill_used || 0) + (p.skillPoints || 0));
                p.skillRegen = {
                  n: old,
                  t: nowSec
                };
                p.skillPoints = 0;
              }
              var st = p.skillRegen, max = skillMax(p);
              if (st.n >= max) st.t = nowSec;
              else {
                var k = Math.floor((nowSec - st.t) / SKILL_REGEN_SEC);
                if (k > 0) {
                  st.n = Math.min(max, st.n + k);
                  st.t = st.n >= max ? nowSec : st.t + k * SKILL_REGEN_SEC;
                }
              }
              return st;
            }
            function skillLeft(p) {
              return skillState(p).n;
            }
            function skillSpend(p) {
              var st = skillState(p);
              if (st.n <= 0) return false;
              if (st.n >= skillMax(p)) st.t = Math.floor(Date.now() / 1e3);
              st.n -= 1;
              return true;
            }
            function skillAdd(p, k) {
              skillState(p).n += k;
            }
            function skillInfo(p) {
              var st = skillState(p);
              return {
                lastTime: st.t,
                leftCount: st.n
              };
            }
            module22.exports = {
              skillMax: skillMax,
              skillLeft: skillLeft,
              skillSpend: skillSpend,
              skillAdd: skillAdd,
              skillInfo: skillInfo,
              gv: gv,
              free: free,
              pay: pay,
              tickSp: tickSp,
              maxSp: maxSp,
              spCountdown: spCountdown,
              soulItem: soulItem,
              soulCount: soulCount,
              itemPush: itemPush,
              equipPush: equipPush,
              toolPush: toolPush,
              parseItemList: parseItemList,
              starterKit: starterKit,
              bump: bump,
              count: count,
              dayCounters: dayCounters,
              dailyReset: dailyReset,
              dayIndex: dayIndex,
              itemName: itemName,
              equipName: equipName
            };
          }
        });
        var require_gear = __commonJS2({
          "server/gear.js": function server_gearJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var MAX_QUALITY = 21;
            var MAX_BAGATE = 200;
            var EXP_SCROLLS = [30104, 30105, 30106, 30107];
            var SECRET_POS = [1, 2, 3, 4, 5, 6];
            var GEM_POS_START = 100;
            var plan = null;
            function bestPlan() {
              if (plan) return plan;
              var tools = {};
              var _iterator13 = _createForOfIteratorHelper(Config.raw.ninja_tool), _step13;
              try {
                for (_iterator13.s(); !(_step13 = _iterator13.n()).done; ) {
                  var t = _step13.value;
                  if (t.type === 5) continue;
                  var c = tools[t.type];
                  if (!c || t.quality > c.quality || t.quality === c.quality && t.fight_value > c.fight_value) tools[t.type] = t;
                }
              } catch (err) {
                _iterator13.e(err);
              } finally {
                _iterator13.f();
              }
              var secrets = Config.raw.equip.filter(function(e2) {
                return e2.type === 2 && !EXP_SCROLLS.includes(e2.id);
              }).sort(function(a, b) {
                return b.quality - a.quality || a.id - b.id;
              });
              var used = /* @__PURE__ */ new Set();
              var secretByPos = {};
              var _iterator14 = _createForOfIteratorHelper(SECRET_POS), _step14;
              try {
                var _loop2 = function _loop22() {
                  var pos = _step14.value;
                  var e2 = secrets.find(function(x) {
                    return !used.has(x.id) && String(x.skill_pos).split("/").includes(String(pos));
                  });
                  if (e2) {
                    used.add(e2.id);
                    secretByPos[pos] = e2;
                  }
                };
                for (_iterator14.s(); !(_step14 = _iterator14.n()).done; ) {
                  _loop2();
                }
              } catch (err) {
                _iterator14.e(err);
              } finally {
                _iterator14.f();
              }
              var gemByPos = {};
              var _iterator15 = _createForOfIteratorHelper(Config.raw.equip.filter(function(x) {
                return x.type === 3;
              })), _step15;
              try {
                for (_iterator15.s(); !(_step15 = _iterator15.n()).done; ) {
                  var e = _step15.value;
                  var _c2 = gemByPos[e.skill_pos];
                  if (!_c2 || e.quality > _c2.quality || e.quality === _c2.quality && e.id > _c2.id) gemByPos[e.skill_pos] = e;
                }
              } catch (err) {
                _iterator15.e(err);
              } finally {
                _iterator15.f();
              }
              plan = {
                tools: tools,
                secretByPos: secretByPos,
                gemByPos: gemByPos
              };
              return plan;
            }
            function secretMaxLv(eq) {
              return eq.quality === 6 ? 20 : eq.quality === 1 ? 1 : 15;
            }
            function maxBasics(h) {
              h.lv = Config.maxHeroLevel;
              h.exp = 0;
              var q = MAX_QUALITY;
              while (q > 17 && !(Config.heroQuality[q] || {})[h.hero_id]) q--;
              if (!(Config.heroQuality[q] || {})[h.hero_id]) {
                for (var x = q - 1; x >= 1; x--) if ((Config.heroQuality[x] || {})[h.hero_id]) {
                  q = x;
                  break;
                }
              }
              h.quality = q;
              h.equips = {};
              if (Config.hero[h.hero_id] && Config.hero[h.hero_id].can_awake) h.has_awake = 1;
              h.bagate = MAX_BAGATE;
            }
            function maxBot(h) {
              maxBasics(h);
              var pl = bestPlan();
              h.tools = {};
              for (var t in pl.tools) h.tools[t] = pl.tools[t].id;
              h.secrets = {};
              for (var pos in pl.secretByPos) {
                var e = pl.secretByPos[pos];
                h.secrets[pos] = {
                  id: -(h.hero_id * 10 + Number(pos)),
                  equip_id: e.id,
                  lv: secretMaxLv(e),
                  pos: Number(pos)
                };
              }
              h.gems = Object.values(pl.gemByPos).map(function(e2) {
                return e2.id;
              });
              return h;
            }
            function takeSecret(p, equipId, heroId, pos, lv) {
              p.secrets = p.secrets || [];
              p.nextSecretId = p.nextSecretId || 1;
              var rec = p.secrets.find(function(s) {
                return s.equip_id === equipId && s.hero_id === heroId && s.pos === pos;
              });
              if (!rec) rec = p.secrets.find(function(s) {
                return s.equip_id === equipId && !s.hero_id && !s.status;
              });
              if (!rec) {
                rec = {
                  id: p.nextSecretId++,
                  equip_id: equipId,
                  lv: 1,
                  exp: 0,
                  pos: 0,
                  status: 0,
                  hero_id: 0
                };
                p.secrets.push(rec);
              }
              rec.lv = lv;
              rec.exp = 0;
              rec.hero_id = heroId;
              rec.pos = pos;
              rec.status = 1;
              return rec;
            }
            function maxPlayerHero(p, h) {
              maxBasics(h);
              var pl = bestPlan();
              var changed = [];
              h.tools = {};
              p.ninjaTools = p.ninjaTools || {};
              for (var t in pl.tools) {
                h.tools[t] = pl.tools[t].id;
                p.ninjaTools[pl.tools[t].id] = Math.max(20, p.ninjaTools[pl.tools[t].id] || 0);
              }
              var old = h.secrets || {};
              var keep = {};
              h.secrets = {};
              for (var pos in pl.secretByPos) {
                var e = pl.secretByPos[pos];
                var rec = takeSecret(p, e.id, h.hero_id, Number(pos), secretMaxLv(e));
                h.secrets[pos] = rec;
                keep[rec.id] = 1;
                changed.push(rec);
              }
              for (var _pos in pl.gemByPos) {
                var _e2 = pl.gemByPos[_pos];
                var gpos = GEM_POS_START + Number(_pos);
                var _rec = takeSecret(p, _e2.id, h.hero_id, gpos, 1);
                h.secrets[gpos] = _rec;
                keep[_rec.id] = 1;
                changed.push(_rec);
              }
              var _loop3 = function _loop32() {
                var rec2 = old[k];
                if (rec2 && !keep[rec2.id]) {
                  var real = (p.secrets || []).find(function(s) {
                    return s.id === rec2.id;
                  });
                  if (real) {
                    real.hero_id = 0;
                    real.pos = 0;
                    real.status = 0;
                    changed.push(real);
                  }
                }
              };
              for (var k in old) {
                _loop3();
              }
              return changed;
            }
            function relink(p) {
              var byId = {};
              var _iterator16 = _createForOfIteratorHelper(p.secrets || []), _step16;
              try {
                for (_iterator16.s(); !(_step16 = _iterator16.n()).done; ) {
                  var s = _step16.value;
                  byId[s.id] = s;
                }
              } catch (err) {
                _iterator16.e(err);
              } finally {
                _iterator16.f();
              }
              for (var id in p.heroes) {
                var h = p.heroes[id];
                for (var pos in h.secrets || {}) h.secrets[pos] = byId[h.secrets[pos] && h.secrets[pos].id] || h.secrets[pos];
              }
            }
            module22.exports = {
              relink: relink,
              maxBot: maxBot,
              maxPlayerHero: maxPlayerHero,
              bestPlan: bestPlan,
              secretMaxLv: secretMaxLv,
              GEM_POS_START: GEM_POS_START,
              MAX_BAGATE: MAX_BAGATE
            };
          }
        });
        var require_game = __commonJS2({
          "server/game.js": function server_gameJs(exports3, module22) {
            init_define_process_env();
            var __dirname = "/nr/server";
            var Config = require_config();
            var store = require_store();
            var START_HEROES = [10020, 10030, 10040, 10050, 10080];
            var START_GOLD = 5e4;
            var START_STONE = 1e3;
            var eco = require_economy();
            function now() {
              return Math.floor(Date.now() / 1e3);
            }
            function heroStats(heroId, quality, lv) {
              var q = (Config.heroQuality[quality] || {})[heroId] || (Config.heroQuality[1] || {})[heroId];
              if (!q) return {
                atk: 50,
                def: 10,
                hp: 500,
                mp: 30,
                mp_def: 10,
                cri: 0.05,
                mp_cri: 0.05
              };
              var k = Math.max(0, lv - 1);
              return {
                atk: Math.round(q.atk + q.atk_inc * k),
                def: Math.round(q.def + q.def_inc * k),
                hp: Math.round(q.hp + q.hp_inc * k),
                mp: Math.round(q.mp + q.mp_inc * k),
                mp_def: Math.round(q.mpdef + q.mpdef_inc * k),
                cri: q.cri,
                mp_cri: q.mp_cri
              };
            }
            var _beastTab = null;
            function beastRow(id, lv) {
              if (!_beastTab) {
                _beastTab = {};
                var _iterator17 = _createForOfIteratorHelper(Config.raw.beast || []), _step17;
                try {
                  for (_iterator17.s(); !(_step17 = _iterator17.n()).done; ) {
                    var r2 = _step17.value;
                    (_beastTab[r2.id] = _beastTab[r2.id] || {})[r2.level] = r2;
                  }
                } catch (err) {
                  _iterator17.e(err);
                } finally {
                  _iterator17.f();
                }
              }
              return (_beastTab[id] || {})[lv] || null;
            }
            function withBeasts(h, s) {
              if (!h || !h.beasts || !h.beasts.length) return s;
              var o = Object.assign({}, s);
              var _iterator18 = _createForOfIteratorHelper(h.beasts), _step18;
              try {
                for (_iterator18.s(); !(_step18 = _iterator18.n()).done; ) {
                  var b = _step18.value;
                  var r2 = beastRow(b.beast_id, b.lv);
                  if (!r2) continue;
                  o.hp += r2.hp || 0;
                  o.atk += r2.atk || 0;
                  o.def += r2.def || 0;
                  o.mp += r2.mp || 0;
                  o.mp_def += r2.mp_def || 0;
                  o.cri += r2.cri || 0;
                  o.mp_cri += r2.mp_cri || 0;
                }
              } catch (err) {
                _iterator18.e(err);
              } finally {
                _iterator18.f();
              }
              return o;
            }
            var _costumes = null;
            var _costumesAt = 0;
            function costumeTable() {
              var f = require_path_browserify().join(__dirname, "..", "data", "costumes.json");
              try {
                var m = require_fs().statSync(f).mtimeMs;
                if (!_costumes || m !== _costumesAt) {
                  _costumes = JSON.parse(require_fs().readFileSync(f, "utf8"));
                  _costumesAt = m;
                }
              } catch (e) {
                _costumes = _costumes || {};
              }
              return _costumes;
            }
            function costumesFor(heroId) {
              var nm = Config.hero[heroId] && String(Config.hero[heroId].name).trim() || String(heroId);
              var generic = [{
                id: 1,
                name: "Trang ph\u1EE5c M\u1EB7c \u0111\u1ECBnh",
                desc: "\u0110\xE3 s\u1EDF h\u1EEFu\nBuff: Kh\xF4ng",
                cost: null,
                buff: {}
              }, {
                id: 2,
                name: nm + " Chi\u1EBFn Binh",
                desc: "S\xE1t th\u01B0\u01A1ng +10%\nHP +5%",
                cost: {
                  gold: 2e6
                },
                buff: {
                  dmg: 0.1,
                  hp: 0.05
                }
              }, {
                id: 3,
                name: nm + " Th\u1EE9c T\u1EC9nh",
                desc: "S\xE1t th\u01B0\u01A1ng +25%\nT\u1EA5n c\xF4ng +15%\nT\u1ED1c \u0111\u1ED9 +1",
                cost: {
                  gold: 1e7,
                  stone: 500
                },
                buff: {
                  dmg: 0.25,
                  atk: 0.15,
                  speed: 1
                }
              }, {
                id: 4,
                name: nm + " Chi\u1EBFn Th\u1EA7n",
                desc: "S\xE1t th\u01B0\u01A1ng +40%\nT\u1EA5n c\xF4ng +25%\nHP +15%\nT\u1ED1c \u0111\u1ED9 +2",
                cost: {
                  gold: 3e7,
                  stone: 1500
                },
                buff: {
                  dmg: 0.4,
                  atk: 0.25,
                  hp: 0.15,
                  speed: 2
                }
              }, {
                id: 5,
                name: nm + " Hi\u1EC1n Nh\xE2n Ho\xE1",
                desc: "S\xE1t th\u01B0\u01A1ng +60%\nT\u1EA5n c\xF4ng +40%\nHP +30%\nPh\xF2ng th\u1EE7 +20%\nT\u1ED1c \u0111\u1ED9 +3",
                cost: {
                  gold: 8e7,
                  stone: 4e3
                },
                buff: {
                  dmg: 0.6,
                  atk: 0.4,
                  hp: 0.3,
                  def: 0.2,
                  speed: 3
                }
              }];
              var t = costumeTable()[heroId];
              if (!t) return generic;
              return t.concat(generic.filter(function(g) {
                return g.id >= 4 && !t.some(function(x) {
                  return x.id === g.id;
                });
              }));
            }
            function applyCostume(h, s) {
              var c = costumesFor(h.hero_id).find(function(x) {
                return x.id === (h.costume || 1);
              });
              var b = c && c.buff || {};
              if (!Object.keys(b).length) return s;
              var o = Object.assign({}, s);
              o.atk = Math.round(s.atk * (1 + (b.dmg || 0)) * (1 + (b.atk || 0)));
              o.mp = Math.round(s.mp * (1 + (b.dmg || 0)));
              o.hp = Math.round(s.hp * (1 + (b.hp || 0)));
              o.def = Math.round(s.def * (1 + (b.def || 0)));
              if (b.speed) o.nr_speed = b.speed;
              return o;
            }
            var OWNER = /* @__PURE__ */ new WeakMap();
            function ownerOf(h) {
              var p = OWNER.get(h);
              if (!p) {
                for (var id in store.db.players) {
                  var q = store.db.players[id];
                  for (var k in q.heroes) OWNER.set(q.heroes[k], q);
                }
                p = OWNER.get(h);
              }
              return p;
            }
            function sageTier(p) {
              if (!p || p.god) return 0;
              var n = 0;
              for (var k in p.heroes) if (p.heroes[k].quality >= 19) n++;
              return n >= 8 ? 3 : n >= 5 ? 2 : n >= 3 ? 1 : 0;
            }
            var SAGE_BONUS = [0, 0.03, 0.06, 0.1];
            function applySage(h, s) {
              var t = sageTier(ownerOf(h));
              if (!t) return s;
              var m = 1 + SAGE_BONUS[t], o = Object.assign({}, s);
              o.atk = Math.round(s.atk * m);
              o.hp = Math.round(s.hp * m);
              o.def = Math.round(s.def * m);
              o.mp = Math.round(s.mp * m);
              return o;
            }
            function goldenMul() {
              if (store.db.goldenUntil && Date.now() < store.db.goldenUntil) return 2;
              var hr = new Date(Date.now() + 7 * 36e5).getUTCHours();
              return hr === 20 ? 2 : 1;
            }
            var SKILL_OPEN_QUALITY = [1, 2, 4, 7, 12];
            function heroRecord(h) {
              var r2 = Object.assign({
                hero_id: h.hero_id,
                lv: h.lv,
                exp: h.exp,
                quality: h.quality,
                beast: 0,
                has_awake: h.has_awake || 0,
                status: h.status || 0,
                bagate_level: 0
              }, applySage(h, applyCostume(h, withBeasts(h, heroStats(h.hero_id, h.quality, h.lv)))));
              r2.costume = h.costume || 1;
              r2.beast = (h.beasts || []).reduce(function(m, b) {
                return Math.max(m, (Number(b.beast_id) || 0) - 3e4);
              }, 0);
              if (!(r2.beast >= 0 && r2.beast <= 9)) r2.beast = 0;
              r2.element = h.element || 0;
              r2.element_opts = String((Config.hero[h.hero_id] || {}).element_opts || "");
              r2.element_changes = h.elementChanges || 0;
              for (var i = 1; i <= 12; i++) r2["skill_" + i + "_lv"] = h.skills ? h.skills[i - 1] || 0 : i <= 5 ? 1 : 0;
              for (var _i4 = 1; _i4 <= 5; _i4++) if ((h.quality || 1) < SKILL_OPEN_QUALITY[_i4 - 1]) r2["skill_" + _i4 + "_lv"] = 0;
              r2.sel_tf_skill = h.selTf || 0;
              r2.bagate_level = h.bagate || 0;
              var eq = h.equips || {}, tools = h.tools || {}, sec = h.secrets || {};
              var learned = h.equips ? 0 : 1;
              for (var _i5 = 1; _i5 <= 6; _i5++) {
                r2["equip_" + _i5] = eq[_i5] !== void 0 ? eq[_i5] : learned;
                r2["ninja_tool_" + _i5] = tools[_i5] || 0;
              }
              for (var _i6 = 1; _i6 <= 6; _i6++) {
                r2["secret_" + _i6 + "_id"] = sec[_i6] ? sec[_i6].equip_id : 0;
                r2["secret_" + _i6 + "_lv"] = sec[_i6] ? sec[_i6].lv : 0;
              }
              var gems = [];
              for (var k in sec) if (Number(k) > 100 && sec[k]) gems.push(sec[k].equip_id);
              var _iterator19 = _createForOfIteratorHelper(h.gems || []), _step19;
              try {
                for (_iterator19.s(); !(_step19 = _iterator19.n()).done; ) {
                  var g = _step19.value;
                  gems.push(g);
                }
              } catch (err) {
                _iterator19.e(err);
              } finally {
                _iterator19.f();
              }
              for (var _i7 = 1; _i7 <= 3; _i7++) r2["gem_" + _i7 + "_id"] = gems[_i7 - 1] || 0;
              return r2;
            }
            function newPlayer(userId, name) {
              var p = {
                player: {
                  id: 0,
                  user_id: userId,
                  user_name: name,
                  platform: "local",
                  create_time: now(),
                  last_signin_time: now(),
                  last_signin_ip: "127.0.0.1"
                },
                attr: {
                  team_name: name,
                  team_lv: 1,
                  team_exp: 0,
                  vip_lv: 0,
                  vip_exp: 0,
                  gold: START_GOLD,
                  stone: START_STONE,
                  sp: 60,
                  arena_point: 0,
                  group_point: 0,
                  cs_group_point: 0,
                  ninja_point: 0,
                  dark_arena_point: 0,
                  cs_dark_arena_point: 0,
                  icon: 10020,
                  had_recharge_gift: 0,
                  card_time: 0,
                  is_card_forever: 0
                },
                heroes: {},
                // hero_id -> {hero_id, lv, exp, quality, has_awake, skills[5]}
                items: {},
                // item_id -> amount
                equips: {},
                // equip_id -> amount
                chapters: {},
                // difficult -> { chapter_id -> star }
                guideStep: 12,
                // 12 = đã qua hướng dẫn tân thủ
                lastDialogId: 0,
                daily: {}
              };
              var _iterator20 = _createForOfIteratorHelper(START_HEROES), _step20;
              try {
                for (_iterator20.s(); !(_step20 = _iterator20.n()).done; ) {
                  var id = _step20.value;
                  newHero(p, id);
                }
              } catch (err) {
                _iterator20.e(err);
              } finally {
                _iterator20.f();
              }
              eco.starterKit(p);
              p.attr.sp = eco.maxSp(p);
              return store.addPlayer(p);
            }
            function noelOn() {
              var st = require_store();
              return !(st.db && st.db.noel === 0);
            }
            function playerInfo(p) {
              eco.tickSp(p);
              return {
                player: p.player,
                player_attr: p.attr,
                nr_noel_lobby: noelOn() ? 1 : 0
              };
            }
            function bagInfo(p) {
              return {
                items: Object.keys(p.items).map(function(id) {
                  return {
                    item_id: Number(id),
                    amount: p.items[id]
                  };
                }),
                equip: Object.keys(p.equips).map(function(id) {
                  return {
                    equip_id: Number(id),
                    amount: p.equips[id]
                  };
                }),
                ninja_tools: []
              };
            }
            function chapterInfo(p) {
              var chapters = {};
              var _loop4 = function _loop42(d2) {
                var list = Object.keys(p.chapters[d2]).map(function(cid) {
                  return {
                    chapter_id: Number(cid),
                    star: p.chapters[d2][cid]
                  };
                });
                if (list.length) chapters[d2] = list;
              };
              for (var d in p.chapters) {
                _loop4(d);
              }
              return {
                chapters: chapters
              };
            }
            function herosInfo(p) {
              var heros = {};
              for (var id in p.heroes) heros[id] = heroRecord(p.heroes[id]);
              return {
                heros: heros
              };
            }
            function addTeamExp(p, exp) {
              p.attr.team_exp += exp;
              for (; ; ) {
                var row = Config.level[p.attr.team_lv];
                if (!row || !row.upg_exp || p.attr.team_exp < row.upg_exp || !Config.level[p.attr.team_lv + 1]) break;
                p.attr.team_exp -= row.upg_exp;
                p.attr.team_lv += 1;
                p.attr.sp += Config.level[p.attr.team_lv].init_sp;
              }
            }
            function heroLevelCap(h) {
              var p = ownerOf(h);
              return p && !p.god ? p.attr.team_lv : Infinity;
            }
            function addHeroExp(h, exp) {
              h.exp += exp;
              var cap = heroLevelCap(h);
              for (; ; ) {
                var row = Config.heroLevel[h.lv];
                if (!row || !row.upg_exp || !Config.heroLevel[h.lv + 1]) break;
                if (h.lv >= cap) {
                  h.exp = Math.min(h.exp, row.upg_exp - 1);
                  break;
                }
                if (h.exp < row.upg_exp) break;
                h.exp -= row.upg_exp;
                h.lv += 1;
              }
            }
            var isSoulItem = function isSoulItem2(id) {
              var it = Config.item[id];
              return !!(it && it.item_type === 2 && it.merge_id);
            };
            function addItem(p, id, amount, kind) {
              var eqc = Config.equip[id], itc = Config.item[id];
              var eq = kind === "equip" ? eqc : kind === "item" ? itc ? null : eqc : isSoulItem(id) ? null : eqc;
              if (eq && eq.type !== 1) {
                p.secrets = p.secrets || [];
                p.nextSecretId = p.nextSecretId || 1;
                var recs = [];
                for (var i = 0; i < amount; i++) {
                  var rec = {
                    id: p.nextSecretId++,
                    equip_id: Number(id),
                    lv: 1,
                    exp: 0,
                    pos: 0,
                    status: 0,
                    hero_id: 0
                  };
                  p.secrets.push(rec);
                  recs.push(rec);
                }
                return {
                  kind: "secret",
                  id: id,
                  amount: amount,
                  recs: recs
                };
              }
              if (eq) {
                p.equips[id] = (p.equips[id] || 0) + amount;
                return {
                  kind: "equip",
                  id: id,
                  amount: p.equips[id]
                };
              }
              p.items[id] = (p.items[id] || 0) + amount;
              return {
                kind: "item",
                id: id,
                amount: p.items[id]
              };
            }
            function addItemPushes(r2) {
              if (r2.kind === "secret") return r2.recs.map(function(rec) {
                return ["Secret", {
                  secret: rec
                }];
              });
              if (r2.kind === "equip") return [["Equip", {
                equip: {
                  equip_id: r2.id,
                  amount: r2.amount
                }
              }]];
              return [["Item", {
                item: {
                  item_id: r2.id,
                  amount: r2.amount
                }
              }]];
            }
            function chapterDayMulti() {
              return 1;
            }
            var isSpecial = function isSpecial2(chapterId) {
              return chapterId >= 55e3 && chapterId < 56e3;
            };
            var groupKey = function groupKey2(chapterId) {
              return "chgrp_" + Math.floor(chapterId / 10);
            };
            function chapterTodayCount(p, chapterId, difficult) {
              return isSpecial(chapterId) ? eco.count(p, groupKey(chapterId)) : eco.count(p, "ch_" + chapterId + "_" + difficult);
            }
            function bumpChapter(p, chapterId, difficult) {
              eco.bump(p, "ch_" + chapterId + "_" + difficult);
              if (isSpecial(chapterId)) eco.bump(p, groupKey(chapterId));
            }
            function chapterResetCount(p, chapterId, difficult) {
              return eco.count(p, "chreset_" + chapterId + "_" + difficult);
            }
            function chapterLimit(p, chapterId) {
              var ch = Config.chapter[chapterId];
              if (!ch) return 0;
              var bonus = ch.difficult === 5 && p && p.attr.vip_lv >= 4 ? 1 : 0;
              return (ch.per_day_count + bonus) * chapterDayMulti();
            }
            function chapterOpen(p, chapterId) {
              var ch = Config.chapter[chapterId];
              return !!ch && p.attr.team_lv >= (ch.lv_limit || 0);
            }
            function beforeFight(p, session, chapterId, difficult, heroIds) {
              var ch = Config.chapter[chapterId];
              if (!ch) return {
                error: "Kh\xF4ng c\xF3 \u1EA3i " + chapterId
              };
              if (!p.god) {
                if (!chapterOpen(p, chapterId)) return {
                  error: "C\u1EA7n c\u1EA5p \u0111\u1ED9i " + ch.lv_limit
                };
                if (ch.per_day_count > 0 && chapterTodayCount(p, chapterId, difficult) >= chapterLimit(p, chapterId)) return {
                  error: "H\u1EBFt l\u01B0\u1EE3t \u0111\xE1nh \u1EA3i h\xF4m nay"
                };
              }
              var paid = eco.pay(p, {
                sp: ch.cost_sp
              });
              if (paid.error) return paid;
              if (p.god) p.attr.sp -= Math.min(ch.cost_sp, p.attr.sp);
              var items = rollChapterDrops(chapterId, p);
              var sign = store.randomKey(16);
              session.fights[sign] = {
                chapterId: chapterId,
                difficult: difficult,
                heroIds: heroIds,
                items: items,
                started: now()
              };
              store.save();
              return {
                sign: sign,
                items: items
              };
            }
            function afterFight(p, session, sign, isWin, star) {
              var f = session.fights[sign];
              if (!f) return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete session.fights[sign];
              var ch = Config.chapter[f.chapterId];
              var pushes = [];
              if (!isWin) return {
                data: {
                  exp: 0,
                  gold: 0,
                  items: [],
                  isFirst3Star: false
                },
                pushes: pushes
              };
              var prev = (p.chapters[f.difficult] || {})[f.chapterId] || 0;
              var isFirst3Star = star === 3 && prev < 3;
              (p.chapters[f.difficult] = p.chapters[f.difficult] || {})[f.chapterId] = Math.max(prev, star);
              bumpChapter(p, f.chapterId, f.difficult);
              countChapterDaily(p, f.difficult);
              if (f.heroIds && f.heroIds.length) p.lastTeam = f.heroIds.slice();
              _callSpread(pushes.push, pushes, _toConsumableArray(grantChapter(p, ch, f.heroIds, f.items)));
              store.save();
              return {
                data: {
                  exp: ch.team_exp,
                  gold: ch.coin,
                  items: f.items,
                  isFirst3Star: isFirst3Star
                },
                pushes: pushes
              };
            }
            var CHAPTER_BOX_ROWS = {};
            var _iterator21 = _createForOfIteratorHelper(Config.raw.chapter_box || []), _step21;
            try {
              for (_iterator21.s(); !(_step21 = _iterator21.n()).done; ) {
                var _r5 = _step21.value;
                if (_r5.box_id && _r5.weight > 0) (CHAPTER_BOX_ROWS[_r5.chapter_id] = CHAPTER_BOX_ROWS[_r5.chapter_id] || []).push(_r5);
              }
            } catch (err) {
              _iterator21.e(err);
            } finally {
              _iterator21.f();
            }
            var BOX_ROW_BY_ID = {};
            for (var _i8 = 0, _Object$values = Object.values(Config.boxDrop); _i8 < _Object$values.length; _i8++) {
              var rows = _Object$values[_i8];
              var _iterator22 = _createForOfIteratorHelper(rows), _step22;
              try {
                for (_iterator22.s(); !(_step22 = _iterator22.n()).done; ) {
                  var r = _step22.value;
                  BOX_ROW_BY_ID[r.id] = r;
                }
              } catch (err) {
                _iterator22.e(err);
              } finally {
                _iterator22.f();
              }
            }
            function rollChapterDrops(chapterId, p) {
              var ch = Config.chapter[chapterId];
              var n = ch.min_box_drop + Math.floor(Math.random() * (ch.max_box_drop - ch.min_box_drop + 1));
              var boxes = CHAPTER_BOX_ROWS[chapterId];
              var items = [];
              if (boxes) {
                var pending = {};
                var used = function used2(r2) {
                  return {
                    total: (p && p.dropTotal && p.dropTotal[r2.id] || 0) + (pending[r2.id] || 0),
                    day: (p ? eco.count(p, "drop_" + r2.id) : 0) + (pending[r2.id] || 0)
                  };
                };
                for (var i = 0; i < n; i++) {
                  var _rows = Config.boxDrop[pickWeighted(boxes).box_id];
                  if (!_rows || !_rows.length) continue;
                  var _r = pickWeighted(_rows);
                  for (var hop = 0; hop < 8 && _r.next_id; hop++) {
                    var u = used(_r);
                    if (_r.drop_limit && u.total >= _r.drop_limit || _r.day_limit && u.day >= _r.day_limit) _r = BOX_ROW_BY_ID[_r.next_id] || _r;
                    else break;
                  }
                  pending[_r.id] = (pending[_r.id] || 0) + 1;
                  items.push(dropItem(_r.type, _r.item_id, _r.amount, _r.id));
                }
                return items;
              }
              var pool = Config.dropsFor(chapterId);
              for (var _i9 = 0; _i9 < n && pool.length; _i9++) {
                var d = pool[Math.floor(Math.random() * pool.length)];
                items.push(dropItem(d.kind === "equip" ? 2 : 1, d.id, 1));
              }
              return items;
            }
            function dropItem(type, id, amount, rid) {
              var kind = type === 2 ? "equip" : "item";
              var it = kind === "item" ? Config.item[id] : null;
              if (type === 1 && it) type = it.item_type === 2 ? 6 : it.item_type === 3 ? 7 : 1;
              return {
                item_id: id,
                amount: amount,
                type: type,
                kind: kind,
                rid: rid
              };
            }
            function grantChapter(p, ch, heroIds, items) {
              var pushes = [];
              var gm = goldenMul();
              p.attr.gold += ch.coin * gm;
              addTeamExp(p, ch.team_exp * gm);
              var _iterator23 = _createForOfIteratorHelper(heroIds || []), _step23;
              try {
                for (_iterator23.s(); !(_step23 = _iterator23.n()).done; ) {
                  var hid = _step23.value;
                  var h = p.heroes[hid];
                  if (!h) continue;
                  addHeroExp(h, ch.hero_exp * gm);
                  pushes.push(["Hero", {
                    hero: heroRecord(h)
                  }]);
                }
              } catch (err) {
                _iterator23.e(err);
              } finally {
                _iterator23.f();
              }
              var _iterator24 = _createForOfIteratorHelper(items), _step24;
              try {
                for (_iterator24.s(); !(_step24 = _iterator24.n()).done; ) {
                  var it = _step24.value;
                  _callSpread(pushes.push, pushes, _toConsumableArray(addItemPushes(addItem(p, it.item_id, it.amount, it.kind))));
                  if (it.rid) {
                    p.dropTotal = p.dropTotal || {};
                    p.dropTotal[it.rid] = (p.dropTotal[it.rid] || 0) + 1;
                    eco.bump(p, "drop_" + it.rid);
                  }
                }
              } catch (err) {
                _iterator24.e(err);
              } finally {
                _iterator24.f();
              }
              pushes.push(["PlayerAttr", {
                gold: p.attr.gold,
                sp: p.attr.sp,
                team_exp: p.attr.team_exp,
                team_lv: p.attr.team_lv
              }]);
              return pushes;
            }
            function countChapterDaily(p, difficult) {
              var type = {
                1: 3,
                2: 4,
                3: 5,
                4: 6,
                5: 9,
                8: 18
              }[Number(difficult)];
              if (type) eco.bump(p, "daily_" + type);
            }
            function skillCap(heroId, slot) {
              var cfg = Config.hero[heroId];
              var sk = cfg && Config.skill[cfg["skill_id_" + slot]];
              if (!sk) return 0;
              return Math.min(sk.max_level || 1, 99);
            }
            function maxSkills(h) {
              h.skills = h.skills || [];
              for (var i = 1; i <= 12; i++) {
                var cap = skillCap(h.hero_id, i);
                if (cap > 0) h.skills[i - 1] = cap;
              }
            }
            function maxBeasts(h) {
              h.beasts = [];
              for (var k = 0; k < 9; k++) h.beasts.push({
                beast_id: 30001 + k,
                lv: 10,
                exp: 0
              });
            }
            function newHero(p, heroId) {
              var h = {
                hero_id: heroId,
                lv: 1,
                exp: 0,
                quality: 1,
                has_awake: 0,
                skills: [1, 1, 1, 1, 1]
              };
              p.heroes[heroId] = h;
              if (p.god) {
                h.lv = Config.maxHeroLevel;
                maxSkills(h);
                maxBeasts(h);
                require_gear().maxPlayerHero(p, h);
              } else h.equips = {};
              return h;
            }
            function attrPush(p) {
              var a = p.attr;
              return ["PlayerAttr", {
                gold: a.gold,
                stone: a.stone,
                sp: a.sp,
                team_exp: a.team_exp,
                team_lv: a.team_lv,
                vip_lv: a.vip_lv,
                vip_exp: a.vip_exp,
                arena_point: a.arena_point,
                group_point: a.group_point,
                cs_group_point: a.cs_group_point,
                ninja_point: a.ninja_point,
                dark_arena_point: a.dark_arena_point,
                cs_dark_arena_point: a.cs_dark_arena_point,
                had_recharge_gift: a.had_recharge_gift
              }];
            }
            function buyGoods2(p, goodsId) {
              var tiers = Config.goods2[goodsId];
              if (!tiers) return {
                error: "Kh\xF4ng c\xF3 h\xE0ng " + goodsId
              };
              eco.dailyReset(p);
              var key = "PLAYER_GOODS2_COUNT_ID_" + goodsId;
              var bought = p.daily[key] || 0;
              if (Number(goodsId) === 1001 && bought >= 1e3) return {
                error: "H\xF4m nay \u0111\xE3 mua th\u1EC3 l\u1EF1c \u0111\u1EE7 1000 l\u1EA7n"
              };
              var tier = tiers.find(function(t) {
                return t.buy_count === bought + 1;
              }) || tiers[tiers.length - 1];
              if (tier.price_type === 2) {
                if (p.attr.stone < tier.price) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= tier.price;
              } else if (tier.price_type === 1) {
                if (p.attr.gold < tier.price) return {
                  error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
                };
                p.attr.gold -= tier.price;
              }
              if (tier.need_vip_lv && p.attr.vip_lv < tier.need_vip_lv && !p.god && Number(goodsId) !== 1001) {
                if (tier.price_type === 2) p.attr.stone += tier.price;
                else if (tier.price_type === 1) p.attr.gold += tier.price;
                return {
                  error: "C\u1EA7n VIP " + tier.need_vip_lv + " \u0111\u1EC3 mua l\u1EA7n " + (bought + 1)
                };
              }
              var crit = false;
              if (tier.type === 1) p.attr.sp += tier.value;
              else if (tier.type === 2) {
                crit = Math.random() * 100 < Number(Config.globalVar.BUY_GOLD_CRIT || 0);
                p.attr.gold += tier.value * (crit ? 2 : 1);
                eco.bump(p, "daily_14");
              } else if (tier.type === 10) eco.skillAdd(p, tier.value);
              else if (tier.type === 3 && p.arena) {
                p.arena.fightCount = 0;
                p.arena.lastFightTime = 0;
              }
              p.daily[key] = bought + 1;
              store.save();
              var pushes = [attrPush(p)];
              if (crit) pushes.unshift(["Goods2Crit", {}]);
              if (tier.type === 10) {
                pushes.push(["SkillUpgradeInfo", p.god ? {
                  lastTime: now(),
                  leftCount: 99
                } : eco.skillInfo(p)]);
              }
              return {
                data: {},
                pushes: pushes
              };
            }
            function pickWeighted(rows2) {
              var total = rows2.reduce(function(s, r2) {
                return s + r2.weight;
              }, 0);
              var x = Math.random() * total;
              var _iterator25 = _createForOfIteratorHelper(rows2), _step25;
              try {
                for (_iterator25.s(); !(_step25 = _iterator25.n()).done; ) {
                  var _r2 = _step25.value;
                  x -= _r2.weight;
                  if (x <= 0) return _r2;
                }
              } catch (err) {
                _iterator25.e(err);
              } finally {
                _iterator25.f();
              }
              return rows2[rows2.length - 1];
            }
            var BOX_OF_TAG = {
              1: 50012,
              2: 50022,
              3: 50031
            };
            function rollBox(p, boxId, count) {
              var rows2 = Config.boxDrop[boxId];
              var items = [];
              var pushes = [];
              for (var i = 0; i < count; i++) {
                var _r3 = pickWeighted(rows2);
                var type = _r3.type, itemId = _r3.item_id, amount = _r3.amount;
                if (type === 3 && p.heroes[itemId]) {
                  pushes.push(["Hero2Soul", {
                    heroId: itemId
                  }]);
                  type = 6;
                  amount = Config.hero[itemId] ? Config.hero[itemId].sum_soul : 10;
                  itemId = Config.soulItemOfHero[itemId] || itemId;
                }
                if (type === 3) {
                  newHero(p, itemId);
                  _callSpread(pushes.push, pushes, _toConsumableArray(gearPushes(p.heroes[itemId])));
                  pushes.push(["Hero", {
                    hero: heroRecord(p.heroes[itemId])
                  }]);
                } else if (type === 6 || type === 1 || type === 7 || type === 2) {
                  _callSpread(pushes.push, pushes, _toConsumableArray(addItemPushes(addItem(p, itemId, amount, type === 2 ? "equip" : "item"))));
                } else if (type === 13) {
                  p.ninjaTools = p.ninjaTools || {};
                  p.ninjaTools[itemId] = (p.ninjaTools[itemId] || 0) + amount;
                  pushes.push(["NinjaTool", {
                    ninja_tool: {
                      ninja_tool_id: itemId,
                      amount: p.ninjaTools[itemId]
                    }
                  }]);
                } else if (type === 4) p.attr.gold += amount;
                else if (type === 5) p.attr.stone += amount;
                else if (type === 10) p.attr.sp += amount;
                items.push({
                  type: type,
                  item_id: itemId,
                  amount: amount
                });
              }
              pushes.push(attrPush(p));
              return {
                items: items,
                pushes: pushes
              };
            }
            function buyBox(p, tag, count) {
              var boxId = BOX_OF_TAG[tag];
              if (tag === 3) {
                var ids = String(Config.globalVar.MYSTER_BOX_IDS || "").split(",").map(Number).filter(Boolean);
                var wd = new Date((now() + 25200) * 1e3).getUTCDay();
                if (ids[wd]) boxId = ids[wd];
              }
              var box = Config.box[boxId];
              var rows2 = Config.boxDrop[boxId];
              if (!box || !rows2) return {
                error: "Kh\xF4ng c\xF3 h\xF2m " + tag
              };
              count = count === 10 ? 10 : 1;
              var cost = box.open_price * count * (count === 10 ? 0.9 : 1);
              if (box.price_type === 1) {
                if (p.attr.gold < cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
                };
                p.attr.gold -= cost;
              } else {
                if (p.attr.stone < cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= cost;
              }
              var _rollBox = rollBox(p, boxId, count), items = _rollBox.items, pushes = _rollBox.pushes;
              eco.bump(p, "daily_2", count);
              store.save();
              return {
                data: {
                  items: items
                },
                pushes: pushes
              };
            }
            var CARDS = {
              3101: {
                key: "PLAYER_CARD_EXPIRE_TIME",
                days: 30
              },
              3102: {
                forever: true
              },
              3103: {
                key: "PLAYER_GOLD_CARD_EXPIRE_TIME",
                days: 30
              },
              3104: {
                key: "PLAYER_WEEK_CARD_EXPIRE_TIME",
                days: 7
              },
              3105: {
                key: "PLAYER_PLATINUM_WEEK_CARD_EXPIRE_TIME",
                days: 7
              }
            };
            function cardInfo(p) {
              return Object.assign({}, p.cards || {});
            }
            function recharge(p, goodsId, firstBuy) {
              var g = Config.goods[goodsId];
              if (!g) return {
                error: "Kh\xF4ng c\xF3 g\xF3i n\u1EA1p " + goodsId
              };
              var drop = (Config.raw.goods_drop || []).find(function(r2) {
                return r2.goods_id === Number(goodsId);
              }) || {
                type: 5,
                amount: Math.round(g.price * 100 / 99),
                first_buy_extra_stone: 0
              };
              var pushes = [];
              var stone = 0;
              if (drop.type === 5) stone = drop.amount + (firstBuy ? drop.first_buy_extra_stone || 0 : 0);
              else if (drop.type === 15) {
                var _rows2 = Config.boxDrop[drop.target_id] || [];
                _callSpread(pushes.push, pushes, _toConsumableArray(grantAll(p, _rows2.map(function(r2) {
                  return {
                    type: r2.type,
                    item_id: r2.item_id,
                    amount: r2.amount
                  };
                })).filter(function(x) {
                  return x[0] !== "PlayerAttr";
                })));
              } else if (firstBuy) stone = drop.first_buy_extra_stone || 0;
              p.attr.stone += stone;
              var kc = drop.type === 5 ? drop.amount : Math.round(g.price * 100 / 99);
              p.attr.vip_exp += kc;
              for (; ; ) {
                var row = Config.vipLevel[p.attr.vip_lv];
                if (!row || !Config.vipLevel[p.attr.vip_lv + 1] || !(row.upg_vip_exp > 0) || p.attr.vip_exp < row.upg_vip_exp) break;
                p.attr.vip_lv += 1;
              }
              var card = CARDS[goodsId];
              if (card) {
                p.cards = p.cards || {};
                if (card.forever) {
                  p.cards.MONTH_CARD_FOREVER = 1;
                  p.attr.is_card_forever = 1;
                } else {
                  var base = Math.max(p.cards[card.key] || 0, now());
                  p.cards[card.key] = base + card.days * 86400;
                  if (card.key === "PLAYER_CARD_EXPIRE_TIME") p.attr.card_time = p.cards[card.key];
                }
              }
              p.events = p.events || {};
              var c = p.events.counters = p.events.counters || {};
              c.recharge_stone = (c.recharge_stone || 0) + kc;
              c.recharge_times = (c.recharge_times || 0) + 1;
              c.recharge_days = c.recharge_days || {};
              c.recharge_days[Math.floor((now() + 25200) / 86400)] = 1;
              store.save();
              return {
                data: {
                  orderId: "local-" + Date.now()
                },
                pushes: [].concat(_toConsumableArray(pushes), [attrPush(p), ["RechargeSuccess", {}]])
              };
            }
            function maxOut(p) {
              p.attr.team_lv = Config.maxTeamLevel;
              p.attr.team_exp = 0;
              p.attr.gold = 999999999;
              p.attr.stone = 999999999;
              p.attr.sp = 9999;
              p.attr.vip_lv = 19;
              p.attr.vip_exp = 99999999;
              for (var _i0 = 0, _arr2 = ["arena_point", "group_point", "cs_group_point", "ninja_point", "dark_arena_point", "cs_dark_arena_point"]; _i0 < _arr2.length; _i0++) {
                var k = _arr2[_i0];
                p.attr[k] = 9999999;
              }
              p.god = true;
              for (var id in Config.chapter) {
                var c = Config.chapter[id];
                (p.chapters[c.difficult] = p.chapters[c.difficult] || {})[id] = 3;
              }
              var gear = require_gear();
              for (var _id8 in p.heroes) {
                var h = p.heroes[_id8];
                h.lv = Config.maxHeroLevel;
                h.exp = 0;
                maxSkills(h);
                maxBeasts(h);
                gear.maxPlayerHero(p, h);
              }
              store.save();
              return p;
            }
            function grant(p, type, itemId, amount) {
              var a = p.attr;
              switch (Number(type)) {
                case 1:
                case 2: {
                  var ps = addItemPushes(addItem(p, itemId, amount, Number(type) === 2 ? "equip" : "item"));
                  return ps.length === 1 ? ps[0] : ["__multi", ps];
                }
                case 3:
                  a.gold += amount;
                  break;
                case 4:
                  a.stone += amount;
                  break;
                case 5:
                  a.sp += amount;
                  break;
                case 6:
                  a.arena_point += amount;
                  break;
                case 7:
                  a.dark_arena_point += amount;
                  break;
                case 8:
                  a.ninja_point += amount;
                  break;
                case 9:
                  a.group_point += amount;
                  break;
                case 10:
                  addTeamExp(p, amount);
                  break;
                default:
                  break;
              }
              return null;
            }
            function grantAll(p, rewards) {
              var pushes = [];
              var _iterator26 = _createForOfIteratorHelper(rewards), _step26;
              try {
                for (_iterator26.s(); !(_step26 = _iterator26.n()).done; ) {
                  var _r4 = _step26.value;
                  var push = grant(p, _r4.type, _r4.item_id, _r4.amount);
                  if (push && push[0] === "__multi") _callSpread(pushes.push, pushes, _toConsumableArray(push[1]));
                  else if (push) pushes.push(push);
                }
              } catch (err) {
                _iterator26.e(err);
              } finally {
                _iterator26.f();
              }
              pushes.push(attrPush(p));
              store.save();
              return pushes;
            }
            function gearPushes(h) {
              return Object.values(h.secrets || {}).filter(Boolean).map(function(rec) {
                return ["Secret", {
                  secret: rec
                }];
              });
            }
            module22.exports = {
              heroLevelCap: heroLevelCap,
              withBeasts: withBeasts,
              sageTier: sageTier,
              goldenMul: goldenMul,
              costumeTable: costumeTable,
              costumesFor: costumesFor,
              applyCostume: applyCostume,
              gearPushes: gearPushes,
              newPlayer: newPlayer,
              playerInfo: playerInfo,
              noelOn: noelOn,
              bagInfo: bagInfo,
              chapterInfo: chapterInfo,
              herosInfo: herosInfo,
              heroRecord: heroRecord,
              heroStats: heroStats,
              beforeFight: beforeFight,
              afterFight: afterFight,
              now: now,
              buyGoods2: buyGoods2,
              buyBox: buyBox,
              rollBox: rollBox,
              recharge: recharge,
              SKILL_OPEN_QUALITY: SKILL_OPEN_QUALITY,
              cardInfo: cardInfo,
              maxOut: maxOut,
              attrPush: attrPush,
              newHero: newHero,
              maxSkills: maxSkills,
              maxBeasts: maxBeasts,
              skillCap: skillCap,
              addItem: addItem,
              addItemPushes: addItemPushes,
              addTeamExp: addTeamExp,
              addHeroExp: addHeroExp,
              grant: grant,
              grantAll: grantAll,
              pickWeighted: pickWeighted,
              rollChapterDrops: rollChapterDrops,
              grantChapter: grantChapter,
              countChapterDaily: countChapterDaily,
              chapterDayMulti: chapterDayMulti,
              bumpChapter: bumpChapter,
              isSpecial: isSpecial,
              groupKey: groupKey,
              chapterTodayCount: chapterTodayCount,
              chapterResetCount: chapterResetCount,
              chapterLimit: chapterLimit,
              chapterOpen: chapterOpen
            };
          }
        });
        var require_ninja = __commonJS2({
          "server/features/ninja.js": function server_features_ninjaJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var eco = require_economy();
            var SKILL_LEVEL = {};
            var _iterator27 = _createForOfIteratorHelper(Config.raw.skill_level || []), _step27;
            try {
              for (_iterator27.s(); !(_step27 = _iterator27.n()).done; ) {
                var r = _step27.value;
                (SKILL_LEVEL[r.level] = SKILL_LEVEL[r.level] || {})[r.quality] = r;
              }
            } catch (err) {
              _iterator27.e(err);
            } finally {
              _iterator27.f();
            }
            var BA_MEN = {};
            var _iterator28 = _createForOfIteratorHelper(Config.raw.ba_men || []), _step28;
            try {
              for (_iterator28.s(); !(_step28 = _iterator28.n()).done; ) {
                var _r8 = _step28.value;
                BA_MEN[_r8.level] = _r8;
              }
            } catch (err) {
              _iterator28.e(err);
            } finally {
              _iterator28.f();
            }
            var BEAST = {};
            var _iterator29 = _createForOfIteratorHelper(Config.raw.beast || []), _step29;
            try {
              for (_iterator29.s(); !(_step29 = _iterator29.n()).done; ) {
                var _r9 = _step29.value;
                (BEAST[_r9.id] = BEAST[_r9.id] || {})[_r9.level] = _r9;
              }
            } catch (err) {
              _iterator29.e(err);
            } finally {
              _iterator29.f();
            }
            var NINJA_TOOL = {};
            var _iterator30 = _createForOfIteratorHelper(Config.raw.ninja_tool || []), _step30;
            try {
              for (_iterator30.s(); !(_step30 = _iterator30.n()).done; ) {
                var _r0 = _step30.value;
                NINJA_TOOL[_r0.id] = _r0;
              }
            } catch (err) {
              _iterator30.e(err);
            } finally {
              _iterator30.f();
            }
            var SEAL_COST = {
              18: 5,
              19: 10,
              20: 15
            };
            var QUALITY_UP = {};
            var _iterator31 = _createForOfIteratorHelper(Config.raw.hero_quality_up || []), _step31;
            try {
              for (_iterator31.s(); !(_step31 = _iterator31.n()).done; ) {
                var _r1 = _step31.value;
                QUALITY_UP[_r1.quality] = _r1;
              }
            } catch (err) {
              _iterator31.e(err);
            } finally {
              _iterator31.f();
            }
            function skillPointsLeft(p) {
              if (p.god) return 99;
              return eco.skillLeft(p);
            }
            var H = {};
            var MAX_QUALITY = 21;
            function maxQualityOf(heroId) {
              var q = MAX_QUALITY;
              while (q > 17 && !(Config.heroQuality[q] || {})[heroId]) q--;
              return q;
            }
            var TAIL_FIRST = 30001;
            var TAIL_MAX_LV = 10;
            var spareOf = function spareOf2(eq) {
              return eq.type === 3 ? 4 : eq.type === 2 && eq.quality === 6 ? 10 : 2;
            };
            function hero(p, id) {
              return p.heroes[Number(id)];
            }
            function heroPush(h) {
              return ["Hero", {
                hero: game.heroRecord(h)
              }];
            }
            function ensureHero(p, heroId) {
              if (!Config.hero[heroId]) return null;
              if (!p.heroes[heroId]) game.newHero(p, heroId);
              return p.heroes[heroId];
            }
            function fillBag(p) {
              var _iterator32 = _createForOfIteratorHelper(Config.raw.item), _step32;
              try {
                for (_iterator32.s(); !(_step32 = _iterator32.n()).done; ) {
                  var it = _step32.value;
                  if (it.item_type === 11) continue;
                  if (it.item_type === 10) {
                    p.items[it.id] = 1;
                    continue;
                  }
                  if (it.item_type === 5) {
                    delete p.items[it.id];
                    continue;
                  }
                  p.items[it.id] = 9999;
                }
              } catch (err) {
                _iterator32.e(err);
              } finally {
                _iterator32.f();
              }
              var _iterator33 = _createForOfIteratorHelper(Config.raw.equip), _step33;
              try {
                for (_iterator33.s(); !(_step33 = _iterator33.n()).done; ) {
                  var eq = _step33.value;
                  if (eq.type === 1) p.equips[eq.id] = 999;
                }
              } catch (err) {
                _iterator33.e(err);
              } finally {
                _iterator33.f();
              }
              p.secrets = p.secrets || [];
              p.nextSecretId = p.nextSecretId || 1;
              var have = {};
              var _iterator34 = _createForOfIteratorHelper(p.secrets), _step34;
              try {
                for (_iterator34.s(); !(_step34 = _iterator34.n()).done; ) {
                  var s = _step34.value;
                  have[s.equip_id] = (have[s.equip_id] || 0) + 1;
                }
              } catch (err) {
                _iterator34.e(err);
              } finally {
                _iterator34.f();
              }
              var freeCnt = {};
              var _iterator35 = _createForOfIteratorHelper(p.secrets), _step35;
              try {
                for (_iterator35.s(); !(_step35 = _iterator35.n()).done; ) {
                  var _s = _step35.value;
                  if (!_s.hero_id && !_s.status) freeCnt[_s.equip_id] = (freeCnt[_s.equip_id] || 0) + 1;
                }
              } catch (err) {
                _iterator35.e(err);
              } finally {
                _iterator35.f();
              }
              var _iterator36 = _createForOfIteratorHelper(Config.raw.equip), _step36;
              try {
                for (_iterator36.s(); !(_step36 = _iterator36.n()).done; ) {
                  var _eq = _step36.value;
                  if (_eq.type === 1) continue;
                  for (var n = _eq.type === 2 ? freeCnt[_eq.id] || 0 : have[_eq.id] || 0; n < spareOf(_eq); n++) {
                    p.secrets.push({
                      id: p.nextSecretId++,
                      equip_id: _eq.id,
                      lv: 1,
                      exp: 0,
                      pos: 0,
                      status: 0,
                      hero_id: 0
                    });
                  }
                }
              } catch (err) {
                _iterator36.e(err);
              } finally {
                _iterator36.f();
              }
              var _iterator37 = _createForOfIteratorHelper(p.secrets), _step37;
              try {
                for (_iterator37.s(); !(_step37 = _iterator37.n()).done; ) {
                  var _s2 = _step37.value;
                  var e = Config.equip[_s2.equip_id];
                  if (e && e.type === 2) _s2.lv = 20;
                }
              } catch (err) {
                _iterator37.e(err);
              } finally {
                _iterator37.f();
              }
              var spare = {};
              p.secrets = p.secrets.filter(function(s2) {
                if (s2.hero_id || s2.status) return true;
                spare[s2.equip_id] = (spare[s2.equip_id] || 0) + 1;
                return spare[s2.equip_id] <= spareOf(Config.equip[s2.equip_id] || {});
              });
              p.ninjaTools = p.ninjaTools || {};
              var _iterator38 = _createForOfIteratorHelper(Config.raw.ninja_tool), _step38;
              try {
                for (_iterator38.s(); !(_step38 = _iterator38.n()).done; ) {
                  var t = _step38.value;
                  p.ninjaTools[t.id] = 20;
                }
              } catch (err) {
                _iterator38.e(err);
              } finally {
                _iterator38.f();
              }
              store.save();
            }
            H.GMBag = function(s) {
              fillBag(s.player);
              return {};
            };
            H.GetSecrets = function(s) {
              return {
                secrets: s.player.secrets || []
              };
            };
            H.BagInfo = function(s) {
              var p = s.player;
              var out = game.bagInfo(p);
              out.ninja_tools = Object.keys(p.ninjaTools || {}).map(function(id) {
                return {
                  ninja_tool_id: Number(id),
                  amount: p.ninjaTools[id]
                };
              });
              return out;
            };
            H.UseItem = function(s, _ref) {
              var _ref2 = _slicedToArray(_ref, 3), itemId = _ref2[0], heroId = _ref2[1], amount = _ref2[2];
              var p = s.player;
              itemId = Number(itemId);
              heroId = Number(heroId);
              amount = Number(amount) || 1;
              var it = Config.item[itemId];
              if (!it) return {
                error: "Kh\xF4ng c\xF3 v\u1EADt ph\u1EA9m " + itemId
              };
              if (p.god && !p.items[itemId]) p.items[itemId] = 9999;
              var keep = function keep2() {
                return eco.itemPush(p, itemId);
              };
              var pushes = [];
              if (it.item_type === 2 && it.merge_id) {
                var hid = it.merge_id;
                if (!Config.hero[hid]) return {
                  error: "Kh\xF4ng c\xF3 t\u01B0\u1EDBng " + hid
                };
                if (p.heroes[hid] && !p.god) return {
                  error: "\u0110\xE3 c\xF3 t\u01B0\u1EDBng n\xE0y"
                };
                var paid = eco.pay(p, {
                  items: _defineProperty({}, itemId, Config.hero[hid].sum_soul || 10)
                });
                if (paid.error) return paid;
                var h = ensureHero(p, hid);
                _callSpread(pushes.push, pushes, _toConsumableArray(paid.pushes).concat(_toConsumableArray(game.gearPushes(h)), [heroPush(h)]));
                if (p.god) pushes.push(keep());
                store.save();
                return {
                  data: {
                    use_item_id: itemId
                  },
                  pushes: pushes
                };
              }
              if (it.item_type === 1 && heroId) {
                var _h = hero(p, heroId);
                if (!_h) return {
                  error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
                };
                if (_h.lv >= game.heroLevelCap(_h)) return {
                  error: "C\u1EA5p t\u01B0\u1EDBng \u0111\xE3 b\u1EB1ng c\u1EA5p \u0111\u1ED9i (" + _h.lv + "), h\xE3y l\xEAn c\u1EA5p \u0111\u1ED9i tr\u01B0\u1EDBc"
                };
                var _paid = eco.pay(p, {
                  items: _defineProperty({}, itemId, amount)
                });
                if (_paid.error) return _paid;
                game.addHeroExp(_h, (it.add_exp || 0) * amount);
                _callSpread(pushes.push, pushes, _toConsumableArray(_paid.pushes).concat([heroPush(_h)]));
                if (p.god) pushes.push(keep());
                store.save();
                return {
                  data: {
                    use_item_id: itemId
                  },
                  pushes: pushes
                };
              }
              if (it.item_type === 3 && it.merge_id) {
                var eq = Config.equip[it.merge_id];
                if (!eq) return {
                  error: "Kh\xF4ng c\xF3 nh\u1EABn thu\u1EADt " + it.merge_id
                };
                var need = eq.forge_amount || amount;
                var _paid2 = eco.pay(p, {
                  gold: it.item_com_coin || 0,
                  items: _defineProperty({}, itemId, need)
                });
                if (_paid2.error) return _paid2;
                var r2 = game.addItem(p, eq.id, 1, "equip");
                store.save();
                return {
                  data: {
                    use_item_id: itemId
                  },
                  pushes: [].concat(_toConsumableArray(_paid2.pushes), _toConsumableArray(game.addItemPushes(r2)), [game.attrPush(p)], _toConsumableArray(p.god ? [keep()] : []))
                };
              }
              var FREE_BOX = {
                10090: [50012, 10],
                10100: [50031, 1],
                10250: [50022, 1],
                10260: [50022, 10]
              };
              if (FREE_BOX[itemId]) {
                var _FREE_BOX$itemId = _slicedToArray(FREE_BOX[itemId], 2), boxId = _FREE_BOX$itemId[0], n = _FREE_BOX$itemId[1];
                var _paid3 = eco.pay(p, {
                  items: _defineProperty({}, itemId, 1)
                });
                if (_paid3.error) return _paid3;
                var _r6 = game.rollBox(p, boxId, n);
                store.save();
                return {
                  data: {
                    items: _r6.items,
                    use_item_id: itemId
                  },
                  pushes: [].concat(_toConsumableArray(_paid3.pushes), _toConsumableArray(_r6.pushes), _toConsumableArray(p.god ? [keep()] : []))
                };
              }
              if ((it.item_type === 12 || it.item_type === 8) && it.merge_id && Config.boxDrop[it.merge_id]) {
                var _paid4 = eco.pay(p, {
                  items: _defineProperty({}, itemId, amount)
                });
                if (_paid4.error) return _paid4;
                var _r7 = game.rollBox(p, it.merge_id, amount);
                store.save();
                return {
                  data: {
                    items: _r7.items,
                    use_item_id: itemId
                  },
                  pushes: [].concat(_toConsumableArray(_paid4.pushes), _toConsumableArray(_r7.pushes), _toConsumableArray(p.god ? [keep()] : []))
                };
              }
              if (it.item_type === 5) {
                var _paid5 = eco.pay(p, {
                  items: _defineProperty({}, itemId, amount)
                });
                if (_paid5.error) return _paid5;
                p.attr.gold += (it.sell_price || 0) * amount;
                _callSpread(pushes.push, pushes, _toConsumableArray(_paid5.pushes).concat([game.attrPush(p)]));
              }
              if (p.god) pushes.push(keep());
              store.save();
              return {
                data: {
                  use_item_id: itemId,
                  items: []
                },
                pushes: pushes
              };
            };
            H.SellItem = function(s, _ref3) {
              var _ref4 = _slicedToArray(_ref3, 2), id = _ref4[0], num = _ref4[1];
              var p = s.player;
              id = Number(id);
              num = Number(num) || 1;
              var it = Config.item[id];
              if (!it) return {
                error: "Kh\xF4ng c\xF3 v\u1EADt ph\u1EA9m"
              };
              var paid = eco.pay(p, {
                items: _defineProperty({}, id, num)
              });
              if (paid.error) return paid;
              p.attr.gold += (it.sell_price || 0) * num;
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(paid.pushes), [game.attrPush(p)])
              };
            };
            H.SellEquip = function(s, _ref5) {
              var _ref6 = _slicedToArray(_ref5, 2), id = _ref6[0], num = _ref6[1];
              var p = s.player;
              id = Number(id);
              num = Number(num) || 1;
              var eq = Config.equip[id];
              if (!eq) return {
                error: "Kh\xF4ng c\xF3 nh\u1EABn thu\u1EADt"
              };
              var paid = eco.pay(p, {
                equips: _defineProperty({}, id, num)
              });
              if (paid.error) return paid;
              p.attr.gold += (eq.sell_price || eq.level * 10 || 10) * num;
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(paid.pushes), [game.attrPush(p)])
              };
            };
            H.UpgradeQuality = function(s, _ref7) {
              var _ref8 = _slicedToArray(_ref7, 1), heroId = _ref8[0];
              var p = s.player;
              var h = hero(p, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              var pushesExtra = [];
              var cfgHero = Config.hero[h.hero_id];
              if (h.quality >= maxQualityOf(h.hero_id)) {
                if (cfgHero.can_awake && !h.has_awake) {
                  var paid = eco.pay(p, {
                    equips: cfgHero.awake_equip_id ? _defineProperty({}, cfgHero.awake_equip_id, 1) : {}
                  });
                  if (paid.error) return paid;
                  h.has_awake = 1;
                  store.save();
                  return {
                    data: {},
                    pushes: [].concat(_toConsumableArray(paid.pushes), [heroPush(h)])
                  };
                }
                return {
                  error: "\u0110\xE3 t\u1ED1i \u0111a"
                };
              }
              if (!p.god) {
                var q = QUALITY_UP[h.quality] || {};
                for (var i = 1; i <= 6; i++) if (!(h.equips || {})[i]) return {
                  error: "Ph\u1EA3i h\u1ECDc \u0111\u1EE7 6 nh\u1EABn thu\u1EADt tr\u01B0\u1EDBc"
                };
                var bill = {
                  souls: {},
                  equips: {}
                };
                if (q.need_soul > 0) bill.souls[h.hero_id] = q.need_soul;
                var needEquips = q.need_item && q.need_item !== "0" ? String(q.need_item).split(",").map(Number) : [];
                if (q.type === 1) needEquips = [cfgHero.awake_equip_id];
                else if (q.type === 2) needEquips = String(cfgHero.awake2_equip_ids || "").split(",").map(Number);
                var _iterator39 = _createForOfIteratorHelper(needEquips), _step39;
                try {
                  for (_iterator39.s(); !(_step39 = _iterator39.n()).done; ) {
                    var id = _step39.value;
                    if (id > 0) bill.equips[id] = (bill.equips[id] || 0) + 1;
                  }
                } catch (err) {
                  _iterator39.e(err);
                } finally {
                  _iterator39.f();
                }
                if (q.need_fruit > 0) {
                  var b = (h.beasts || []).find(function(x) {
                    return x.beast_id === TAIL_FIRST + q.need_fruit - 1;
                  });
                  if (!b || b.lv < q.fruit_level) return {
                    error: "C\u1EA7n v\u0129 th\xFA " + q.need_fruit + " \u0111u\xF4i c\u1EA5p " + q.fruit_level
                  };
                }
                if (h.quality >= 18) bill.items = {
                  815: SEAL_COST[h.quality] || 5
                };
                var _paid6 = eco.pay(p, bill);
                if (_paid6.error) return _paid6;
                _callSpread(pushesExtra.push, pushesExtra, _toConsumableArray(_paid6.pushes));
              }
              var tierBefore = game.sageTier(p);
              h.quality += 1;
              if (p.god) delete h.equips;
              else h.equips = {};
              var _iterator40 = _createForOfIteratorHelper(Config.raw.hero_quality_up), _step40;
              try {
                for (_iterator40.s(); !(_step40 = _iterator40.n()).done; ) {
                  var _q2 = _step40.value;
                  if (_q2.quality < h.quality && _q2.is_open === 1 && _q2.new_skill > 0 && Config.hero[h.hero_id]["skill_id_" + _q2.new_skill]) {
                    h.skills = h.skills || [];
                    if (!h.skills[_q2.new_skill - 1]) h.skills[_q2.new_skill - 1] = 1;
                  }
                }
              } catch (err) {
                _iterator40.e(err);
              } finally {
                _iterator40.f();
              }
              store.save();
              if (game.sageTier(p) !== tierBefore) {
                for (var _id9 in p.heroes) if (p.heroes[_id9] !== h) pushesExtra.push(heroPush(p.heroes[_id9]));
              }
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(pushesExtra), [heroPush(h)])
              };
            };
            H.LearnEquip = function(s, _ref0) {
              var _ref1 = _slicedToArray(_ref0, 3), equipId = _ref1[0], heroId = _ref1[1], index = _ref1[2];
              var p = s.player;
              var h = hero(p, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              equipId = Number(equipId);
              index = Number(index);
              if (!p.god) {
                var q = (Config.heroQuality[h.quality] || {})[h.hero_id];
                if (q && q["equip_" + index] && q["equip_" + index] !== equipId) return {
                  error: "Kh\xF4ng \u0111\xFAng nh\u1EABn thu\u1EADt c\u1EE7a \xF4 n\xE0y"
                };
                if ((h.equips || {})[index]) return {
                  error: "\xD4 n\xE0y \u0111\xE3 h\u1ECDc"
                };
                var eq = Config.equip[equipId];
                if (eq && eq.level > h.lv) return {
                  error: "T\u01B0\u1EDBng c\u1EA7n c\u1EA5p " + eq.level
                };
              }
              var paid = eco.pay(p, {
                equips: _defineProperty({}, equipId, 1)
              });
              if (paid.error) return paid;
              (h.equips = h.equips || {})[index] = 1;
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(paid.pushes), [heroPush(h)])
              };
            };
            function skillIndex(h, skillId) {
              var cfg = Config.hero[h.hero_id];
              var awkRev = {
                21086: 21084,
                31086: 31084,
                21087: 21081,
                31087: 31081
              };
              var sid = awkRev[Number(skillId)] || Number(skillId);
              for (var i = 1; i <= 12; i++) if (cfg["skill_id_" + i] === sid) return i;
              return 0;
            }
            H.UpgradeSkill = function(s, _ref10) {
              var _ref11 = _slicedToArray(_ref10, 2), heroId = _ref11[0], skillId = _ref11[1];
              var p = s.player;
              var h = hero(p, heroId);
              var i = h ? skillIndex(h, skillId) : 0;
              if (!i) return {
                error: "Kh\xF4ng c\xF3 k\u1EF9 n\u0103ng"
              };
              h.skills = h.skills || [];
              var cap = game.skillCap(h.hero_id, i) || 1;
              var cur = h.skills[i - 1] || 1;
              if (cur >= cap) return {
                error: "K\u1EF9 n\u0103ng \u0111\xE3 t\u1ED1i \u0111a"
              };
              var pushes = [];
              if (!p.god) {
                var sk = Config.skill[Config.hero[h.hero_id]["skill_id_" + i]] || {};
                if ((sk.quality === 1 || sk.quality === 2) && cur >= h.lv) return {
                  error: "C\u1EA5p k\u1EF9 n\u0103ng kh\xF4ng v\u01B0\u1EE3t c\u1EA5p t\u01B0\u1EDBng"
                };
                if (sk.quality === 3 && cur + 20 >= h.lv) return {
                  error: "C\u1EA7n t\u01B0\u1EDBng c\u1EA5p " + (cur + 21)
                };
                if (skillPointsLeft(p) <= 0) return {
                  error: "H\u1EBFt \u0111i\u1EC3m k\u1EF9 n\u0103ng, ch\u1EDD h\u1ED3i 1 \u0111i\u1EC3m/ph\xFAt"
                };
                var row = (SKILL_LEVEL[cur] || {})[sk.quality] || {};
                var paid = eco.pay(p, {
                  gold: row.price || 0
                });
                if (paid.error) return paid;
                _callSpread(pushes.push, pushes, _toConsumableArray(paid.pushes).concat([game.attrPush(p)]));
                eco.skillSpend(p);
                eco.bump(p, "daily_7");
              }
              h.skills[i - 1] = p.god ? cap : cur + 1;
              store.save();
              pushes.push(heroPush(h));
              return {
                data: {
                  skillLv: h.skills[i - 1],
                  leftCount: skillPointsLeft(p)
                },
                pushes: pushes
              };
            };
            H.UpgradeTfSkill = function(s, _ref12) {
              var _ref13 = _slicedToArray(_ref12, 2), heroId = _ref13[0], skillId = _ref13[1];
              var p = s.player;
              var h = hero(p, heroId);
              var i = h ? skillIndex(h, skillId) : 0;
              if (!i) return {
                error: "Kh\xF4ng c\xF3 k\u1EF9 n\u0103ng"
              };
              h.skills = h.skills || [];
              var cur = h.skills[i - 1] || 0;
              var souls = String(Config.globalVar.TF_SKILL_UPGRADE_COST_SOUL || "").split(",").map(Number);
              var golds = String(Config.globalVar.TF_SKILL_UPGRADE_COST_GOLD || "").split(",").map(Number);
              var lvs = String(Config.globalVar.TF_SKILL_UPGRADE_NEED_LEVEL || "").split(",").map(Number);
              var cap = Math.min(game.skillCap(h.hero_id, i) || 5, souls.length + 1);
              if (cur >= cap) return {
                error: "Thi\xEAn ph\xFA \u0111\xE3 t\u1ED1i \u0111a"
              };
              var pushes = [];
              if (!p.god) {
                if (cur >= 1) {
                  if (h.lv < (lvs[cur - 1] || 0)) return {
                    error: "C\u1EA7n t\u01B0\u1EDBng c\u1EA5p " + lvs[cur - 1]
                  };
                  var paid = eco.pay(p, {
                    gold: golds[cur - 1] || 0,
                    souls: _defineProperty({}, h.hero_id, souls[cur - 1] || 0)
                  });
                  if (paid.error) return paid;
                  _callSpread(pushes.push, pushes, _toConsumableArray(paid.pushes).concat([game.attrPush(p)]));
                }
              }
              h.skills[i - 1] = p.god ? cap : cur + 1;
              store.save();
              pushes.push(heroPush(h));
              return {
                data: {
                  skillLv: h.skills[i - 1],
                  leftCount: skillPointsLeft(p)
                },
                pushes: pushes
              };
            };
            H.SkillUpgradeInfo = function(s) {
              return s.player.god ? {
                lastTime: game.now(),
                leftCount: 99
              } : eco.skillInfo(s.player);
            };
            H.SelectTfSkill = function(s, _ref14) {
              var _ref15 = _slicedToArray(_ref14, 2), heroId = _ref15[0], skillId = _ref15[1];
              var h = hero(s.player, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              h.selTf = Number(skillId);
              store.save();
              return {
                data: {
                  selTfSkill: h.selTf
                },
                pushes: [heroPush(h)]
              };
            };
            H.UpgradeBaMen = function(s, _ref16) {
              var _ref17 = _slicedToArray(_ref16, 2), heroId = _ref17[0], level = _ref17[1];
              var p = s.player;
              var h = hero(p, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              level = Number(level);
              var row = BA_MEN[level];
              if (!row) return {
                error: "B\xE1t m\xF4n \u0111\xE3 t\u1ED1i \u0111a"
              };
              if (!p.god && level !== (h.bagate || 0) + 1) return {
                error: "Ph\u1EA3i l\xEAn t\u1EEBng c\u1EA5p"
              };
              var bill = {
                gold: row.gold || 0,
                stone: row.stone || 0
              };
              if (row.item_id && row.item_count) bill.items = _defineProperty({}, row.item_id, row.item_count);
              if (row.soul) bill.souls = _defineProperty({}, h.hero_id, row.soul);
              var paid = eco.pay(p, bill);
              if (paid.error) return paid;
              h.bagate = level;
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(paid.pushes), [game.attrPush(p), heroPush(h)])
              };
            };
            H.GetAllHeroStatus = function(s) {
              return {
                heros: Object.values(s.player.heroes).map(function(h) {
                  return {
                    hero_id: h.hero_id,
                    status: (s.player.heroStatus || {})[h.hero_id] || (((s.player.guild || {}).hires || []).some(function(x) {
                      return x.hero_id === h.hero_id;
                    }) ? 1 : 0)
                  };
                })
              };
            };
            H.GetHeroAwakeTasks = function(s, _ref18) {
              var _ref19 = _slicedToArray(_ref18, 1), heroId = _ref19[0];
              var cfg = Config.hero[Number(heroId)];
              var out = {};
              if (cfg && cfg.awake_task_ids) {
                var _iterator41 = _createForOfIteratorHelper(String(cfg.awake_task_ids).split("/")), _step41;
                try {
                  for (_iterator41.s(); !(_step41 = _iterator41.n()).done; ) {
                    var t = _step41.value;
                    if (t) out[t] = 1;
                  }
                } catch (err) {
                  _iterator41.e(err);
                } finally {
                  _iterator41.f();
                }
              }
              return out;
            };
            H.GenerateAwakeTask = function() {
              return {};
            };
            function secretPush(sec) {
              return ["Secret", {
                secret: sec
              }];
            }
            H.WearSecret = function(s, _ref20) {
              var _ref21 = _slicedToArray(_ref20, 3), heroId = _ref21[0], pos = _ref21[1], secretId = _ref21[2];
              var p = s.player;
              var h = hero(p, heroId);
              var sec = (p.secrets || []).find(function(x) {
                return x.id === Number(secretId);
              });
              if (!h || !sec) return {
                error: "Kh\xF4ng c\xF3 b\xED k\xEDp"
              };
              pos = Number(pos);
              h.secrets = h.secrets || {};
              var old = h.secrets[pos];
              if (old) {
                old.hero_id = 0;
                old.pos = 0;
                old.status = 0;
              }
              sec.hero_id = h.hero_id;
              sec.pos = pos;
              sec.status = 1;
              h.secrets[pos] = sec;
              store.save();
              var pushes = [secretPush(sec), heroPush(h)];
              if (old) pushes.unshift(secretPush(old));
              return {
                data: {},
                pushes: pushes
              };
            };
            H.UnWearSecret = function(s, _ref22) {
              var _ref23 = _slicedToArray(_ref22, 1), secretId = _ref23[0];
              var p = s.player;
              var sec = (p.secrets || []).find(function(x) {
                return x.id === Number(secretId);
              });
              if (!sec) return {
                error: "Kh\xF4ng c\xF3 b\xED k\xEDp"
              };
              var h = hero(p, sec.hero_id);
              if (h && h.secrets) {
                for (var k in h.secrets) if (h.secrets[k].id === sec.id) delete h.secrets[k];
              }
              sec.hero_id = 0;
              sec.pos = 0;
              sec.status = 0;
              store.save();
              return {
                data: {},
                pushes: h ? [secretPush(sec), heroPush(h)] : [secretPush(sec)]
              };
            };
            H.UpgradeGem = function(s, _ref24) {
              var _ref25 = _slicedToArray(_ref24, 2), equipId = _ref25[0], type = _ref25[1];
              var p = s.player;
              var eq = Config.equip[Number(equipId)];
              if (!eq || eq.type !== 3 || !eq.forge_id) return {
                error: "Ng\u1ECDc \u0111\xE3 t\u1ED1i \u0111a"
              };
              var need = eq.forge_amount || 4;
              var pushes = [];
              var times = 0;
              for (; ; ) {
                var free = (p.secrets || []).filter(function(x) {
                  return x.equip_id === eq.id && !x.hero_id && !x.status;
                });
                if (free.length < need) break;
                if (!eq.forge_item_id && !p.god) {
                  if (p.attr.gold < eq.forge_coin) {
                    if (!times) return {
                      error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
                    };
                    break;
                  }
                  p.attr.gold -= eq.forge_coin;
                }
                var _iterator42 = _createForOfIteratorHelper(free.slice(0, need)), _step42;
                try {
                  for (_iterator42.s(); !(_step42 = _iterator42.n()).done; ) {
                    var g = _step42.value;
                    p.secrets.splice(p.secrets.indexOf(g), 1);
                    pushes.push(["DeleteSecret", {
                      secret: g.id
                    }]);
                  }
                } catch (err) {
                  _iterator42.e(err);
                } finally {
                  _iterator42.f();
                }
                p.nextSecretId = p.nextSecretId || 1;
                var rec = {
                  id: p.nextSecretId++,
                  equip_id: eq.forge_id,
                  lv: 1,
                  exp: 0,
                  pos: 0,
                  status: 0,
                  hero_id: 0
                };
                p.secrets.push(rec);
                pushes.push(["Secret", {
                  secret: rec
                }]);
                times++;
                if (Number(type) !== 1) break;
              }
              if (!times) return {
                error: "Kh\xF4ng \u0111\u1EE7 ng\u1ECDc \u0111\u1EC3 gh\xE9p"
              };
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            H.UnWearNinjaTool = function(s, _ref26) {
              var _ref27 = _slicedToArray(_ref26, 2), heroId = _ref27[0], type = _ref27[1];
              var p = s.player;
              var h = hero(p, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              var id = (h.tools || {})[Number(type)] || 0;
              if (h.tools) delete h.tools[Number(type)];
              if (!p.god && id) {
                (p.ninjaTools = p.ninjaTools || {})[id] = (p.ninjaTools[id] || 0) + 1;
              }
              store.save();
              var amount = p.god ? (p.ninjaTools || {})[id] || 20 : (p.ninjaTools || {})[id] || 0;
              return {
                data: {
                  ninja_tool: {
                    ninja_tool_id: id,
                    amount: amount
                  }
                },
                pushes: [heroPush(h)].concat(_toConsumableArray(p.god ? [] : [eco.toolPush(p, id)]))
              };
            };
            H.WearNinjaTool = function(s, _ref28) {
              var _ref29 = _slicedToArray(_ref28, 3), heroId = _ref29[0], type = _ref29[1], toolId = _ref29[2];
              var p = s.player;
              var h = hero(p, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              type = Number(type);
              toolId = Number(toolId);
              var pushes = [];
              if (!p.god) {
                if (((p.ninjaTools || {})[toolId] || 0) <= 0) return {
                  error: "Kh\xF4ng c\xF3 nh\u1EABn c\u1EE5 n\xE0y trong t\xFAi"
                };
                var old = (h.tools || {})[type];
                p.ninjaTools[toolId] -= 1;
                if (p.ninjaTools[toolId] <= 0) delete p.ninjaTools[toolId];
                pushes.push(eco.toolPush(p, toolId));
                if (old) {
                  p.ninjaTools[old] = (p.ninjaTools[old] || 0) + 1;
                  pushes.push(eco.toolPush(p, old));
                }
              }
              (h.tools = h.tools || {})[type] = toolId;
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(pushes), [heroPush(h)])
              };
            };
            H.UpgradeNinjaTool = function(s, _ref30) {
              var _ref31 = _slicedToArray(_ref30, 2), toolId = _ref31[0], idList = _ref31[1];
              var p = s.player;
              var t = NINJA_TOOL[Number(toolId)];
              if (!t || !t.target_item) return {
                error: "Kh\xF4ng n\xE2ng \u0111\u01B0\u1EE3c"
              };
              var pushes = [];
              if (!p.god) {
                var bill = {
                  gold: t.forge_coin || 0,
                  stone: t.forge_stone || 0,
                  tools: {},
                  items: eco.parseItemList(t.forge_item)
                };
                var ids = String(idList || "").split(",").map(Number).filter(function(x) {
                  return x > 0;
                });
                var need = (t.forge_amount || 0) + 1;
                var use = ids.length ? ids : Array(need).fill(t.id);
                if (use.length < need) return {
                  error: "C\u1EA7n " + need + " nh\u1EABn c\u1EE5 c\xF9ng d\xF2ng"
                };
                var _iterator43 = _createForOfIteratorHelper(use.slice(0, need)), _step43;
                try {
                  for (_iterator43.s(); !(_step43 = _iterator43.n()).done; ) {
                    var id = _step43.value;
                    var u = NINJA_TOOL[id];
                    if (!u || u.forge_id !== t.forge_id) return {
                      error: "Nh\u1EABn c\u1EE5 kh\xF4ng c\xF9ng d\xF2ng"
                    };
                    bill.tools[id] = (bill.tools[id] || 0) + 1;
                  }
                } catch (err) {
                  _iterator43.e(err);
                } finally {
                  _iterator43.f();
                }
                var paid = eco.pay(p, bill);
                if (paid.error) return paid;
                _callSpread(pushes.push, pushes, _toConsumableArray(paid.pushes).concat([game.attrPush(p)]));
              }
              (p.ninjaTools = p.ninjaTools || {})[t.target_item] = ((p.ninjaTools || {})[t.target_item] || 0) + 1;
              store.save();
              return {
                data: {
                  items: [{
                    type: 12,
                    item_id: t.target_item,
                    amount: 1
                  }]
                },
                pushes: [].concat(_toConsumableArray(pushes), [eco.toolPush(p, t.target_item)])
              };
            };
            var SOUL_CAP = 5e3;
            var SOUL_GOLD = 5e5;
            var SOUL_PCT = 2e-4;
            function soulBonus(b) {
              var row = (BEAST[b.beast_id] || {})[TAIL_MAX_LV];
              var n = b.soul_absorbed || 0;
              var out = {};
              if (row && n > 0) {
                for (var _i1 = 0, _arr3 = ["hp", "atk", "def", "mp", "mp_def"]; _i1 < _arr3.length; _i1++) {
                  var k = _arr3[_i1];
                  if (row[k]) out[k] = Math.round(row[k] * SOUL_PCT * n * 100) / 100;
                }
              }
              return out;
            }
            var beastOut = function beastOut2(b) {
              return {
                beast_id: b.beast_id,
                lv: b.lv,
                exp: b.exp,
                soul_absorbed: b.soul_absorbed || 0,
                soul_bonus: soulBonus(b)
              };
            };
            function soulFeedable(h, b) {
              if (b.beast_id !== 30009 || b.lv < TAIL_MAX_LV) return false;
              var _loop5 = function _loop52(id2) {
                var x = (h.beasts || []).find(function(y) {
                  return y.beast_id === id2;
                });
                if (!x || x.lv < TAIL_MAX_LV) return {
                  v: false
                };
              }, _ret;
              for (var id = 30001; id <= 30009; id++) {
                _ret = _loop5(id);
                if (_ret) return _ret.v;
              }
              return true;
            }
            function beastList(h) {
              return (h.beasts || []).map(beastOut);
            }
            function beastsInfo(p) {
              var Beasts = {};
              for (var id in p.heroes) if (p.heroes[id].beasts && p.heroes[id].beasts.length) Beasts[id] = beastList(p.heroes[id]);
              return {
                Beasts: Beasts
              };
            }
            H.BeastInfo = function(s) {
              return beastsInfo(s.player);
            };
            H.UnlockBreast = function(s, _ref32) {
              var _ref33 = _slicedToArray(_ref32, 1), heroId = _ref33[0];
              var h = hero(s.player, heroId);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              var p = s.player;
              h.beasts = h.beasts || [];
              if (h.beasts.length >= 9) return {
                error: "\u0110\xE3 \u0111\u1EE7 9 v\u0129 th\xFA"
              };
              var need = String(Config.globalVar.BEAST_UNLOCK_NEED_SOUL || "").split(",").map(Number)[h.beasts.length] || 0;
              var paid = eco.pay(p, {
                souls: _defineProperty({}, h.hero_id, need)
              });
              if (paid.error) return paid;
              if (p.god) game.maxBeasts(h);
              else h.beasts.push({
                beast_id: TAIL_FIRST + h.beasts.length,
                lv: 1,
                exp: 0
              });
              eco.bump(p, "daily_10");
              store.save();
              return {
                data: {
                  Beasts: _defineProperty({}, h.hero_id, beastList(h))
                },
                pushes: [].concat(_toConsumableArray(paid.pushes), [heroPush(h)])
              };
            };
            function beastAddExp(b, exp) {
              b.exp += exp;
              for (; ; ) {
                var row = (BEAST[b.beast_id] || {})[b.lv];
                if (b.lv >= TAIL_MAX_LV || !row || b.exp < row.upg_exp) break;
                b.exp -= row.upg_exp;
                b.lv += 1;
              }
              if (b.lv >= TAIL_MAX_LV) b.exp = 0;
            }
            function beastDone(s, h, b, pushes) {
              eco.bump(s.player, "daily_10");
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(pushes), [["Beast", {
                  beast: Object.assign({
                    hero_id: h.hero_id
                  }, beastOut(b))
                }], game.attrPush(s.player)])
              };
            }
            function findBeast(s, heroId, beastId) {
              var h = hero(s.player, heroId);
              var b = h && (h.beasts || []).find(function(x) {
                return x.beast_id === Number(beastId);
              });
              return [h, b];
            }
            H.UpgradeBeastByEquip = function(s, _ref34) {
              var _ref35 = _slicedToArray(_ref34, 4), heroId = _ref35[0], beastId = _ref35[1], useEquips = _ref35[2], useItems = _ref35[3];
              var p = s.player;
              var _findBeast = findBeast(s, heroId, beastId), _findBeast2 = _slicedToArray(_findBeast, 2), h = _findBeast2[0], b = _findBeast2[1];
              if (!b) return {
                error: "Ch\u01B0a c\xF3 v\u0129 th\xFA"
              };
              if (soulFeedable(h, b)) {
                var sid = eco.soulItem(h.hero_id);
                var n = Math.floor(Number((useItems || {})[sid]) || 0);
                if (n <= 0) return {
                  error: "Ch\u1ECDn h\u1ED3n c\u1EE7a t\u01B0\u1EDBng n\xE0y \u0111\u1EC3 nu\u1ED1t"
                };
                if ((b.soul_absorbed || 0) + n > SOUL_CAP) return {
                  error: "T\u1ED1i \u0111a " + SOUL_CAP + " h\u1ED3n"
                };
                var pushes = [];
                if (!p.god) {
                  var paid2 = eco.pay(p, {
                    gold: n * SOUL_GOLD,
                    items: _defineProperty({}, sid, n)
                  });
                  if (paid2.error) return paid2;
                  pushes = paid2.pushes;
                }
                b.soul_absorbed = (b.soul_absorbed || 0) + n;
                return beastDone(s, h, b, pushes);
              }
              if (b.lv >= TAIL_MAX_LV) return {
                error: "\u0110\xE3 t\u1ED1i \u0111a"
              };
              if (p.god) {
                b.lv = TAIL_MAX_LV;
                b.exp = 0;
                return beastDone(s, h, b, []);
              }
              var exp = 0;
              var bill = {
                equips: {},
                items: {}
              };
              for (var id in useEquips || {}) {
                var _n = Number(useEquips[id]) || 0;
                var eq = Config.equip[id];
                if (eq && _n > 0) {
                  exp += (eq.forge_coin || 0) * _n;
                  bill.equips[id] = _n;
                }
              }
              for (var _id0 in useItems || {}) {
                var _n2 = Number(useItems[_id0]) || 0;
                var it = Config.item[_id0];
                if (it && _n2 > 0) {
                  exp += (it.add_weishou_exp || 0) * _n2;
                  bill.items[_id0] = _n2;
                }
              }
              if (exp <= 0) return {
                error: "Ch\u01B0a ch\u1ECDn nguy\xEAn li\u1EC7u"
              };
              bill.gold = exp * eco.gv("BEAST_EQUIP_PER_GOLD", 100);
              var paid = eco.pay(p, bill);
              if (paid.error) return paid;
              beastAddExp(b, exp);
              return beastDone(s, h, b, paid.pushes);
            };
            H.UpgradeBeastByStone = function(s, _ref36) {
              var _ref37 = _slicedToArray(_ref36, 2), heroId = _ref37[0], beastId = _ref37[1];
              var p = s.player;
              var _findBeast3 = findBeast(s, heroId, beastId), _findBeast4 = _slicedToArray(_findBeast3, 2), h = _findBeast4[0], b = _findBeast4[1];
              if (!b) return {
                error: "Ch\u01B0a c\xF3 v\u0129 th\xFA"
              };
              if (b.lv >= TAIL_MAX_LV) return {
                error: "\u0110\xE3 t\u1ED1i \u0111a"
              };
              if (p.god) {
                b.lv = TAIL_MAX_LV;
                b.exp = 0;
                return beastDone(s, h, b, []);
              }
              var paid = eco.pay(p, {
                stone: eco.gv("BEAST_PER_STONE", 500)
              });
              if (paid.error) return paid;
              beastAddExp(b, eco.gv("BEAST_PER_STONE_EXP", 5e3));
              return beastDone(s, h, b, paid.pushes);
            };
            H.ChangeIcon = function(s, _ref38) {
              var _ref39 = _slicedToArray(_ref38, 1), icon = _ref39[0];
              var a = s.player.attr;
              a.icon = Math.floor((a.icon || 0) / 1e5) * 1e5 + Number(icon) % 1e5;
              store.save();
              return {
                data: {},
                pushes: [["PlayerAttr", {
                  icon: a.icon
                }]]
              };
            };
            H.ChangeFrame = function(s, _ref40) {
              var _ref41 = _slicedToArray(_ref40, 1), frame = _ref41[0];
              var a = s.player.attr;
              a.icon = Number(frame) * 1e5 + (a.icon || 10020) % 1e5;
              store.save();
              return {
                data: {},
                pushes: [["PlayerAttr", {
                  icon: a.icon
                }]]
              };
            };
            module22.exports = H;
            module22.exports.fillBag = fillBag;
          }
        });
        var require_botscale = __commonJS2({
          "server/botscale.js": function server_botscaleJs(exports3, module22) {
            init_define_process_env();
            var store = require_store();
            var game = require_game();
            var Config = require_config();
            var TZ_OFFSET = 25200;
            var YEAR_DAYS = 365;
            var START = 0.2;
            function day() {
              return Math.floor((game.now() + TZ_OFFSET) / 86400);
            }
            function epoch() {
              if (!store.db.botEpoch) {
                store.db.botEpoch = day();
                store.save();
              }
              return store.db.botEpoch;
            }
            var REF_ACCOUNT = define_process_env_default.NR_BOT_REF || "caychay";
            var FULL = !!define_process_env_default.NR_BOT_FULL;
            function ref() {
              if (FULL) return null;
              var acc = store.findAccount(REF_ACCOUNT);
              var p = acc && store.playerOfUser(acc.userId);
              var hs = p && Object.values(p.heroes || {});
              if (!hs || !hs.length) return null;
              return {
                lv: _callSpread(Math.max, Math, _toConsumableArray(hs.map(function(h) {
                  return h.lv || 1;
                }))),
                quality: _callSpread(Math.max, Math, _toConsumableArray(hs.map(function(h) {
                  return h.quality || 1;
                })))
              };
            }
            function teamLv(dflt) {
              if (FULL) return dflt;
              var acc = store.findAccount(REF_ACCOUNT);
              var p = acc && store.playerOfUser(acc.userId);
              return p ? p.attr.team_lv : dflt;
            }
            function version() {
              var r = ref();
              return day() + (r ? ":" + r.lv + ":" + r.quality : "");
            }
            function factor() {
              if (FULL) return 1;
              var r = ref();
              if (r) return Math.min(1, r.lv / Config.maxHeroLevel);
              var days = Math.max(0, day() - epoch());
              return Math.min(1, START + (1 - START) * days / YEAR_DAYS);
            }
            function strength(t) {
              if (ref()) return factor();
              var f = factor();
              return f * (1 - 0.35 * (t || 0) * (1 - f) / (1 - START));
            }
            function scaleBot(h, t) {
              require_gear().maxBot(h);
              game.maxSkills(h);
              var s = strength(t);
              var r = ref();
              if (r) h.quality = Math.max(1, Math.min(h.quality, r.quality));
              if (s >= 0.999) return h;
              h.lv = Math.max(1, r ? r.lv : Math.round(Config.maxHeroLevel * s));
              if (!r) h.quality = Math.max(1, Math.min(h.quality, Math.round(17 * s)));
              var cfg = Config.hero[h.hero_id];
              h.has_awake = cfg && cfg.can_awake && h.quality >= 9 ? 1 : 0;
              h.skills = (h.skills || []).map(function(v) {
                return Math.max(1, Math.round(v * s));
              });
              h.bagate = Math.round((h.bagate || 0) * s);
              if (s < 0.35) {
                h.tools = {};
                h.secrets = {};
                h.gems = [];
              } else {
                if (s < 0.6) h.gems = [];
                for (var pos in h.secrets || {}) h.secrets[pos].lv = Math.max(1, Math.round(h.secrets[pos].lv * s));
              }
              return h;
            }
            module22.exports = {
              teamLv: teamLv,
              version: version,
              ref: ref,
              day: day,
              epoch: epoch,
              factor: factor,
              strength: strength,
              scaleBot: scaleBot
            };
          }
        });
        var require_arena = __commonJS2({
          "server/features/arena.js": function server_features_arenaJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var BOT_COUNT = 200;
            var DAILY_FIGHTS = 5;
            var TIME_COLD = 600;
            var HISTORY_MAX = 30;
            var MAIL_KEEP_DAYS = 10;
            var TEAM_ATK = 1;
            var TEAM_DEF = 2;
            var MAIL_TYPE_PK = 2;
            var BOT_ID_BASE = 9e5;
            function dayOf(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            }
            function mulberry32(seed) {
              return function() {
                seed |= 0;
                seed = seed + 1831565813 | 0;
                var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
                t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
                return ((t ^ t >>> 14) >>> 0) / 4294967296;
              };
            }
            var NAME_A = ["Shadow", "Kage", "H\u1EAFc", "B\u1EA1ch", "Phong", "H\u1ECFa", "L\xF4i", "B\u0103ng", "D\u1EA1", "Huy\u1EBFt", "Thi\xEAn", "Long", "T\u1EED", "\u1EA2nh", "S\xE1t", "V\xF4", "Akatsuki", "Uchiha", "Senju", "Hyuga", "Uzumaki", "Hatake", "Nara", "Sarutobi", "Yamanaka", "Inuzuka"];
            var NAME_B = ["Ninja", "Ki\u1EBFm", "Lang", "H\u1ED5", "\u01AFng", "X\xE0", "Qu\u1EF7", "Th\u1EA7n", "Ma", "H\u1ED3n", "V\u0169", "Tinh", "V\xE2n", "Nguy\u1EC7t", "Ryu", "Kenji", "Hayate", "Shinobu", "Kaito", "Takeshi", "Sora", "Rin", "Yuki", "Hana", "Akira", "Raiden"];
            var NAME_C = ["", "", "", " Jr", " X", " 99", " VN", " Pro", " Sama", " Kun", " San"];
            function fullQualityHeroes() {
              var out = [];
              for (var id in Config.hero) {
                var ok = Config.headOk.has(Number(id));
                for (var q = 1; q <= 17 && ok; q++) if (!(Config.heroQuality[q] || {})[id]) ok = false;
                if (ok) out.push(Number(id));
              }
              if (out.length) return out.sort(function(a, b) {
                return a - b;
              });
              return Object.keys(Config.hero).map(Number).filter(function(id2) {
                return Config.heroQuality[1] && Config.heroQuality[1][id2];
              }).sort(function(a, b) {
                return a - b;
              });
            }
            function heroPower(h) {
              var s = game.heroStats(h.hero_id, h.quality, h.lv);
              return Math.round(s.hp * 0.1 + s.atk * 0.6 + s.def * 0.3 + s.mp * 0.6 + s.mp_def * 0.3 + (s.cri + s.mp_cri) * 25);
            }
            function botHeroRecord(h) {
              var r = game.heroRecord(h);
              if (h.statMul) for (var _i10 = 0, _arr4 = ["atk", "def", "hp", "mp", "mp_def"]; _i10 < _arr4.length; _i10++) {
                var k = _arr4[_i10];
                r[k] = Math.max(1, Math.round((r[k] || 0) * h.statMul));
              }
              return r;
            }
            function recPower(list) {
              var s = 0;
              var _iterator44 = _createForOfIteratorHelper(list), _step44;
              try {
                for (_iterator44.s(); !(_step44 = _iterator44.n()).done; ) {
                  var h = _step44.value;
                  var r = botHeroRecord(h);
                  s += (r.hp || 0) * 0.1 + (r.atk || 0) * 0.6 + (r.def || 0) * 0.3 + (r.mp || 0) * 0.6 + (r.mp_def || 0) * 0.3 + ((r.cri || 0) + (r.mp_cri || 0)) * 25;
                }
              } catch (err) {
                _iterator44.e(err);
              } finally {
                _iterator44.f();
              }
              return Math.round(s);
            }
            var BOTS = null;
            var BOTS_DAY = 0;
            var RANKING = null;
            function buildBots() {
              if (BOTS && BOTS_DAY === require_botscale().version()) return;
              BOTS_DAY = require_botscale().version();
              var rnd = mulberry32(20240707);
              var pool = fullQualityHeroes();
              BOTS = {};
              RANKING = [];
              for (var rank = 1; rank <= BOT_COUNT; rank++) {
                var t = (rank - 1) / (BOT_COUNT - 1);
                var lv = Math.max(8, Math.round(Config.maxHeroLevel * (1 - t) + 8 * t + (rnd() - 0.5) * 6));
                var quality = Math.max(1, Math.min(17, Math.round(17 * (1 - t) + 1 * t + (rnd() - 0.5) * 2)));
                var heroes = [];
                var used = /* @__PURE__ */ new Set();
                while (heroes.length < 5) {
                  var hid = pool[Math.floor(rnd() * pool.length)];
                  if (used.has(hid)) continue;
                  used.add(hid);
                  var hl = Math.max(1, Math.min(Config.maxHeroLevel, lv + Math.round((rnd() - 0.5) * 4)));
                  var sk = Math.max(1, Math.min(hl, 100));
                  var bh = {
                    hero_id: hid,
                    lv: hl,
                    exp: 0,
                    quality: quality,
                    has_awake: quality >= 9 ? 1 : 0,
                    skills: [sk, sk, sk, sk, sk]
                  };
                  require_botscale().scaleBot(bh, t);
                  heroes.push(bh);
                }
                var name = NAME_A[Math.floor(rnd() * NAME_A.length)] + " " + NAME_B[Math.floor(rnd() * NAME_B.length)] + NAME_C[Math.floor(rnd() * NAME_C.length)];
                var fighterId = BOT_ID_BASE + rank;
                var bot = {
                  fighter_id: fighterId,
                  player_id: fighterId,
                  player_name: name,
                  icon: heroes[0].hero_id,
                  player_lv: require_botscale().teamLv(Math.max(10, Math.min(Config.maxTeamLevel, Math.round(lv * 0.9 + 10)))),
                  win_count: Math.round((BOT_COUNT - rank) * (2 + rnd() * 3)),
                  server_id: 1,
                  heroes: heroes
                };
                bot.fight_value = heroes.reduce(function(s, h) {
                  return s + heroPower(h);
                }, 0);
                BOTS[fighterId] = bot;
                RANKING.push(fighterId);
              }
              var saved = store.db.ranking.arena;
              if (Array.isArray(saved)) {
                var seen = /* @__PURE__ */ new Set();
                var valid = saved.filter(function(k) {
                  var ok = !seen.has(k) && (typeof k === "number" && BOTS[k] || typeof k === "string" && /^p:\d+$/.test(k) && store.db.players[k.slice(2)]);
                  if (ok) seen.add(k);
                  return ok;
                });
                RANKING = valid.concat(RANKING.filter(function(k) {
                  return !seen.has(k);
                }));
              }
              store.db.ranking.arena = RANKING;
            }
            function foeOf(fighterId) {
              buildBots();
              var id = Number(fighterId);
              if (BOTS[id]) return Object.assign(BOTS[id], {
                key: id
              });
              var other = store.db.players[id];
              if (!other) return null;
              var heroes = lineupHeroes(other, TEAM_DEF);
              return {
                key: "p:" + id,
                human: other,
                fighter_id: id,
                player_id: id,
                player_name: other.attr.team_name,
                icon: other.attr.icon,
                player_lv: other.attr.team_lv,
                win_count: arenaOf(other).winCount,
                server_id: 1,
                heroes: heroes,
                fight_value: heroes.reduce(function(s, h) {
                  return s + heroPower(h);
                }, 0)
              };
            }
            var DYN_SPREAD = 0.2;
            function questOpen(q) {
              var r = (Config.raw.hero_quality_up || []).find(function(x) {
                return x.quality === q;
              });
              return !r || r.is_open === 1;
            }
            function maxQualityAt(hid, L) {
              var q = 1;
              while (q < 17) {
                var row = (Config.heroQuality[q] || {})[hid];
                if (!row || !(Config.heroQuality[q + 1] || {})[hid] || !questOpen(q)) break;
                var ok = true;
                for (var i = 1; i <= 6; i++) {
                  var e = Config.equip[row["equip_" + i]];
                  if (e && (e.level || 0) > L) ok = false;
                }
                if (!ok) break;
                q++;
              }
              return q;
            }
            var clone = function clone2(o) {
              return JSON.parse(JSON.stringify(o));
            };
            var DYN_POOL = null;
            function dynPool() {
              if (DYN_POOL) return DYN_POOL;
              DYN_POOL = Object.keys(Config.hero).map(Number).filter(function(hid) {
                for (var q = 1; q <= 12; q++) {
                  var row = (Config.heroQuality[q] || {})[hid];
                  if (!row) return false;
                  if (q <= 6) {
                    for (var i = 1; i <= 6; i++) if (!Config.equip[row["equip_" + i]]) return false;
                  }
                }
                return true;
              }).sort(function(a, b) {
                return a - b;
              });
              return DYN_POOL;
            }
            var TOP_TEAMS = [
              [11060, 10830, 11e3, 10850, 10960],
              // Baryon Naruto, Rinnegan Sasuke, Boruto, Shukaku Gaara, Hokage Naruto (10/10)
              [11060, 10830, 11e3, 11040, 10960],
              // ... Isshiki thay Shukaku Gaara (8/10)
              [11060, 10830, 11e3, 10910, 10960],
              // ... Adult Konohamaru (vòng 1: 18/18, vòng 2: 5/10)
              [11060, 10830, 10810, 10910, 10960],
              // Baryon Naruto, Rinnegan Sasuke, 6P Naruto, Adult Konohamaru, Hokage Naruto (5/10)
              [10960, 10810, 10830, 10860, 11040]
              // Hokage Naruto, 6P Naruto, Rinnegan Sasuke, Indra, Isshiki (vòng 1: 16/18)
            ];
            function dynHeroIds(bot, n) {
              var r = rankOf(bot.fighter_id);
              var top = r >= 1 && r <= TOP_TEAMS.length ? TOP_TEAMS[r - 1].filter(function(hid2) {
                return Config.hero[hid2] && (Config.heroQuality[1] || {})[hid2];
              }) : null;
              if (top && top.length >= n) return top.slice(0, n);
              var pool = dynPool(), out = [];
              for (var i = 0; out.length < n && i < 50; i++) {
                var hid = bot.heroes[i % bot.heroes.length].hero_id;
                if (pool.indexOf(hid) < 0 || out.indexOf(hid) >= 0) hid = pool[(bot.fighter_id * 31 + i * 17) % pool.length];
                if (out.indexOf(hid) < 0) out.push(hid);
              }
              return out;
            }
            function dynFoe(bot, p) {
              if (!bot || !p || bot.human) return bot;
              var mine = lineupHeroes(p, TEAM_DEF);
              if (!mine.length) return bot;
              var L = Math.max(1, Math.min(p.attr.team_lv || 1, Config.maxHeroLevel));
              var myRank = p.arena && p.arena.rank || RANKING.length + 1;
              var botRank = rankOf(bot.fighter_id);
              var rnd = mulberry32(bot.fighter_id * 7919 + dayOf(game.now()));
              var f = botRank && botRank < myRank ? 1 + DYN_SPREAD * rnd() : 1 - DYN_SPREAD * rnd();
              var heroes = [];
              var ids = dynHeroIds(bot, Math.min(5, mine.length));
              for (var i = 0; i < ids.length; i++) {
                var src = mine[i];
                var hid = ids[i];
                var q = maxQualityAt(hid, L);
                var row = (Config.heroQuality[q] || {})[hid] || {};
                var equips = {};
                for (var k = 1; k <= 6; k++) {
                  var e = Config.equip[row["equip_" + k]];
                  if (e && (e.level || 0) <= L) equips[k] = 1;
                }
                var sk = [];
                for (var _k2 = 0; _k2 < 5; _k2++) sk.push(Math.max(1, Math.min(L, (src.skills || [])[_k2] || 1)));
                heroes.push({
                  hero_id: hid,
                  lv: L,
                  exp: 0,
                  quality: q,
                  has_awake: 0,
                  equips: equips,
                  skills: sk,
                  bagate: src.bagate || 0,
                  tools: clone(src.tools || {}),
                  secrets: clone(src.secrets || {}),
                  gems: (src.gems || []).slice(),
                  beasts: clone(src.beasts || [])
                });
              }
              var target = Math.max(1, Math.round(recPower(mine) * f));
              var m = target / Math.max(1, recPower(heroes));
              for (var _i11 = 0, _heroes = heroes; _i11 < _heroes.length; _i11++) {
                var h = _heroes[_i11];
                h.statMul = m;
              }
              var o = Object.create(bot);
              o.heroes = heroes;
              o.player_lv = p.attr.team_lv;
              o.fight_value = recPower(heroes);
              o.icon = heroes[0].hero_id;
              return o;
            }
            var RAID_EVERY = 2 * 3600;
            var RAID_DAY_MAX = 8;
            var RAID_CATCHUP = 4;
            var RAID_CHANCE = 0.6;
            function botRaids(p) {
              var a = arenaOf(p);
              var now = game.now();
              if (!a.raidAt) {
                a.raidAt = now;
                return;
              }
              var slots = Math.min(RAID_CATCHUP, Math.floor((now - a.raidAt) / RAID_EVERY));
              if (slots <= 0) return;
              a.raidAt = now;
              var today = dayOf(now);
              if (a.raidDay !== today) {
                a.raidDay = today;
                a.raidCount = 0;
              }
              var myKey = "p:" + p.player.id;
              for (; slots > 0 && a.raidCount < RAID_DAY_MAX; slots--) {
                if (Math.random() >= RAID_CHANCE) continue;
                var my = rankOf(myKey);
                var cand = [];
                for (var r2 = my + 1; r2 <= Math.min(RANKING.length, my + 10); r2++) if (typeof RANKING[r2 - 1] === "number") cand.push(r2);
                if (!cand.length) break;
                a.raidCount += 1;
                var r = cand[Math.floor(Math.random() * cand.length)];
                var bot = dynFoe(BOTS[RANKING[r - 1]], p);
                var botWin = rollWin(bot.fight_value, recPower(lineupHeroes(p, TEAM_DEF)));
                if (botWin) {
                  RANKING[my - 1] = bot.fighter_id;
                  RANKING[r - 1] = myKey;
                  a.rank = r;
                  BOTS[bot.fighter_id].win_count += 1;
                } else a.winCount += 1;
                addDefHistory(p, bot, botWin, botWin ? r - my : 0);
              }
              store.save();
            }
            function arenaOf(p) {
              buildBots();
              if (!p.arena) {
                p.arena = {
                  fightCount: 0,
                  fightDay: dayOf(game.now()),
                  lastFightTime: 0,
                  lineup: {},
                  history: [],
                  nextHistoryId: 1,
                  lastRewardDay: 0,
                  winCount: 0
                };
              }
              var key = "p:" + p.player.id;
              if (!RANKING.includes(key)) {
                var r = p.arena.rank && p.arena.rank >= 1 && p.arena.rank <= RANKING.length + 1 ? p.arena.rank : RANKING.length + 1;
                RANKING.splice(r - 1, 0, key);
              }
              p.arena.rank = RANKING.indexOf(key) + 1;
              var today = dayOf(game.now());
              if (p.arena.fightDay !== today) {
                p.arena.fightDay = today;
                p.arena.fightCount = 0;
              }
              return p.arena;
            }
            function rankOf(fighterKey) {
              return RANKING.indexOf(fighterKey) + 1;
            }
            function dynByKey(p, key) {
              return typeof key === "number" && BOTS[key] ? dynFoe(Object.assign(BOTS[key], {
                key: key
              }), p) : null;
            }
            function keyOfFoe(foe) {
              return foe.key !== void 0 ? foe.key : foe.fighter_id;
            }
            function lineupHeroes(p, type) {
              var a = arenaOf(p);
              var ids = (a.lineup[type] || a.lineup[TEAM_DEF] || a.lineup[TEAM_ATK] || []).filter(function(id) {
                return p.heroes[id];
              });
              if (!ids.length) ids = Object.keys(p.heroes).map(Number).slice(0, 5);
              return ids.map(function(id) {
                return p.heroes[id];
              });
            }
            function playerFightValue(p, type) {
              return lineupHeroes(p, type).reduce(function(s, h) {
                return s + heroPower(h);
              }, 0);
            }
            function heroesJson(list) {
              return JSON.stringify(list.map(botHeroRecord));
            }
            function myRecord(p) {
              var a = arenaOf(p);
              return {
                rank: a.rank,
                icon: p.attr.icon,
                win_count: a.winCount,
                player_lv: p.attr.team_lv,
                player_name: p.attr.team_name,
                player_id: p.player.id,
                fighter_id: p.player.id,
                fight_value: playerFightValue(p, TEAM_DEF),
                server_id: 1,
                atk_heros: heroesJson(lineupHeroes(p, TEAM_ATK)),
                def_heros: heroesJson(lineupHeroes(p, TEAM_DEF))
              };
            }
            function botRecord(bot) {
              return {
                rank: rankOf(keyOfFoe(bot)),
                icon: bot.icon,
                win_count: bot.win_count,
                player_lv: bot.player_lv,
                player_name: bot.player_name,
                player_id: bot.player_id,
                fighter_id: bot.fighter_id,
                fight_value: bot.fight_value,
                server_id: 1,
                atk_heros: heroesJson(bot.heroes),
                def_heros: heroesJson(bot.heroes)
              };
            }
            function recordOfKey(p, key) {
              if (key === "p:" + p.player.id) return myRecord(p);
              if (typeof key === "number" && BOTS[key]) return botRecord(dynByKey(p, key));
              if (typeof key === "string" && key.startsWith("p:")) {
                var f = foeOf(key.slice(2));
                return f ? botRecord(f) : null;
              }
              return null;
            }
            function mailsOf(p) {
              if (!p.mails) p.mails = [];
              if (!p.nextMailId) p.nextMailId = 1;
              var cutoff = game.now() - MAIL_KEEP_DAYS * 86400;
              p.mails = p.mails.filter(function(m) {
                return m.create_time >= cutoff;
              });
              return p.mails;
            }
            function addMail(p, _ref42) {
              var message_type = _ref42.message_type, _ref42$box_id = _ref42.box_id, box_id = _ref42$box_id === void 0 ? 0 : _ref42$box_id, _ref42$params = _ref42.params, params = _ref42$params === void 0 ? {} : _ref42$params;
              var mails = mailsOf(p);
              var m = {
                id: p.nextMailId++,
                box_id: box_id,
                has_read: 0,
                message_type: message_type,
                params: JSON.stringify(params),
                send_name: "-1",
                create_time: game.now()
              };
              mails.push(m);
              return m;
            }
            function boxDropToRewards(boxId) {
              var out = [];
              var _iterator45 = _createForOfIteratorHelper(Config.boxDrop[boxId] || []), _step45;
              try {
                for (_iterator45.s(); !(_step45 = _iterator45.n()).done; ) {
                  var r = _step45.value;
                  switch (r.type) {
                    case 1:
                    case 6:
                    case 7:
                      out.push({
                        type: 1,
                        item_id: r.item_id,
                        amount: r.amount
                      });
                      break;
                    // vật phẩm / hồn / mảnh
                    case 2:
                      out.push({
                        type: 2,
                        item_id: r.item_id,
                        amount: r.amount
                      });
                      break;
                    // nhẫn thuật (equip)
                    case 4:
                      out.push({
                        type: 3,
                        item_id: 0,
                        amount: r.amount
                      });
                      break;
                    // vàng
                    case 5:
                      out.push({
                        type: 4,
                        item_id: 0,
                        amount: r.amount
                      });
                      break;
                    // kim cương
                    case 9:
                      out.push({
                        type: 6,
                        item_id: 0,
                        amount: r.amount
                      });
                      break;
                    // điểm đấu trường
                    case 10:
                      out.push({
                        type: 5,
                        item_id: 0,
                        amount: r.amount
                      });
                      break;
                    // thể lực
                    default:
                      break;
                  }
                }
              } catch (err) {
                _iterator45.e(err);
              } finally {
                _iterator45.f();
              }
              return out;
            }
            function rankBoxFor(rank) {
              var row = (Config.raw.arena_rank_box || []).find(function(r) {
                return rank >= r.rank_start && rank <= r.rank_end;
              });
              return row ? row.box_id : 0;
            }
            function settleDailyReward(p) {
              var a = arenaOf(p);
              var today = dayOf(game.now());
              if (!a.lastRewardDay) {
                a.lastRewardDay = today;
                store.save();
                return null;
              }
              if (a.lastRewardDay === today) return null;
              a.lastRewardDay = today;
              var boxId = rankBoxFor(a.rank);
              var mail = null;
              if (boxId) mail = addMail(p, {
                message_type: MAIL_TYPE_PK,
                box_id: boxId,
                params: {
                  rank: a.rank
                }
              });
              store.save();
              return mail;
            }
            function addHistory(p, foe, isWin, rankChange, atkHeroes) {
              var a = arenaOf(p);
              var h = {
                id: a.nextHistoryId++,
                fight_data: "",
                is_atk_win: isWin ? 1 : 0,
                rank_change: Math.abs(rankChange),
                create_time: game.now(),
                atk_icon: p.attr.icon,
                atk_id: p.player.id,
                atk_lv: p.attr.team_lv,
                atk_name: p.attr.team_name,
                atk_win_count: a.winCount,
                atk_server_id: 1,
                def_icon: foe.icon,
                def_id: foe.fighter_id,
                def_lv: foe.player_lv,
                def_name: foe.player_name,
                def_win_count: foe.win_count,
                atk_heros: heroesJson(atkHeroes),
                def_heros: heroesJson(foe.heroes),
                viewer_is_attacker: true,
                viewer_is_win: isWin ? 1 : 0,
                viewer_rank_change: Math.abs(rankChange)
              };
              a.history.unshift(h);
              if (a.history.length > HISTORY_MAX) a.history.length = HISTORY_MAX;
              return h;
            }
            function addDefHistory(p, bot, botWin, rankChange) {
              var a = arenaOf(p);
              var h = {
                id: a.nextHistoryId++,
                fight_data: "",
                is_atk_win: botWin ? 1 : 0,
                rank_change: Math.abs(rankChange),
                create_time: game.now(),
                atk_icon: bot.icon,
                atk_id: bot.fighter_id,
                atk_lv: bot.player_lv,
                atk_name: bot.player_name,
                atk_win_count: bot.win_count,
                atk_server_id: 1,
                def_icon: p.attr.icon,
                def_id: p.player.id,
                def_lv: p.attr.team_lv,
                def_name: p.attr.team_name,
                def_win_count: a.winCount,
                atk_heros: heroesJson(bot.heroes),
                def_heros: heroesJson(lineupHeroes(p, TEAM_DEF)),
                viewer_is_attacker: false,
                viewer_is_win: botWin ? 0 : 1,
                viewer_rank_change: Math.abs(rankChange)
              };
              a.history.unshift(h);
              if (a.history.length > HISTORY_MAX) a.history.length = HISTORY_MAX;
              return h;
            }
            var H = {};
            H.ArenaInfo = function(s) {
              var p = s.player;
              var a = arenaOf(p);
              settleDailyReward(p);
              botRaids(p);
              store.save();
              return {
                rank: myRecord(p),
                fightCount: a.fightCount,
                lastFightTime: a.lastFightTime
              };
            };
            H.MatchFighters = function(s) {
              var p = s.player;
              var a = arenaOf(p);
              var my = a.rank;
              var n = RANKING.length;
              var pool = [];
              for (var r = 1; r <= Math.min(10, n); r++) if (r !== my) pool.push(r);
              for (var i = pool.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var _ref43 = [pool[j], pool[i]];
                pool[i] = _ref43[0];
                pool[j] = _ref43[1];
              }
              var ranks = new Set(pool.slice(0, 6));
              var out = {};
              var _iterator46 = _createForOfIteratorHelper(_toConsumableArray(ranks).sort(function(x, y) {
                return x - y;
              })), _step46;
              try {
                for (_iterator46.s(); !(_step46 = _iterator46.n()).done; ) {
                  var _r10 = _step46.value;
                  var rec = recordOfKey(p, RANKING[_r10 - 1]);
                  if (rec) out[_r10] = rec;
                }
              } catch (err) {
                _iterator46.e(err);
              } finally {
                _iterator46.f();
              }
              return out;
            };
            H.PlayerArenaInfo = function(s, _ref44) {
              var _ref45 = _slicedToArray(_ref44, 1), fighterId = _ref45[0];
              var p = s.player;
              var id = Number(fighterId);
              var foe = id === p.player.id ? null : foeOf(id);
              var rec = id === p.player.id ? myRecord(p) : foe ? botRecord(dynFoe(foe, p)) : null;
              if (!rec) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7 " + fighterId
              };
              return {
                def_heros: rec.def_heros,
                fight_value: rec.fight_value,
                win_count: rec.win_count
              };
            };
            H.SetArenaLineup = function(s, _ref46) {
              var _ref47 = _slicedToArray(_ref46, 2), type = _ref47[0], idsStr = _ref47[1];
              var p = s.player;
              var a = arenaOf(p);
              var t = Number(type) === TEAM_ATK ? TEAM_ATK : TEAM_DEF;
              var ids = String(idsStr || "").split(",").map(Number).filter(function(id) {
                return id > 0 && p.heroes[id];
              });
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              if (ids.length > 5) return {
                error: "T\u1ED1i \u0111a 5 t\u01B0\u1EDBng"
              };
              a.lineup[t] = ids;
              store.save();
              return {};
            };
            function rollWin(myFv, foeFv) {
              var ratio = myFv / Math.max(1, foeFv);
              var prob = Math.max(0.05, Math.min(0.95, 1 / (1 + Math.exp(-(ratio - 1) * 6))));
              return Math.random() < prob;
            }
            function settle(p, foe, isWin) {
              var a = arenaOf(p);
              var atkHeroes = lineupHeroes(p, TEAM_ATK);
              var myKey = "p:" + p.player.id;
              var oldRank = a.rank;
              var newRank = oldRank;
              var foeKey = keyOfFoe(foe);
              if (isWin) {
                var foeRank = rankOf(foeKey);
                if (foeRank >= 1 && foeRank < oldRank) {
                  RANKING[foeRank - 1] = myKey;
                  RANKING[oldRank - 1] = foeKey;
                  newRank = foeRank;
                }
                a.winCount += 1;
              } else if (foe.human) {
                arenaOf(foe.human).winCount += 1;
              } else {
                (BOTS[foe.fighter_id] || foe).win_count += 1;
              }
              a.rank = newRank;
              if (!p.god) {
                a.fightCount += 1;
                a.lastFightTime = game.now();
              }
              var climb = oldRank - newRank;
              var gold = isWin ? 2e3 + climb * 100 : 500;
              var point = isWin ? 20 + Math.min(30, climb) : 5;
              var pushes = game.grantAll(p, [{
                type: 3,
                item_id: 0,
                amount: gold
              }, {
                type: 6,
                item_id: 0,
                amount: point
              }]);
              addHistory(p, foe, isWin, climb, atkHeroes);
              store.save();
              return {
                gold: gold,
                point: point,
                pushes: pushes
              };
            }
            H.ArenaFight = function(s, _ref48) {
              var _ref49 = _slicedToArray(_ref48, 6), foeId = _ref49[0], lineupStr = _ref49[2], requestId = _ref49[4], marker = _ref49[5];
              var p = s.player;
              var a = arenaOf(p);
              var foe = Number(foeId) === p.player.id ? null : dynFoe(foeOf(foeId), p);
              if (!foe) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7"
              };
              if (!p.god && a.fightCount >= DAILY_FIGHTS) return {
                error: "H\xF4m nay h\u1EBFt l\u01B0\u1EE3t khi\xEAu chi\u1EBFn"
              };
              if (!p.god && a.lastFightTime && game.now() - a.lastFightTime < TIME_COLD) return {
                error: "\u0110ang h\u1ED3i, ch\u01B0a th\u1EC3 khi\xEAu chi\u1EBFn"
              };
              if (lineupStr) {
                var ids = String(lineupStr).split(",").map(Number).filter(function(id) {
                  return id > 0 && p.heroes[id];
                });
                if (ids.length && ids.length <= 5) a.lineup[TEAM_ATK] = ids;
              }
              var atkHeroes = lineupHeroes(p, TEAM_ATK);
              if (marker !== "NRLOCAL") {
                var isWin = rollWin(recPower(atkHeroes), foe.fight_value);
                var r = settle(p, foe, isWin);
                return {
                  data: {
                    arena_request_id: requestId,
                    skipReply: true,
                    isWin: isWin ? 1 : 0,
                    settled: true,
                    reward: {
                      gold: r.gold,
                      arena_point: r.point,
                      items: []
                    }
                  },
                  pushes: r.pushes
                };
              }
              var seed = Math.floor(Math.random() * 2e9);
              p.arena.pending = {
                foeId: foe.fighter_id,
                seed: seed,
                at: game.now()
              };
              store.save();
              return {
                arena_request_id: requestId,
                local: 1,
                seed: seed,
                foe_id: foe.fighter_id,
                atk_heros: heroesJson(atkHeroes),
                def_heros: heroesJson(foe.heroes),
                atk_name: p.attr.team_name,
                atk_lv: p.attr.team_lv,
                def_name: foe.player_name,
                def_lv: foe.player_lv
              };
            };
            H.ArenaFightReport = function(s, _ref50) {
              var _ref51 = _slicedToArray(_ref50, 2), foeId = _ref51[0], isWinRaw = _ref51[1];
              var p = s.player;
              var a = arenaOf(p);
              var pend = a.pending;
              if (!pend || pend.foeId !== Number(foeId)) return {};
              a.pending = null;
              var foe = dynFoe(foeOf(pend.foeId), p);
              if (!foe) return {};
              var isWin = Number(isWinRaw) === 1;
              var r = settle(p, foe, isWin);
              return {
                data: {
                  isWin: isWin ? 1 : 0,
                  reward: {
                    gold: r.gold,
                    arena_point: r.point,
                    items: []
                  }
                },
                pushes: r.pushes
              };
            };
            H.ArenaRank = function(s) {
              var p = s.player;
              arenaOf(p);
              var ranks = {};
              for (var r = 1; r <= Math.min(50, RANKING.length); r++) {
                var rec = recordOfKey(p, RANKING[r - 1]);
                if (rec) ranks[r] = rec;
              }
              if (p.arena.rank > 50) ranks[p.arena.rank] = myRecord(p);
              return {
                ranks: ranks
              };
            };
            function leaderboardRepresentative(p) {
              var chosen = Number(p.leaderboardRepresentative);
              var h = p.heroes[chosen] || p.heroes[Object.keys(p.heroes)[0]];
              if (!h) return null;
              return {
                hero_id: h.hero_id,
                icon: Number((Config.hero[h.hero_id] || {}).icon || h.hero_id),
                name: String((Config.hero[h.hero_id] || {}).name || h.hero_id).trim(),
                lv: h.lv,
                quality: h.quality,
                skin: h.skin || "default"
              };
            }
            H.GlobalLeaderboard = function(s, _ref52) {
              var _ref53 = _slicedToArray(_ref52, 1), kind = _ref53[0];
              var p = s.player, rows = [];
              for (var _i12 = 0, _Object$keys3 = Object.keys(store.db.players); _i12 < _Object$keys3.length; _i12++) {
                var id = _Object$keys3[_i12];
                var q = store.db.players[id], heroes = Object.values(q.heroes || {});
                var value = String(kind) === "power" ? heroes.reduce(function(sum, h) {
                  return sum + heroPower(h);
                }, 0) : Number(q.rechargeTotal || q.attr.recharge_total || q.attr.vip_exp || 0);
                if (value <= 0) continue;
                rows.push({
                  player_id: q.player.id,
                  player_name: q.attr.team_name,
                  player_lv: q.attr.team_lv,
                  icon: q.attr.icon,
                  value: value
                });
              }
              rows.sort(function(a, b) {
                return b.value - a.value || a.player_id - b.player_id;
              });
              var entries = rows.slice(0, 50).map(function(row, i) {
                return Object.assign({
                  rank: i + 1
                }, row);
              });
              var self2 = entries.find(function(row) {
                return row.player_id === p.player.id;
              });
              return {
                kind: String(kind) === "power" ? "power" : "recharge",
                server_id: 1,
                entries: entries,
                self: self2 || null
              };
            };
            H.LeaderboardRepresentative = function(s, _ref54) {
              var _ref55 = _slicedToArray(_ref54, 1), playerId = _ref55[0];
              var p = store.db.players[Number(playerId)];
              if (!p) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i"
              };
              return {
                player_id: p.player.id,
                representative: leaderboardRepresentative(p)
              };
            };
            H.LeaderboardRepresentativeOptions = function(s) {
              return {
                heroes: Object.values(s.player.heroes || {}).map(function(h) {
                  return {
                    hero_id: h.hero_id,
                    icon: Number((Config.hero[h.hero_id] || {}).icon || h.hero_id),
                    name: String((Config.hero[h.hero_id] || {}).name || h.hero_id).trim(),
                    lv: h.lv,
                    quality: h.quality,
                    skin: h.skin || "default"
                  };
                }),
                representative: leaderboardRepresentative(s.player)
              };
            };
            H.SetLeaderboardRepresentative = function(s, _ref56) {
              var _ref57 = _slicedToArray(_ref56, 1), heroId = _ref57[0];
              if (!s.player.heroes[Number(heroId)]) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng n\xE0y"
              };
              s.player.leaderboardRepresentative = Number(heroId);
              store.save();
              return {
                representative: leaderboardRepresentative(s.player)
              };
            };
            H.ArenaFightHistory = function(s) {
              botRaids(s.player);
              return {
                history: arenaOf(s.player).history
              };
            };
            H.GetChatFightData = function() {
              return {
                error: "Tr\u1EADn n\xE0y kh\xF4ng c\xF3 video (b\u1EA3n local ch\u1EC9 t\xEDnh k\u1EBFt qu\u1EA3)"
              };
            };
            H.ClearArenaFightCD = function(s) {
              var p = s.player;
              var a = arenaOf(p);
              var cost = Number(Config.globalVar.ARENA_CD_COST_STONE || 50);
              if (p.attr.stone < cost) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.stone -= cost;
              a.lastFightTime = 0;
              store.save();
              return {
                data: {},
                pushes: [game.attrPush(p)]
              };
            };
            H.MessageInfo = function(s) {
              var p = s.player;
              if (p.arena) settleDailyReward(p);
              return {
                messages: mailsOf(p)
              };
            };
            H.ReadMessage = function(s, _ref58) {
              var _ref59 = _slicedToArray(_ref58, 1), mailId = _ref59[0];
              var p = s.player;
              var m = mailsOf(p).find(function(x) {
                return x.id === Number(mailId);
              });
              if (!m) return {
                error: "Kh\xF4ng c\xF3 th\u01B0 " + mailId
              };
              if (m.has_read) return {};
              var params = {};
              try {
                params = m.params ? JSON.parse(m.params) : {};
              } catch (e) {
                params = {};
              }
              var rewards = [];
              var boxId = m.box_id || params.boxId || params.box_id || 0;
              if (boxId) _callSpread(rewards.push, rewards, _toConsumableArray(boxDropToRewards(boxId)));
              if (Array.isArray(params.items)) {
                var _iterator47 = _createForOfIteratorHelper(params.items), _step47;
                try {
                  for (_iterator47.s(); !(_step47 = _iterator47.n()).done; ) {
                    var it = _step47.value;
                    rewards.push({
                      type: it.type,
                      item_id: it.item_id,
                      amount: it.amount
                    });
                  }
                } catch (err) {
                  _iterator47.e(err);
                } finally {
                  _iterator47.f();
                }
              }
              m.has_read = 1;
              var pushes = rewards.length ? game.grantAll(p, rewards) : [];
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            Object.defineProperty(H, "_gmSetRank", {
              enumerable: false,
              value: function value(p, rank) {
                var a = arenaOf(p);
                var key = "p:" + p.player.id;
                RANKING.splice(RANKING.indexOf(key), 1);
                RANKING.splice(Math.max(0, Math.min(RANKING.length, rank - 1)), 0, key);
                a.rank = RANKING.indexOf(key) + 1;
                store.save();
                return a.rank;
              }
            });
            module22.exports = H;
          }
        });
        var require_battlepass = __commonJS2({
          "server/features/battlepass.js": function server_features_battlepassJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var XP_PER_LEVEL = 290;
            var MAX_LEVEL = 30;
            var MAX_XP = XP_PER_LEVEL * MAX_LEVEL;
            var SEASON_DAYS = 30;
            var REDEEM_XP = 500;
            var SEASON = {
              id: 1,
              name: "M\xD9A 01: DI S\u1EA2N H\u1ECEA CH\xCD"
            };
            var ICON_GOLD_ITEM = 10090;
            var ICON_STONE_ITEM = 10250;
            function heroName(heroId) {
              var h = Config.hero[heroId];
              return h ? String(h.name).trim() : String(heroId);
            }
            function gold(amount) {
              return {
                kind: "gold",
                itemId: ICON_GOLD_ITEM,
                amount: amount,
                name: "V\xE0ng",
                grant: {
                  type: 3,
                  item_id: 0,
                  amount: amount
                }
              };
            }
            function stone(amount) {
              return {
                kind: "stone",
                itemId: ICON_STONE_ITEM,
                amount: amount,
                name: "Kim c\u01B0\u01A1ng",
                grant: {
                  type: 4,
                  item_id: 0,
                  amount: amount
                }
              };
            }
            function sp(amount) {
              return {
                kind: "sp",
                itemId: 0,
                amount: amount,
                name: "Th\u1EC3 l\u1EF1c",
                grant: {
                  type: 5,
                  item_id: 0,
                  amount: amount
                }
              };
            }
            function item(id, amount, name) {
              var cfg = Config.item[id];
              if (!cfg) throw new Error("Battle Pass: kh\xF4ng c\xF3 item " + id);
              if (Config.equip[id]) throw new Error("Battle Pass: item " + id + " tr\xF9ng id equip, game.addItem s\u1EBD trao nh\u1EA7m");
              return {
                kind: "item",
                itemId: id,
                amount: amount,
                name: name || cfg.name,
                grant: {
                  type: 1,
                  item_id: id,
                  amount: amount
                }
              };
            }
            function soul(heroId, amount) {
              var id = Config.soulItemOfHero[heroId];
              if (!id) throw new Error("Battle Pass: t\u01B0\u1EDBng " + heroId + " kh\xF4ng c\xF3 h\u1ED3n");
              return item(id, amount, "H\u1ED3n " + heroName(heroId));
            }
            function equip(id, amount) {
              var cfg = Config.equip[id];
              if (!cfg) throw new Error("Battle Pass: kh\xF4ng c\xF3 equip " + id);
              return {
                kind: "equip",
                itemId: id,
                amount: amount,
                name: cfg.name,
                grant: {
                  type: 2,
                  item_id: id,
                  amount: amount
                }
              };
            }
            var TIERS = [
              /* 1 */
              [gold(2e4), stone(200)],
              /* 2 */
              [item(10010, 5), soul(10100, 10)],
              // Jiraiya
              /* 3 */
              [sp(30), gold(5e4)],
              /* 4 */
              [item(40010, 3), item(10020, 10)],
              /* 5 */
              [soul(10090, 5), soul(10130, 10)],
              // Gaara / Tsunade
              /* 6 */
              [gold(3e4), stone(300)],
              /* 7 */
              [item(10020, 5), soul(10010, 10)],
              // Yondaime
              /* 8 */
              [sp(30), item(40010, 10)],
              /* 9 */
              [soul(10120, 5), gold(8e4)],
              // Itachi
              /* 10 */
              [stone(100), equip(20701, 1)],
              // Taijutsu - Gate of View (q4)
              /* 11 */
              [gold(4e4), soul(10120, 10)],
              // Itachi
              /* 12 */
              [item(10010, 10), stone(400)],
              /* 13 */
              [sp(40), soul(10160, 10)],
              // Tobi
              /* 14 */
              [item(10030, 3), item(10030, 10)],
              /* 15 */
              [soul(10380, 5), soul(10380, 10)],
              // Pain
              /* 16 */
              [gold(5e4), stone(500)],
              /* 17 */
              [item(40010, 5), soul(10460, 10)],
              // Senju Tobirama
              /* 18 */
              [sp(40), gold(12e4)],
              /* 19 */
              [soul(10370, 5), soul(10370, 10)],
              // Madara
              /* 20 */
              [stone(150), equip(20807, 1)],
              // Mangekyō Sharingan (q4)
              /* 21 */
              [gold(6e4), stone(600)],
              /* 22 */
              [item(10020, 10), soul(10540, 10)],
              // Senju Hashirama
              /* 23 */
              [sp(50), item(10030, 15)],
              /* 24 */
              [soul(10610, 5), soul(10610, 10)],
              // Shisui
              /* 25 */
              [stone(200), soul(10570, 10)],
              // 6P-Obito
              /* 26 */
              [gold(8e4), stone(800)],
              /* 27 */
              [item(40010, 10), soul(10780, 10)],
              // Susanoo Itachi
              /* 28 */
              [sp(60), gold(2e5)],
              /* 29 */
              [soul(10820, 5), soul(10820, 10)],
              // Sage Minato
              /* 30 */
              [stone(300), equip(21002, 1)]
              // Fūton - Rasenshuriken (q4)
            ];
            if (TIERS.length !== MAX_LEVEL) throw new Error("Battle Pass: b\u1EA3ng ph\u1EA7n th\u01B0\u1EDFng ph\u1EA3i c\xF3 " + MAX_LEVEL + " c\u1EA5p");
            function clientReward(r) {
              return {
                kind: r.kind,
                itemId: r.itemId,
                amount: r.amount,
                name: r.name
              };
            }
            var CLIENT_TIERS = TIERS.map(function(_ref60) {
              var _ref61 = _slicedToArray(_ref60, 2), free = _ref61[0], premium = _ref61[1];
              return {
                free: clientReward(free),
                premium: clientReward(premium)
              };
            });
            function snapshot(p) {
              var threeStar = 0;
              for (var d in p.chapters) for (var cid in p.chapters[d]) if (p.chapters[d][cid] >= 3) threeStar++;
              var heroLv = 0;
              for (var id in p.heroes) heroLv += p.heroes[id].lv;
              var buys = 0;
              for (var k in p.daily) if (k.indexOf("PLAYER_GOODS2_COUNT_ID_") === 0) buys += p.daily[k] || 0;
              return {
                threeStar: threeStar,
                heroLv: heroLv,
                buys: buys
              };
            }
            var MISSIONS = [{
              key: "login",
              name: "\u0110i\u1EC3m danh",
              description: "\u0110\u0103ng nh\u1EADp tr\xF2 ch\u01A1i h\xF4m nay",
              xp: 50,
              target: 1,
              value: function value() {
                return 1;
              }
            }, {
              key: "fight",
              name: "Chi\u1EBFn \u0111\u1EA5u",
              description: "Th\u1EAFng 3 tr\u1EADn \u0111\xE1nh \u1EA3i",
              xp: 150,
              target: 3,
              value: function value(p, bp) {
                return bp.day.fights;
              }
            }, {
              key: "star",
              name: "Chinh ph\u1EE5c",
              description: "\u0110\u1EA1t 3 sao \u1EDF 1 \u1EA3i m\u1EDBi",
              xp: 100,
              target: 1,
              value: function value(p, bp, cur) {
                return cur.threeStar - bp.day.snapshot.threeStar;
              }
            }, {
              key: "train",
              name: "R\xE8n luy\u1EC7n",
              description: "T\u01B0\u1EDBng l\xEAn t\u1ED5ng c\u1ED9ng 5 c\u1EA5p",
              xp: 130,
              target: 5,
              value: function value(p, bp, cur) {
                return cur.heroLv - bp.day.snapshot.heroLv;
              }
            }, {
              key: "shop",
              name: "Mua s\u1EAFm",
              description: "Mua h\xE0ng nhanh 1 l\u1EA7n (th\u1EC3 l\u1EF1c, v\xE0ng)",
              xp: 150,
              target: 1,
              value: function value(p, bp, cur) {
                return cur.buys - bp.day.snapshot.buys;
              }
            }];
            function dayKey(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            }
            function state(p) {
              if (!p.battlepass) {
                var t = game.now();
                p.battlepass = {
                  season: SEASON.id,
                  start: t,
                  end: t + SEASON_DAYS * 86400,
                  xp: 0,
                  premium: true,
                  // người chơi local: mở sẵn gói cao cấp
                  claims: [],
                  // [{tier, track}]
                  entitlements: {
                    xp_uses: 20,
                    premium_uses: 1
                  },
                  // lượt dùng "+500 EXP" / "Mở Gói Cao Cấp"
                  day: null
                };
              }
              var bp = p.battlepass;
              var today = dayKey(game.now());
              if (!bp.day || bp.day.key !== today) bp.day = {
                key: today,
                snapshot: snapshot(p),
                fights: 0,
                awarded: []
              };
              return bp;
            }
            function addXp(bp, xp) {
              bp.xp = Math.min(MAX_XP, bp.xp + xp);
            }
            function levelOf(bp) {
              return Math.min(MAX_LEVEL, Math.floor(bp.xp / XP_PER_LEVEL));
            }
            function missions(p, bp) {
              var cur = snapshot(p);
              var out = [];
              for (var _i13 = 0, _MISSIONS = MISSIONS; _i13 < _MISSIONS.length; _i13++) {
                var m = _MISSIONS[_i13];
                var progress = Math.max(0, Math.min(m.target, Number(m.value(p, bp, cur)) || 0));
                var completed = progress >= m.target;
                if (completed && bp.day.awarded.indexOf(m.key) < 0) {
                  bp.day.awarded.push(m.key);
                  addXp(bp, m.xp);
                }
                out.push({
                  name: m.name,
                  description: m.description,
                  xp: m.xp,
                  target: m.target,
                  progress: progress,
                  completed: completed
                });
              }
              return out;
            }
            function info(p) {
              var bp = state(p);
              var list = missions(p, bp);
              store.save();
              return {
                season: {
                  id: SEASON.id,
                  name: SEASON.name,
                  xpPerLevel: XP_PER_LEVEL,
                  end: bp.end * 1e3
                },
                now: game.now() * 1e3,
                level: levelOf(bp),
                xp: bp.xp,
                premium: !!bp.premium,
                tiers: CLIENT_TIERS,
                claims: bp.claims,
                missions: list,
                entitlements: bp.entitlements
              };
            }
            function isClaimed(bp, tier, track) {
              return bp.claims.some(function(c) {
                return c.tier === tier && c.track === track;
              });
            }
            var H = {};
            H.BattlePassInfo = function(s) {
              return info(s.player);
            };
            H.BattlePassClaim = function(s, _ref62) {
              var _ref63 = _slicedToArray(_ref62, 2), tier = _ref63[0], track = _ref63[1];
              var p = s.player;
              var bp = state(p);
              missions(p, bp);
              var level = levelOf(bp);
              var todo = [];
              if (track === "all") {
                for (var t = 1; t <= level; t++) {
                  for (var _i14 = 0, _arr5 = ["free", "premium"]; _i14 < _arr5.length; _i14++) {
                    var tr = _arr5[_i14];
                    if (tr === "premium" && !bp.premium) continue;
                    if (!isClaimed(bp, t, tr)) todo.push([t, tr]);
                  }
                }
                if (!todo.length) return {
                  error: "Kh\xF4ng c\xF3 ph\u1EA7n th\u01B0\u1EDFng n\xE0o \u0111\u1EC3 nh\u1EADn"
                };
              } else {
                tier = Number(tier);
                if (!(tier >= 1 && tier <= MAX_LEVEL)) return {
                  error: "C\u1EA5p kh\xF4ng h\u1EE3p l\u1EC7"
                };
                if (track !== "free" && track !== "premium") return {
                  error: "Nh\xE1nh kh\xF4ng h\u1EE3p l\u1EC7"
                };
                if (tier > level) return {
                  error: "Ch\u01B0a \u0111\u1EA1t c\u1EA5p " + tier
                };
                if (track === "premium" && !bp.premium) return {
                  error: "Ch\u01B0a m\u1EDF g\xF3i cao c\u1EA5p"
                };
                if (isClaimed(bp, tier, track)) return {
                  error: "\u0110\xE3 nh\u1EADn ph\u1EA7n th\u01B0\u1EDFng n\xE0y"
                };
                todo.push([tier, track]);
              }
              var rewards = [];
              for (var _i15 = 0, _todo = todo; _i15 < _todo.length; _i15++) {
                var _todo$_i = _slicedToArray(_todo[_i15], 2), _t = _todo$_i[0], _tr = _todo$_i[1];
                rewards.push(TIERS[_t - 1][_tr === "free" ? 0 : 1].grant);
                bp.claims.push({
                  tier: _t,
                  track: _tr
                });
              }
              var pushes = game.grantAll(p, rewards);
              return {
                data: info(p),
                pushes: pushes
              };
            };
            H.BattlePassRedeem = function(s, _ref64) {
              var _ref65 = _slicedToArray(_ref64, 1), kind = _ref65[0];
              var p = s.player;
              var bp = state(p);
              if (kind === "xp") {
                if (!(bp.entitlements.xp_uses > 0)) return {
                  error: "H\u1EBFt l\u01B0\u1EE3t +500 EXP"
                };
                if (bp.xp >= MAX_XP) return {
                  error: "\u0110\xE3 \u0111\u1EA1t c\u1EA5p t\u1ED1i \u0111a"
                };
                bp.entitlements.xp_uses -= 1;
                addXp(bp, REDEEM_XP);
              } else if (kind === "premium") {
                if (bp.premium) return {
                  error: "\u0110\xE3 m\u1EDF g\xF3i cao c\u1EA5p"
                };
                if (!(bp.entitlements.premium_uses > 0)) return {
                  error: "H\u1EBFt l\u01B0\u1EE3t m\u1EDF g\xF3i cao c\u1EA5p"
                };
                bp.entitlements.premium_uses -= 1;
                bp.premium = true;
              } else return {
                error: "Lo\u1EA1i kh\xF4ng h\u1EE3p l\u1EC7"
              };
              return info(p);
            };
            H.AfterFight = function(s, _ref66) {
              var _ref67 = _slicedToArray(_ref66, 3), sign = _ref67[0], isWin = _ref67[1], star = _ref67[2];
              var r = game.afterFight(s.player, s, sign, !!isWin, Number(star) || 0);
              if (!r.error && isWin) {
                state(s.player).day.fights += 1;
                store.save();
              }
              return r;
            };
            Object.defineProperty(H, "_gmMax", {
              enumerable: false,
              value: function value(p) {
                var bp = state(p);
                bp.xp = MAX_XP;
                bp.premium = true;
                bp.entitlements.xp_uses = Math.max(bp.entitlements.xp_uses, 20);
                store.save();
                return {
                  level: levelOf(bp),
                  xp: bp.xp,
                  premium: bp.premium
                };
              }
            });
            module22.exports = H;
          }
        });
        var require_chapter = __commonJS2({
          "server/features/chapter.js": function server_features_chapterJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var eco = require_economy();
            var H = {};
            var SWEEP_TICKET = 40010;
            H.SpInfo = function(s) {
              var p = s.player;
              eco.tickSp(p);
              return {
                sp: p.attr.sp,
                spTime: eco.spCountdown(p)
              };
            };
            H.GetChapterPerDayCountMulti = function() {
              return {
                multi: game.chapterDayMulti() - 1
              };
            };
            H.ChapterCountInfo = function(s, _ref68) {
              var _ref69 = _slicedToArray(_ref68, 2), chapterId = _ref69[0], difficult = _ref69[1];
              var p = s.player;
              if (!Number(chapterId)) {
                var all = {}, c = eco.dayCounters(p);
                if (!p.god) for (var k in c) {
                  var m = /^ch_(\d+)_(\d+)$/.exec(k);
                  if (m) all[m[1] + "_" + m[2]] = c[k];
                }
                return {
                  resetCount: 0,
                  todayCount: 0,
                  all: all
                };
              }
              if (p.god) return {
                resetCount: 0,
                todayCount: 0
              };
              return {
                resetCount: game.chapterResetCount(p, chapterId, difficult),
                todayCount: game.chapterTodayCount(p, chapterId, difficult)
              };
            };
            H.ResetChapter = function(s, _ref70) {
              var _ref71 = _slicedToArray(_ref70, 2), chapterId = _ref71[0], difficult = _ref71[1];
              var p = s.player;
              var key = "chreset_" + chapterId + "_" + difficult;
              var n = eco.count(p, key);
              var tiers = Config.goods2[9201] || [];
              var tier = tiers.find(function(t) {
                return t.buy_count === n + 1;
              });
              if (!tier) return {
                error: "H\u1EBFt l\u01B0\u1EE3t l\xE0m m\u1EDBi h\xF4m nay"
              };
              if (!p.god && p.attr.vip_lv < (tier.need_vip_lv || 0)) return {
                error: "C\u1EA7n VIP " + tier.need_vip_lv
              };
              var paid = eco.pay(p, {
                stone: tier.price
              });
              if (paid.error) return paid;
              eco.bump(p, key);
              eco.dayCounters(p)["ch_" + chapterId + "_" + difficult] = 0;
              if (game.isSpecial(Number(chapterId))) eco.dayCounters(p)[game.groupKey(Number(chapterId))] = 0;
              store.save();
              return {
                data: {},
                pushes: [].concat(_toConsumableArray(paid.pushes), [game.attrPush(p)])
              };
            };
            function sweep(s, chapterId, difficult, count, special) {
              var p = s.player;
              chapterId = Number(chapterId);
              difficult = Number(difficult);
              count = Math.max(1, Math.min(Number(count) || 1, 99));
              var ch = Config.chapter[chapterId];
              if (!ch) return {
                error: "Kh\xF4ng c\xF3 \u1EA3i " + chapterId
              };
              if (!p.god) {
                if (((p.chapters[difficult] || {})[chapterId] || 0) < 3) return {
                  error: "Ph\u1EA3i qua \u1EA3i 3 sao m\u1EDBi c\xE0n qu\xE9t \u0111\u01B0\u1EE3c"
                };
                var left = ch.per_day_count > 0 ? game.chapterLimit(p, chapterId) - game.chapterTodayCount(p, chapterId, difficult) : count;
                if (left <= 0) return {
                  error: "H\u1EBFt l\u01B0\u1EE3t \u0111\xE1nh \u1EA3i h\xF4m nay"
                };
                count = Math.min(count, left);
              }
              var allItems = [];
              var pushes = [];
              var team = (p.lastTeam || []).filter(function(hid2) {
                return p.heroes[hid2];
              });
              var gm = game.goldenMul();
              for (var i = 0; i < count; i++) {
                var bill = special ? {
                  sp: ch.cost_sp,
                  items: _defineProperty({}, SWEEP_TICKET, eco.gv("SWEEP_SPECIAL_COST_ITEM_NUM", 10))
                } : {
                  sp: ch.cost_sp,
                  items: _defineProperty({}, SWEEP_TICKET, 1)
                };
                var paid = eco.pay(p, bill);
                if (paid.error) {
                  if (!allItems.length) return paid;
                  break;
                }
                _callSpread(pushes.push, pushes, _toConsumableArray(paid.pushes));
                var items = game.rollChapterDrops(chapterId, p);
                _callSpread(pushes.push, pushes, _toConsumableArray(game.grantChapter(p, ch, [], items)));
                game.bumpChapter(p, chapterId, difficult);
                game.countChapterDaily(p, difficult);
                var _iterator48 = _createForOfIteratorHelper(team), _step48;
                try {
                  for (_iterator48.s(); !(_step48 = _iterator48.n()).done; ) {
                    var hid = _step48.value;
                    game.addHeroExp(p.heroes[hid], (ch.hero_exp || 0) * gm);
                  }
                } catch (err) {
                  _iterator48.e(err);
                } finally {
                  _iterator48.f();
                }
                allItems.push({
                  items: items,
                  exp: ch.team_exp,
                  gold: ch.coin
                });
              }
              var _iterator49 = _createForOfIteratorHelper(team), _step49;
              try {
                for (_iterator49.s(); !(_step49 = _iterator49.n()).done; ) {
                  var _hid2 = _step49.value;
                  pushes.push(["Hero", {
                    hero: game.heroRecord(p.heroes[_hid2])
                  }]);
                }
              } catch (err) {
                _iterator49.e(err);
              } finally {
                _iterator49.f();
              }
              store.save();
              pushes.push(game.attrPush(p));
              return {
                data: {
                  allItems: allItems
                },
                pushes: pushes
              };
            }
            H.Sweep = function(s, _ref72) {
              var _ref73 = _slicedToArray(_ref72, 3), chapterId = _ref73[0], difficult = _ref73[1], count = _ref73[2];
              return sweep(s, chapterId, difficult, count, false);
            };
            H.SweepSpecial = function(s, _ref74) {
              var _ref75 = _slicedToArray(_ref74, 3), chapterId = _ref75[0], difficult = _ref75[1], count = _ref75[2];
              return sweep(s, chapterId, difficult, count, true);
            };
            module22.exports = H;
          }
        });
        var require_chat = __commonJS2({
          "server/features/chat.js": function server_features_chatJs(exports3, module22) {
            init_define_process_env();
            var store = require_store();
            var game = require_game();
            var TYPE_WORLD = 0;
            var TYPE_PRIVATE = -2;
            var WORLD_KEEP = 100;
            var DM_KEEP = 500;
            var MAX_LEN = 200;
            var live = /* @__PURE__ */ new Set();
            function register(s) {
              live.add(s);
            }
            function alive(s) {
              return s.ws && s.ws.readyState === 1;
            }
            function dbOf() {
              if (!store.db.chat) store.db.chat = {
                nextId: 1,
                world: [],
                dm: []
              };
              return store.db.chat;
            }
            function findPlayerByName(name) {
              var key = String(name || "").trim().toLowerCase();
              if (!key) return null;
              for (var id in store.db.players) {
                var p = store.db.players[id];
                if (String(p.attr.team_name || "").toLowerCase() === key) return p;
              }
              for (var a in store.db.accounts) {
                if (a.toLowerCase() === key) {
                  var _p = store.playerOfUser(store.db.accounts[a].userId);
                  if (_p) return _p;
                }
              }
              return null;
            }
            function recordOf(p, sendTo, content, toName) {
              var d = dbOf();
              return {
                id: d.nextId++,
                fight_record_id: 0,
                msg: content,
                player_id: p.player.id,
                player_name: p.attr.team_name || "?",
                player_icon: p.attr.icon,
                player_lv: p.attr.team_lv,
                player_vip: p.attr.vip_lv || 0,
                send_to: sendTo,
                send_to_name: toName || "",
                create_time: game.now()
              };
            }
            function deliver(playerId, chat, exceptSession) {
              var n = 0;
              var _iterator50 = _createForOfIteratorHelper(live), _step50;
              try {
                for (_iterator50.s(); !(_step50 = _iterator50.n()).done; ) {
                  var s = _step50.value;
                  if (!alive(s)) {
                    live.delete(s);
                    continue;
                  }
                  if (s === exceptSession || !s.player || s.player.player.id !== playerId) continue;
                  s.push("Chat", {
                    chat: chat
                  });
                  n++;
                }
              } catch (err) {
                _iterator50.e(err);
              } finally {
                _iterator50.f();
              }
              return n;
            }
            var H = {};
            H.ChatMessage = function(s, _ref76) {
              var _ref77 = _slicedToArray(_ref76, 1), type = _ref77[0];
              register(s);
              var d = dbOf(), me = s.player.player.id;
              var t = Number(type);
              if (t === TYPE_WORLD) return {
                chats: d.world.slice(0, 30)
              };
              if (t === TYPE_PRIVATE) return {
                chats: d.dm.filter(function(c) {
                  return c.send_to === me || c.player_id === me;
                }).slice(0, 30)
              };
              return {
                chats: []
              };
            };
            H.Chat = function(s, _ref78) {
              var _ref79 = _slicedToArray(_ref78, 4), type = _ref79[0], toName = _ref79[1], toId = _ref79[2], content = _ref79[3];
              register(s);
              var p = s.player, d = dbOf();
              var text = String(content === void 0 || content === null ? "" : content).trim().slice(0, MAX_LEN);
              if (!text) return {
                error: "N\u1ED9i dung tr\u1ED1ng"
              };
              var t = Number(type);
              if (t === TYPE_WORLD) {
                var chat = recordOf(p, 0, text);
                d.world.unshift(chat);
                d.world.length = Math.min(d.world.length, WORLD_KEEP);
                var _iterator51 = _createForOfIteratorHelper(live), _step51;
                try {
                  for (_iterator51.s(); !(_step51 = _iterator51.n()).done; ) {
                    var o = _step51.value;
                    if (!alive(o)) {
                      live.delete(o);
                      continue;
                    }
                    if (o !== s && o.player) o.push("Chat", {
                      chat: chat
                    });
                  }
                } catch (err) {
                  _iterator51.e(err);
                } finally {
                  _iterator51.f();
                }
                store.save();
                return {
                  chat: chat
                };
              }
              if (t === TYPE_PRIVATE) {
                var target = store.db.players[Number(toId)] || findPlayerByName(toName);
                if (!target) return {
                  error: "Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i"
                };
                if (target === p) return {
                  error: "Kh\xF4ng th\u1EC3 t\u1EF1 nh\u1EAFn cho m\xECnh"
                };
                var _chat = recordOf(p, target.player.id, text, target.attr.team_name);
                d.dm.unshift(_chat);
                d.dm.length = Math.min(d.dm.length, DM_KEEP);
                deliver(target.player.id, _chat, s);
                store.save();
                return {
                  chat: _chat
                };
              }
              return {
                error: "K\xEAnh chat n\xE0y ch\u01B0a c\xF3 tr\xEAn b\u1EA3n local"
              };
            };
            H.GetPlayerId = function(s, _ref80) {
              var _ref81 = _slicedToArray(_ref80, 1), name = _ref81[0];
              register(s);
              var p = findPlayerByName(name);
              if (!p) return {
                error: 'Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i "' + name + '"'
              };
              return {
                playerId: p.player.id
              };
            };
            H.GetPlayerInfo = function(s, _ref82) {
              var _ref83 = _slicedToArray(_ref82, 1), id = _ref83[0];
              var p = store.db.players[Number(id)];
              if (!p) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i"
              };
              return {
                group_name: ""
              };
            };
            H.BuyWorldChatCount = function() {
              return {};
            };
            module22.exports = H;
          }
        });
        var require_costume = __commonJS2({
          "server/features/costume.js": function server_features_costumeJs(exports3, module22) {
            init_define_process_env();
            var game = require_game();
            var eco = require_economy();
            var store = require_store();
            var H = {};
            function listOf(heroId) {
              return game.costumesFor(heroId);
            }
            function owned(h, id) {
              return id === 1 || (h.costumes || []).includes(id);
            }
            function view(p, heroId) {
              var h = p.heroes[heroId];
              var worn = h && h.costume || 1;
              return {
                hero_id: Number(heroId),
                costumes: listOf(heroId).map(function(c) {
                  return {
                    id: c.id,
                    name: c.name,
                    desc: c.desc,
                    owned: owned(h || {}, c.id) ? 1 : 0,
                    worn: worn === c.id ? 1 : 0,
                    gold: c.cost && c.cost.gold || 0,
                    stone: c.cost && c.cost.stone || 0
                  };
                })
              };
            }
            H.CostumeInfo = function(s, _ref84) {
              var _ref85 = _slicedToArray(_ref84, 1), heroId = _ref85[0];
              var p = s.player;
              if (!p.heroes[heroId]) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng n\xE0y"
              };
              return view(p, heroId);
            };
            H.CostumeUnlock = function(s, _ref86) {
              var _ref87 = _slicedToArray(_ref86, 2), heroId = _ref87[0], id = _ref87[1];
              var p = s.player, h = p.heroes[heroId];
              var c = listOf(heroId).find(function(x) {
                return x.id === Number(id);
              });
              if (!h || !c) return {
                error: "Kh\xF4ng c\xF3 trang ph\u1EE5c n\xE0y"
              };
              if (owned(h, c.id)) return {
                error: "\u0110\xE3 s\u1EDF h\u1EEFu"
              };
              var paid = eco.pay(p, c.cost || {});
              if (paid.error) return {
                error: paid.error
              };
              h.costumes = (h.costumes || []).concat(c.id);
              store.save();
              return {
                data: view(p, heroId),
                pushes: [].concat(_toConsumableArray(paid.pushes), [game.attrPush(p)])
              };
            };
            H.CostumeWear = function(s, _ref88) {
              var _ref89 = _slicedToArray(_ref88, 2), heroId = _ref89[0], id = _ref89[1];
              var p = s.player, h = p.heroes[heroId];
              var c = listOf(heroId).find(function(x) {
                return x.id === Number(id);
              });
              if (!h || !c) return {
                error: "Kh\xF4ng c\xF3 trang ph\u1EE5c n\xE0y"
              };
              if (!owned(h, c.id)) return {
                error: "Ch\u01B0a m\u1EDF kho\xE1 trang ph\u1EE5c n\xE0y"
              };
              h.costume = c.id;
              store.save();
              return {
                data: view(p, heroId),
                pushes: [["Hero", {
                  hero: game.heroRecord(h)
                }]]
              };
            };
            function skinState(p, heroId) {
              var h = p.heroes[Number(heroId)];
              if (!h) return null;
              var icon = Number((require_config().hero[h.hero_id] || {}).icon);
              var available = ["default"];
              if ((icon === 10650 || icon === 10651) && p.xmas && p.xmas.skins && p.xmas.skins.rin_christmas) available.push("rin_christmas");
              var skin = available.includes(h.skin) ? h.skin : "default";
              return {
                hero_id: Number(heroId),
                skin: skin,
                available: available
              };
            }
            H.HeroSkinInfo = function(s, _ref90) {
              var _ref91 = _slicedToArray(_ref90, 1), heroId = _ref91[0];
              var out = skinState(s.player, heroId);
              return out || {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng n\xE0y"
              };
            };
            H.SetHeroSkin = function(s, _ref92) {
              var _ref93 = _slicedToArray(_ref92, 2), heroId = _ref93[0], skin = _ref93[1];
              var p = s.player, h = p.heroes[Number(heroId)], state = skinState(p, heroId);
              if (!h || !state) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng n\xE0y"
              };
              if (!state.available.includes(String(skin))) return {
                error: "Ch\u01B0a m\u1EDF kho\xE1 Skin"
              };
              h.skin = String(skin);
              store.save();
              return {
                data: skinState(p, heroId),
                pushes: [["Hero", {
                  hero: game.heroRecord(h)
                }]]
              };
            };
            module22.exports = H;
          }
        });
        var require_dailygift = __commonJS2({
          "server/features/dailygift.js": function server_features_dailygiftJs(exports3, module22) {
            init_define_process_env();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var GIFT = [[10230, 1e3], [10210, 1e3], [10140, 200], [10420, 100], [10430, 50]];
            var Config = require_config();
            var GOLD = null;
            function goldHeroes() {
              if (GOLD) return GOLD;
              GOLD = Config.raw.hero.filter(function(h) {
                if (!Config.soulItemOfHero[h.id]) return false;
                if (h.id === 11070 || h.id === 11030) return true;
                var s = h.strength + h.smart + h.body + h.vigour + h.speed + h.phantom + h.skill;
                return s >= 84 || h.id >= 11e3 && s >= 60 || s >= 60;
              }).map(function(h) {
                return h.id;
              });
              return GOLD;
            }
            function randomSoul() {
              var list = goldHeroes();
              var hid = list[Math.floor(Math.random() * list.length)];
              return {
                hid: hid,
                item: {
                  type: 1,
                  item_id: Config.soulItemOfHero[hid],
                  amount: 100
                }
              };
            }
            function mail(p, intro, items) {
              p.mails = p.mails || [];
              if (!p.nextMailId) p.nextMailId = 1;
              p.mails.push({
                id: p.nextMailId++,
                box_id: 0,
                has_read: 0,
                message_type: 3,
                send_name: "-1",
                create_time: game.now(),
                params: JSON.stringify({
                  intro: intro,
                  items: items
                })
              });
            }
            var H = {};
            Object.defineProperty(H, "_gold", {
              enumerable: false,
              value: function value() {
                return goldHeroes();
              }
            });
            Object.defineProperty(H, "_soulOnly", {
              enumerable: false,
              value: function value(p) {
                var r = randomSoul();
                mail(p, "Qu\xE0 t\u1EB7ng: 100 h\u1ED3n " + String((Config.hero[r.hid] || {}).name || r.hid).trim(), [r.item]);
                store.save();
                return r.hid;
              }
            });
            Object.defineProperty(H, "_tick", {
              enumerable: false,
              value: function value(p) {
                if (!p.dailyGift) return;
                var today = Math.floor((game.now() + TZ_OFFSET) / 86400);
                if (p.dailyGiftDay === today) return;
                p.dailyGiftDay = today;
                var r = randomSoul();
                var name = String((Config.hero[r.hid] || {}).name || r.hid).trim();
                mail(p, "Qu\xE0 t\u1EB7ng m\u1ED7i ng\xE0y (k\xE8m 100 h\u1ED3n " + name + ")", GIFT.map(function(_ref94) {
                  var _ref95 = _slicedToArray(_ref94, 2), item_id = _ref95[0], amount = _ref95[1];
                  return {
                    type: 1,
                    item_id: item_id,
                    amount: amount
                  };
                }).concat([r.item]));
                store.save();
              }
            });
            module22.exports = H;
          }
        });
        var require_events = __commonJS2({
          "server/features/events.js": function server_features_eventsJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var FOREVER_FROM = 1704067200;
            var FOREVER_TO = 4102444800;
            var T = {
              TOTAL_RECHARG: 1,
              DAY_RECHARG: 2,
              TIMES_RECHARG: 3,
              TOTAL_TIMES_RECHARG: 4,
              STONE_COST: 5,
              GOLD_COST: 6,
              LOGIN_DAYS: 7,
              BOX_TEN: 8,
              BOX_HUN: 9,
              ITEM_COST: 10,
              ITEM_GET: 11,
              PK_TIMES: 12,
              VIP_REWARD: 13,
              RECHARGE_N_TIMES: 14,
              ITEM_EXCHANGE: 15,
              BUY_SP: 16,
              BUY_GOLD: 17,
              DARK_ARENA_COUNT: 18,
              LUCKY_COUNT: 19,
              PLUNDER_COUNT: 20,
              SCHOOL_COUNT: 21,
              ONLY_SHOW: 100
            };
            var A = {
              ITEM: 1,
              EQUIP: 2,
              GOLD: 3,
              STONE: 4,
              SP: 5
            };
            function today() {
              var dt = new Date((game.now() + TZ_OFFSET) * 1e3);
              var y = dt.getUTCFullYear(), m = dt.getUTCMonth() + 1, d = dt.getUTCDate();
              return {
                y: y,
                m: m,
                d: d,
                key: y + "-" + m + "-" + d
              };
            }
            function ev(p) {
              if (!p.events) p.events = {
                received: {},
                exchanged: {},
                loginDays: {},
                counters: {},
                midnight: {},
                vipGift: {}
              };
              var e = p.events;
              e.received = e.received || {};
              e.exchanged = e.exchanged || {};
              e.loginDays = e.loginDays || {};
              e.counters = e.counters || {};
              e.midnight = e.midnight || {};
              e.vipGift = e.vipGift || {};
              for (var id in e.received) {
                var act = findEvent(id);
                if (act && act.types === T.ITEM_EXCHANGE && (e.exchanged[id] || 0) < parseInt(String(act.conditions).split(";")[0], 10)) delete e.received[id];
              }
              return e;
            }
            function soul(heroId) {
              return Config.soulItemOfHero[heroId] || heroId;
            }
            function rw(list) {
              return list.map(function(r) {
                return r.join(",");
              }).join("-");
            }
            var EVENTS = null;
            var EVENTS_DAY = -1;
            var dayNow = function dayNow2() {
              return Math.floor((game.now() + TZ_OFFSET) / 86400);
            };
            function buildEvents() {
              var list = [];
              var id = 1;
              var gold = require_dailygift()._gold();
              var day = dayNow();
              var gn = 0;
              var gs = function gs2() {
                return soul(gold[(day * 7919 + gn++ * 104729) % gold.length]);
              };
              var add = function add2(kind2, sort, types, title2, content, conditions, items2, isGlobal) {
                return list.push({
                  id: id++,
                  kind: kind2,
                  sort: sort,
                  types: types,
                  title: title2,
                  content: content,
                  conditions: conditions,
                  items: items2 ? rw(items2) : "",
                  from_time: FOREVER_FROM,
                  to_time: FOREVER_TO,
                  is_global: isGlobal || 0
                });
              };
              add(2060, 100, T.TOTAL_RECHARG, "First Recharge", "N\u1EA1p m\u1EC7nh gi\xE1 b\u1EA5t k\u1EF3 l\u1EA7n \u0111\u1EA7u<>Nh\u1EADn h\u1ED3n t\u01B0\u1EDBng Ch\xECa Kh\xF3a V\xE0ng (\u0111\u1ED5i m\u1ED7i ng\xE0y) v\xE0 t\xE0i nguy\xEAn", "1", [[A.ITEM, gs(), 10], [A.GOLD, 0, 1e6], [A.STONE, 0, 1e3], [A.SP, 0, 100]]);
              var _iterator52 = _createForOfIteratorHelper([1, 3, 7].entries()), _step52;
              try {
                for (_iterator52.s(); !(_step52 = _iterator52.n()).done; ) {
                  var _step52$value = _slicedToArray(_step52.value, 2), i = _step52$value[0], days = _step52$value[1];
                  add(2050, 99, T.DAY_RECHARG, "Daily Recharge", "N\u1EA1p m\u1ED7i ng\xE0y li\xEAn t\u1EE5c " + days + " ng\xE0y<>M\u1ED1c " + (i + 1), String(days), [[A.STONE, 0, 200 * (i + 1)], [A.SP, 0, 50 * (i + 1)], [A.ITEM, gs(), 5 * (i + 1)]]);
                }
              } catch (err) {
                _iterator52.e(err);
              } finally {
                _iterator52.f();
              }
              var totalTiers = [[100, 10130], [500, 10370], [1e3, 10380], [5e3, 10540]];
              var _iterator53 = _createForOfIteratorHelper(totalTiers.entries()), _step53;
              try {
                for (_iterator53.s(); !(_step53 = _iterator53.n()).done; ) {
                  var _step53$value = _slicedToArray(_step53.value, 2), _i16 = _step53$value[0], _step53$value$ = _slicedToArray(_step53$value[1], 2), amt = _step53$value$[0], hero = _step53$value$[1];
                  add(2040, 98, T.TOTAL_RECHARG, "Cumulative Recharge", "N\u1EA1p t\xEDch l\u0169y \u0111\u1EA1t " + amt + " kim c\u01B0\u01A1ng<>M\u1ED1c " + (_i16 + 1), String(amt), [[A.ITEM, gs(), 10 + 10 * _i16], [A.GOLD, 0, 2e5 * (_i16 + 1)], [A.STONE, 0, 100 * (_i16 + 1)]]);
                }
              } catch (err) {
                _iterator53.e(err);
              } finally {
                _iterator53.f();
              }
              var _iterator54 = _createForOfIteratorHelper([1, 3, 5].entries()), _step54;
              try {
                for (_iterator54.s(); !(_step54 = _iterator54.n()).done; ) {
                  var _step54$value = _slicedToArray(_step54.value, 2), _i17 = _step54$value[0], n = _step54$value[1];
                  add(2030, 97, T.RECHARGE_N_TIMES, "Recharge Rebate", "N\u1EA1p " + n + " l\u1EA7n, ho\xE0n tr\u1EA3 kim c\u01B0\u01A1ng<>M\u1ED1c " + (_i17 + 1), String(n), [[A.STONE, 0, 300 * (_i17 + 1)], [A.GOLD, 0, 1e5 * (_i17 + 1)]]);
                }
              } catch (err) {
                _iterator54.e(err);
              } finally {
                _iterator54.f();
              }
              var vipTiers = [[5, 10130], [9, 10260], [11, 10370], [13, 10450]];
              var _iterator55 = _createForOfIteratorHelper(vipTiers.entries()), _step55;
              try {
                for (_iterator55.s(); !(_step55 = _iterator55.n()).done; ) {
                  var _step55$value = _slicedToArray(_step55.value, 2), _i18 = _step55$value[0], _step55$value$ = _slicedToArray(_step55$value[1], 2), vip = _step55$value$[0], _hero = _step55$value$[1];
                  add(2020, 96, T.VIP_REWARD, "VIP Reward", "\u0110\u1EA1t VIP " + vip + " nh\u1EADn qu\xE0<>M\u1ED1c VIP " + vip, "1," + vip, [[A.ITEM, gs(), 20 + 10 * _i18], [A.STONE, 0, 500 * (_i18 + 1)], [A.SP, 0, 100]]);
                }
              } catch (err) {
                _iterator55.e(err);
              } finally {
                _iterator55.f();
              }
              var lvTiers = [[20, 10090], [40, 10100], [60, 10110], [80, 10120], [100, 10370]];
              var _iterator56 = _createForOfIteratorHelper(lvTiers.entries()), _step56;
              try {
                for (_iterator56.s(); !(_step56 = _iterator56.n()).done; ) {
                  var _step56$value = _slicedToArray(_step56.value, 2), _i19 = _step56$value[0], _step56$value$ = _slicedToArray(_step56$value[1], 2), lv = _step56$value$[0], _hero2 = _step56$value$[1];
                  add(240, 90, T.LOGIN_DAYS, "Level Up", "\u0110\u1EA1t c\u1EA5p \u0111\u1ED9 " + lv + "<>M\u1ED1c c\u1EA5p " + lv, "1," + lv, [[A.ITEM, gs(), 10 + 5 * _i19], [A.GOLD, 0, 1e5 * (_i19 + 1)], [A.SP, 0, 50 * (_i19 + 1)]]);
                }
              } catch (err) {
                _iterator56.e(err);
              } finally {
                _iterator56.f();
              }
              var _iterator57 = _createForOfIteratorHelper([5, 20, 50].entries()), _step57;
              try {
                for (_iterator57.s(); !(_step57 = _iterator57.n()).done; ) {
                  var _step57$value = _slicedToArray(_step57.value, 2), _i20 = _step57$value[0], _n3 = _step57$value[1];
                  add(230, 89, T.PK_TIMES, "Arena Ranking", "Khi\xEAu chi\u1EBFn \u0111\u1EA5u tr\u01B0\u1EDDng " + _n3 + " l\u1EA7n<>M\u1ED1c " + (_i20 + 1), String(_n3), [[A.GOLD, 0, 5e4 * (_i20 + 1)], [A.STONE, 0, 100 * (_i20 + 1)], [A.ITEM, gs(), 5 * (_i20 + 1)]]);
                }
              } catch (err) {
                _iterator57.e(err);
              } finally {
                _iterator57.f();
              }
              var _iterator58 = _createForOfIteratorHelper([3, 7, 15, 30].entries()), _step58;
              try {
                for (_iterator58.s(); !(_step58 = _iterator58.n()).done; ) {
                  var _step58$value = _slicedToArray(_step58.value, 2), _i21 = _step58$value[0], _n4 = _step58$value[1];
                  add(220, 88, T.LOGIN_DAYS, "Accumulated Sign-In", "\u0110\u0103ng nh\u1EADp t\xEDch l\u0169y " + _n4 + " ng\xE0y<>M\u1ED1c " + (_i21 + 1), _n4 + ",1", [[A.SP, 0, 100 * (_i21 + 1)], [A.GOLD, 0, 5e4 * (_i21 + 1)], [A.ITEM, gs(), 5 * (_i21 + 1)]]);
                }
              } catch (err) {
                _iterator58.e(err);
              } finally {
                _iterator58.f();
              }
              var _iterator59 = _createForOfIteratorHelper([1, 3, 5].entries()), _step59;
              try {
                for (_iterator59.s(); !(_step59 = _iterator59.n()).done; ) {
                  var _step59$value = _slicedToArray(_step59.value, 2), _i22 = _step59$value[0], _n5 = _step59$value[1];
                  add(210, 87, T.BUY_SP, "Stamina Feast", "Mua th\u1EC3 l\u1EF1c " + _n5 + " l\u1EA7n<>M\u1ED1c " + (_i22 + 1), String(_n5), [[A.SP, 0, 50 * (_i22 + 1)], [A.GOLD, 0, 2e4 * (_i22 + 1)]]);
                }
              } catch (err) {
                _iterator59.e(err);
              } finally {
                _iterator59.f();
              }
              var _iterator60 = _createForOfIteratorHelper([500, 2e3, 1e4].entries()), _step60;
              try {
                for (_iterator60.s(); !(_step60 = _iterator60.n()).done; ) {
                  var _step60$value = _slicedToArray(_step60.value, 2), _i23 = _step60$value[0], _n6 = _step60$value[1];
                  add(200, 86, T.STONE_COST, "Diamond Consumption", "Ti\xEAu " + _n6 + " kim c\u01B0\u01A1ng<>M\u1ED1c " + (_i23 + 1), String(_n6), [[A.ITEM, gs(), 10 * (_i23 + 1)], [A.STONE, 0, 100 * (_i23 + 1)]]);
                }
              } catch (err) {
                _iterator60.e(err);
              } finally {
                _iterator60.f();
              }
              var _iterator61 = _createForOfIteratorHelper([1e5, 5e5, 2e6].entries()), _step61;
              try {
                for (_iterator61.s(); !(_step61 = _iterator61.n()).done; ) {
                  var _step61$value = _slicedToArray(_step61.value, 2), _i24 = _step61$value[0], _n7 = _step61$value[1];
                  add(190, 85, T.GOLD_COST, "Gold Consumption", "Ti\xEAu " + _n7 + " v\xE0ng<>M\u1ED1c " + (_i24 + 1), String(_n7), [[A.GOLD, 0, 3e4 * (_i24 + 1)], [A.ITEM, gs(), 5 * (_i24 + 1)]]);
                }
              } catch (err) {
                _iterator61.e(err);
              } finally {
                _iterator61.f();
              }
              var _iterator62 = _createForOfIteratorHelper([1, 3, 10].entries()), _step62;
              try {
                for (_iterator62.s(); !(_step62 = _iterator62.n()).done; ) {
                  var _step62$value = _slicedToArray(_step62.value, 2), _i25 = _step62$value[0], _n8 = _step62$value[1];
                  add(180, 84, T.BOX_TEN, "Ninja Recruit", "Chi\xEAu m\u1ED9 10 l\u1EA7n x" + _n8 + "<>M\u1ED1c " + (_i25 + 1), String(_n8), [[A.ITEM, gs(), 10 * (_i25 + 1)], [A.EQUIP, [21301, 21302, 21303][_i25], 1]]);
                }
              } catch (err) {
                _iterator62.e(err);
              } finally {
                _iterator62.f();
              }
              var exch = [["\u0110\u1ED5i 10 h\u1ED3n Naruto l\u1EA5y Yang Force", "3;0;" + rw([[A.ITEM, soul(10020), 10]]), [[A.EQUIP, 21301, 1]]], ["\u0110\u1ED5i 10 h\u1ED3n Sasuke l\u1EA5y Ying Force", "3;0;" + rw([[A.ITEM, soul(10030), 10]]), [[A.EQUIP, 21302, 1]]], ["\u0110\u1ED5i 200 th\u1EC3 l\u1EF1c l\u1EA5y 100.000 v\xE0ng", "10;0;" + rw([[A.SP, 0, 200]]), [[A.GOLD, 0, 1e5]]]];
              var _iterator63 = _createForOfIteratorHelper(exch.entries()), _step63;
              try {
                for (_iterator63.s(); !(_step63 = _iterator63.n()).done; ) {
                  var _step63$value = _slicedToArray(_step63.value, 2), _i26 = _step63$value[0], _step63$value$ = _slicedToArray(_step63$value[1], 3), intro = _step63$value$[0], cond = _step63$value$[1], items = _step63$value$[2];
                  add(170, 80, T.ITEM_EXCHANGE, "Item Exchange", intro + "<>\u0110\u1ED5i " + (_i26 + 1), cond, items);
                }
              } catch (err) {
                _iterator63.e(err);
              } finally {
                _iterator63.f();
              }
              var PUMPKIN = 10140, CANDY = 10210, STAMP = 10230, SILVER_KEY = 10420, GOLD_KEY = 10430;
              var heroSouls = function heroSouls2(hid) {
                return [[A.ITEM, soul(hid), (Config.hero[hid] || {}).sum_soul || 10]];
              };
              var hn = function hn2(hid) {
                return String((Config.hero[hid] || {}).name || hid).trim();
              };
              var heroExch = function heroExch2(kind2, title2, itemId2, itemName2, rows) {
                rows.forEach(function(_ref96, i2) {
                  var _ref97 = _slicedToArray(_ref96, 3), n2 = _ref97[0], hid = _ref97[1], times = _ref97[2];
                  add(kind2, 200 - i2, T.ITEM_EXCHANGE, title2, "\u0110\u1ED5i " + n2 + " " + itemName2 + " l\u1EA5y " + hn(hid) + "<>\u0110\u1ED5i " + (i2 + 1), (times || 1) + ";0;" + rw([[A.ITEM, itemId2, n2]]), heroSouls(hid));
                });
              };
              var rarityOf = function rarityOf2(h2) {
                if (h2.id === 11070) return 7;
                var t = h2.strength + h2.smart + h2.body + h2.vigour + h2.speed + h2.phantom + h2.skill;
                if (t >= 84 || h2.id >= 11e3 && t >= 60) return 7;
                if (t >= 65) return 6;
                if (t >= 60) return 5;
                if (t >= 57) return 4;
                if (t >= 54) return 3;
                if (t >= 50) return 2;
                if (t >= 44) return 1;
                return 0;
              };
              var GROUPS = {
                stamp: [130, "\u0110\u1ED5i Tem", STAMP, "Tem"],
                candy: [120, "\u0110\u1ED5i K\u1EB9o", CANDY, "K\u1EB9o"],
                pumpkin: [160, "\u0110\u1ED5i B\xED Ng\xF4", PUMPKIN, "B\xED Ng\xF4"],
                gold: [150, "\u0110\u1ED5i Ch\xECa Kho\xE1 V\xE0ng", GOLD_KEY, "Ch\xECa Kho\xE1 V\xE0ng"]
              };
              var COST = [["stamp", 15], ["stamp", 25], ["stamp", 35], ["candy", 25], ["pumpkin", 20], ["gold", 5], ["gold", 10], ["gold", 15]];
              var rowsOf = {
                stamp: [],
                candy: [],
                pumpkin: [],
                gold: []
              };
              var _iterator64 = _createForOfIteratorHelper(Config.raw.hero), _step64;
              try {
                for (_iterator64.s(); !(_step64 = _iterator64.n()).done; ) {
                  var h = _step64.value;
                  if (!Config.soulItemOfHero[h.id]) continue;
                  var _COST$rarityOf = _slicedToArray(COST[rarityOf(h)], 2), _g2 = _COST$rarityOf[0], _n9 = _COST$rarityOf[1];
                  rowsOf[_g2].push([_n9, h.id, 999]);
                }
              } catch (err) {
                _iterator64.e(err);
              } finally {
                _iterator64.f();
              }
              for (var g in GROUPS) {
                var _GROUPS$g = _slicedToArray(GROUPS[g], 4), kind = _GROUPS$g[0], title = _GROUPS$g[1], itemId = _GROUPS$g[2], itemName = _GROUPS$g[3];
                rowsOf[g].sort(function(a, b) {
                  return a[0] - b[0] || a[1] - b[1];
                });
                heroExch(kind, title, itemId, itemName, rowsOf[g]);
              }
              require_dailygift()._gold().slice().sort(function(a, b) {
                return a - b;
              }).forEach(function(hid, i2) {
                add(110, 300 - 2 * i2, T.ITEM_EXCHANGE, "\u0110\u1ED5i H\u1ED3n Ch\xECa Kh\xF3a V\xE0ng", "\u0110\u1ED5i 1.000 kim c\u01B0\u01A1ng l\u1EA5y " + hn(hid) + "<>Kim c\u01B0\u01A1ng", "999;0;" + rw([[A.STONE, 0, 1e3]]), heroSouls(hid));
                add(110, 299 - 2 * i2, T.ITEM_EXCHANGE, "\u0110\u1ED5i H\u1ED3n Ch\xECa Kh\xF3a V\xE0ng", "\u0110\u1ED5i 500.000 v\xE0ng l\u1EA5y " + hn(hid) + "<>V\xE0ng", "999;0;" + rw([[A.GOLD, 0, 5e5]]), heroSouls(hid));
              });
              add(160, 1, T.ITEM_EXCHANGE, "\u0110\u1ED5i B\xED Ng\xF4", "\u0110\u1ED5i 10 B\xED Ng\xF4 l\u1EA5y 200.000 v\xE0ng<>Th\xEAm", "10;0;" + rw([[A.ITEM, PUMPKIN, 10]]), [[A.GOLD, 0, 2e5]]);
              add(150, 1, T.ITEM_EXCHANGE, "\u0110\u1ED5i Ch\xECa Kho\xE1 V\xE0ng", "\u0110\u1ED5i 3 Ch\xECa Kho\xE1 B\u1EA1c l\u1EA5y 1 Ch\xECa Kho\xE1 V\xE0ng<>Th\xEAm", "999;0;" + rw([[A.ITEM, SILVER_KEY, 3]]), [[A.ITEM, GOLD_KEY, 1]]);
              add(150, 2, T.ITEM_EXCHANGE, "\u0110\u1ED5i Ch\xECa Kho\xE1 V\xE0ng", "\u0110\u1ED5i 100 T\xE1o (\u0110\u1EA5u Tr\u01B0\u1EDDng Gi\u1EDBi H\u1EA1n) l\u1EA5y 1 Ch\xECa Kho\xE1 V\xE0ng<>Th\xEAm", "999;0;" + rw([[A.ITEM, 10150, 100]]), [[A.ITEM, GOLD_KEY, 1]]);
              add(130, 1, T.ITEM_EXCHANGE, "\u0110\u1ED5i Tem", "\u0110\u1ED5i 10 Tem l\u1EA5y 10 h\u1ED3n Sasuke<>Th\xEAm", "5;0;" + rw([[A.ITEM, STAMP, 10]]), heroSouls(10030));
              add(120, 1, T.ITEM_EXCHANGE, "\u0110\u1ED5i K\u1EB9o", "\u0110\u1ED5i 30 K\u1EB9o l\u1EA5y 5 V\xE9 C\xE0n Qu\xE9t<>Th\xEAm", "10;0;" + rw([[A.ITEM, CANDY, 30]]), [[A.ITEM, 40010, 5]]);
              var BONE = 60040;
              add(170, 1, T.ITEM_EXCHANGE, "Item Exchange", "\u0110\u1ED5i 100 kim c\u01B0\u01A1ng l\u1EA5y 1 X\u01B0\u01A1ng Th\u1EA7n (+1000 exp v\u0129 th\xFA)<>X\u01B0\u01A1ng Th\u1EA7n", "999;0;" + rw([[A.STONE, 0, 100]]), [[A.ITEM, BONE, 1]]);
              add(170, 2, T.ITEM_EXCHANGE, "Item Exchange", "\u0110\u1ED5i 12 K\u1EB9o l\u1EA5y 1 X\u01B0\u01A1ng Th\u1EA7n (+1000 exp v\u0129 th\xFA)<>X\u01B0\u01A1ng Th\u1EA7n", "999;0;" + rw([[A.ITEM, CANDY, 12]]), [[A.ITEM, BONE, 1]]);
              add(170, 3, T.ITEM_EXCHANGE, "Item Exchange", "\u0110\u1ED5i 5 B\xED Ng\xF4 l\u1EA5y 1 X\u01B0\u01A1ng Th\u1EA7n (+1000 exp v\u0129 th\xFA)<>X\u01B0\u01A1ng Th\u1EA7n", "999;0;" + rw([[A.ITEM, PUMPKIN, 5]]), [[A.ITEM, BONE, 1]]);
              add(170, 4, T.ITEM_EXCHANGE, "Item Exchange", "\u0110\u1ED5i 25 Tem l\u1EA5y 1 X\u01B0\u01A1ng Th\u1EA7n (+1000 exp v\u0129 th\xFA)<>X\u01B0\u01A1ng Th\u1EA7n", "999;0;" + rw([[A.ITEM, STAMP, 25]]), [[A.ITEM, BONE, 1]]);
              add(170, 5, T.ITEM_EXCHANGE, "Item Exchange", "\u0110\u1ED5i 50.000 v\xE0ng l\u1EA5y 1 X\u01B0\u01A1ng Th\u1EA7n (+1000 exp v\u0129 th\xFA)<>X\u01B0\u01A1ng Th\u1EA7n", "999;0;" + rw([[A.GOLD, 0, 5e4]]), [[A.ITEM, BONE, 1]]);
              add(1840, 70, T.ONLY_SHOW, "Drop Double", "To\xE0n b\u1ED9 \u1EA3i nh\xE2n \u0111\xF4i \u0111\u1ED3 r\u01A1i trong th\u1EDDi gian s\u1EF1 ki\u1EC7n.<>M\u1EDF v\u0129nh vi\u1EC5n tr\xEAn m\xE1y ch\u1EE7 local.", "0", null);
              add(1830, 69, T.ONLY_SHOW, "Mystery Shop", "Ti\u1EC7m Th\u1EA7n B\xED m\u1EDF c\u1EEDa, l\xE0m m\u1EDBi h\xE0ng m\u1ED7i ng\xE0y.<>M\u1EDF v\u0129nh vi\u1EC5n tr\xEAn m\xE1y ch\u1EE7 local.", "0", null);
              list.push({
                id: 9001,
                kind: 235,
                sort: 80,
                types: 101,
                title: "Lucky Wheel",
                content: "V\xF2ng quay may m\u1EAFn<>Quay b\u1EB1ng v\xE0ng, kim c\u01B0\u01A1ng ho\u1EB7c v\u1EADt ph\u1EA9m",
                conditions: "0",
                items: "",
                from_time: FOREVER_FROM,
                to_time: FOREVER_TO,
                is_global: 0
              });
              list.push({
                id: 9002,
                kind: 236,
                sort: 79,
                types: 102,
                title: "C\xE2y Th\u1EA7n",
                content: "C\xE2y Th\u1EA7n<>L\u1EAFc c\xE2y b\u1EB1ng kim c\u01B0\u01A1ng, tr\xFAng qu\xE0 ng\u1EABu nhi\xEAn m\u1ED7i l\u1EA7n",
                conditions: "0",
                items: "",
                from_time: FOREVER_FROM,
                to_time: FOREVER_TO,
                is_global: 0
              });
              if (game.noelOn()) list.push({
                id: 9004,
                kind: 237,
                sort: 81,
                types: 101,
                title: "V\xF2ng quay Gi\xE1ng Sinh",
                content: "V\xF2ng quay Gi\xE1ng Sinh<>M\u1ED7i ng\xE0y 1 l\u01B0\u1EE3t mi\u1EC5n ph\xED, quay b\u1EB1ng kim c\u01B0\u01A1ng",
                conditions: "0",
                items: "",
                from_time: FOREVER_FROM,
                to_time: FOREVER_TO,
                is_global: 0
              });
              return list;
            }
            function allEvents() {
              var d = dayNow();
              if (!EVENTS || EVENTS_DAY !== d) {
                EVENTS = buildEvents();
                EVENTS_DAY = d;
              }
              return EVENTS;
            }
            function findEvent(id) {
              return allEvents().find(function(e) {
                return e.id === Number(id);
              });
            }
            function touchLogin(p) {
              var e = ev(p);
              var k = today().key;
              if (!e.loginDays[k]) {
                e.loginDays[k] = 1;
                store.save();
              }
              return Object.keys(e.loginDays).length;
            }
            function target(act) {
              return parseInt(String(act.conditions).split(",")[0], 10) || 0;
            }
            function needLv(act) {
              return parseInt(String(act.conditions).split(",")[1], 10) || 0;
            }
            function counterOr(p, key) {
              return ev(p).counters[key] || 0;
            }
            function progressOf(p, act) {
              var a = p.attr;
              var e = ev(p);
              switch (act.types) {
                case T.TOTAL_RECHARG:
                case T.DAY_RECHARG:
                case T.TIMES_RECHARG:
                case T.TOTAL_TIMES_RECHARG:
                case T.RECHARGE_N_TIMES:
                  if (act.types === T.TOTAL_RECHARG) return e.counters.recharge_stone || 0;
                  if (act.types === T.DAY_RECHARG) return Object.keys(e.counters.recharge_days || {}).length;
                  return e.counters.recharge_times || 0;
                // số lần nạp
                case T.LOGIN_DAYS:
                  if (target(act) === 1 && needLv(act) > 1) return a.team_lv >= needLv(act) ? 1 : 0;
                  return Object.keys(e.loginDays).length;
                case T.VIP_REWARD:
                  return Object.keys(e.loginDays).length || 1;
                case T.STONE_COST:
                  return counterOr(p, "stone_cost", act);
                case T.GOLD_COST:
                  return counterOr(p, "gold_cost", act);
                case T.BOX_TEN:
                  return counterOr(p, "box_ten", act);
                case T.BOX_HUN:
                  return counterOr(p, "box_hun", act);
                case T.PK_TIMES:
                  return counterOr(p, "pk_times", act);
                case T.BUY_SP:
                  return e.counters.buy_sp !== void 0 ? e.counters.buy_sp : p.daily["PLAYER_GOODS2_COUNT_ID_1001"] || 0;
                case T.BUY_GOLD:
                  return counterOr(p, "buy_gold", act);
                case T.ITEM_EXCHANGE:
                  return e.exchanged[act.id] || 0;
                case T.ONLY_SHOW:
                  return 0;
                default:
                  return counterOr(p, "type_" + act.types, act);
              }
            }
            function processList(p) {
              var e = ev(p);
              return allEvents().filter(function(act) {
                return act.types !== T.ONLY_SHOW;
              }).map(function(act) {
                return {
                  event_id: act.id,
                  player_id: p.player.id,
                  process: progressOf(p, act),
                  has_received: e.received[act.id] ? 1 : 0
                };
              });
            }
            function parseItems(str) {
              if (!str) return [];
              return str.split("-").map(function(s) {
                var m = s.split(",");
                return {
                  type: Number(m[0]),
                  item_id: Number(m[1]),
                  amount: Number(m[2])
                };
              });
            }
            function takeNeeds(p, needs) {
              var a = p.attr;
              var _iterator65 = _createForOfIteratorHelper(needs), _step65;
              try {
                for (_iterator65.s(); !(_step65 = _iterator65.n()).done; ) {
                  var n = _step65.value;
                  if (n.type === A.ITEM && (p.items[n.item_id] || 0) < n.amount) return "Kh\xF4ng \u0111\u1EE7 v\u1EADt ph\u1EA9m";
                  if (n.type === A.EQUIP && (p.equips[n.item_id] || 0) < n.amount) return "Kh\xF4ng \u0111\u1EE7 nh\u1EABn thu\u1EADt";
                  if (n.type === A.GOLD && a.gold < n.amount) return "Kh\xF4ng \u0111\u1EE7 v\xE0ng";
                  if (n.type === A.STONE && a.stone < n.amount) return "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng";
                  if (n.type === A.SP && a.sp < n.amount) return "Kh\xF4ng \u0111\u1EE7 th\u1EC3 l\u1EF1c";
                }
              } catch (err) {
                _iterator65.e(err);
              } finally {
                _iterator65.f();
              }
              var pushes = [];
              var _iterator66 = _createForOfIteratorHelper(needs), _step66;
              try {
                for (_iterator66.s(); !(_step66 = _iterator66.n()).done; ) {
                  var _n0 = _step66.value;
                  if (_n0.type === A.ITEM) {
                    p.items[_n0.item_id] -= _n0.amount;
                    pushes.push(["Item", {
                      item: {
                        item_id: _n0.item_id,
                        amount: p.items[_n0.item_id]
                      }
                    }]);
                  } else if (_n0.type === A.EQUIP) {
                    p.equips[_n0.item_id] -= _n0.amount;
                    pushes.push(["Equip", {
                      equip: {
                        equip_id: _n0.item_id,
                        amount: p.equips[_n0.item_id]
                      }
                    }]);
                  } else if (_n0.type === A.GOLD) a.gold -= _n0.amount;
                  else if (_n0.type === A.STONE) a.stone -= _n0.amount;
                  else if (_n0.type === A.SP) a.sp -= _n0.amount;
                }
              } catch (err) {
                _iterator66.e(err);
              } finally {
                _iterator66.f();
              }
              return pushes;
            }
            function openBox(p, boxId) {
              var rows = Config.boxDrop[boxId] || [];
              var pushes = [];
              var _iterator67 = _createForOfIteratorHelper(rows), _step67;
              try {
                for (_iterator67.s(); !(_step67 = _iterator67.n()).done; ) {
                  var r = _step67.value;
                  var type = r.type, itemId = r.item_id, amount = r.amount;
                  if (type === 3) {
                    if (!p.heroes[itemId]) {
                      p.heroes[itemId] = {
                        hero_id: itemId,
                        lv: 1,
                        exp: 0,
                        quality: 1,
                        has_awake: 0,
                        skills: [1, 1, 1, 1, 1]
                      };
                      pushes.push(["Hero", {
                        hero: game.heroRecord(p.heroes[itemId])
                      }]);
                      continue;
                    }
                    type = 6;
                    amount = Config.hero[itemId] ? Config.hero[itemId].sum_soul : 10;
                    itemId = soul(itemId);
                  }
                  var map = {
                    1: A.ITEM,
                    2: A.EQUIP,
                    4: A.GOLD,
                    5: A.STONE,
                    6: A.ITEM,
                    7: A.ITEM,
                    10: A.SP
                  };
                  if (map[type] === void 0) continue;
                  var push = game.grant(p, map[type], itemId, amount);
                  if (push) pushes.push(push);
                }
              } catch (err) {
                _iterator67.e(err);
              } finally {
                _iterator67.f();
              }
              pushes.push(game.attrPush(p));
              store.save();
              return pushes;
            }
            var H = {};
            H.GetAllEvents = function(s) {
              touchLogin(s.player);
              var events = {};
              var _iterator68 = _createForOfIteratorHelper(allEvents()), _step68;
              try {
                for (_iterator68.s(); !(_step68 = _iterator68.n()).done; ) {
                  var act = _step68.value;
                  (events[act.kind] = events[act.kind] || []).push(act);
                }
              } catch (err) {
                _iterator68.e(err);
              } finally {
                _iterator68.f();
              }
              return {
                events: events,
                process_list: processList(s.player),
                exchange_max_quantity: 100
              };
            };
            H.GetAllEventsProcess = function(s) {
              return {
                process_list: processList(s.player)
              };
            };
            H.MidnightGet = function(s, _ref98) {
              var _ref99 = _slicedToArray(_ref98, 1), key = _ref99[0];
              return {
                key: key,
                value: ev(s.player).midnight[key] || 0
              };
            };
            H.LuckyInfo = function() {
              return {
                luckys: {},
                items: {}
              };
            };
            H.PlayerLuckyInfo = function() {
              return {
                gold: 0,
                item: 0,
                stone: 0
              };
            };
            H.ReceivedEventAward = function(s, _ref100) {
              var _ref101 = _slicedToArray(_ref100, 3), types = _ref101[0], id = _ref101[1], qty = _ref101[2];
              var p = s.player;
              var e = ev(p);
              var act = findEvent(id);
              if (!act || act.types !== Number(types)) return {
                error: "Kh\xF4ng c\xF3 s\u1EF1 ki\u1EC7n " + id
              };
              if (e.received[act.id]) return {
                error: "\u0110\xE3 nh\u1EADn th\u01B0\u1EDFng"
              };
              var pushes = [];
              var q = 1;
              if (act.types === T.ITEM_EXCHANGE) {
                var parts = String(act.conditions).split(";");
                var times = parseInt(parts[0], 10), vip = parseInt(parts[1], 10) || 0;
                if (p.attr.vip_lv < vip) return {
                  error: "C\u1EA7n VIP " + vip
                };
                var done = e.exchanged[act.id] || 0;
                if (done >= times) return {
                  error: "H\u1EBFt l\u01B0\u1EE3t \u0111\u1ED5i"
                };
                q = Math.max(1, Math.min(100, parseInt(qty, 10) || 1));
                if (q > times - done) return {
                  error: "V\u01B0\u1EE3t s\u1ED1 l\u01B0\u1EE3t \u0111\u1ED5i c\xF2n l\u1EA1i"
                };
                var taken = takeNeeds(p, parseItems(parts[2]).map(function(n) {
                  return Object.assign({}, n, {
                    amount: n.amount * q
                  });
                }));
                if (typeof taken === "string") return {
                  error: taken
                };
                pushes = taken;
                e.exchanged[act.id] = done + q;
                if (e.exchanged[act.id] >= times) e.received[act.id] = 1;
              } else {
                if (progressOf(p, act) < target(act)) return {
                  error: "Ch\u01B0a \u0111\u1EA1t \u0111i\u1EC1u ki\u1EC7n"
                };
                if (act.types === T.LOGIN_DAYS && p.attr.team_lv < needLv(act)) return {
                  error: "Ch\u01B0a \u0111\u1EE7 c\u1EA5p"
                };
                if (act.types === T.VIP_REWARD && p.attr.vip_lv < needLv(act)) return {
                  error: "Ch\u01B0a \u0111\u1EE7 VIP"
                };
                e.received[act.id] = 1;
              }
              pushes = pushes.concat(game.grantAll(p, parseItems(act.items).map(function(n) {
                return Object.assign({}, n, {
                  amount: n.amount * q
                });
              })));
              store.save();
              return {
                data: {
                  process_list: processList(p),
                  quantity: q
                },
                pushes: pushes
              };
            };
            function signinDays(p) {
              var t = today();
              p.signin = p.signin || {};
              return p.signin[t.y + "-" + t.m] = p.signin[t.y + "-" + t.m] || [];
            }
            H.SignInInfo = function(s) {
              touchLogin(s.player);
              return {
                days: signinDays(s.player).map(function(d) {
                  return {
                    day: d
                  };
                })
              };
            };
            H.SignIn = function(s) {
              var p = s.player;
              var t = today();
              var days = signinDays(p);
              if (days.includes(t.d)) return {
                error: "H\xF4m nay \u0111\xE3 \u0111i\u1EC3m danh"
              };
              var nth = days.length + 1;
              var row = Config.raw.sign_in.find(function(r) {
                return r.month === t.m && r.day === nth;
              });
              days.push(t.d);
              var pushes = [];
              if (row) {
                var mul = row.twice_drop_vip_lv > 0 && p.attr.vip_lv >= row.twice_drop_vip_lv ? 2 : 1;
                pushes = game.grantAll(p, [{
                  type: row.item_type,
                  item_id: row.item_id,
                  amount: row.amount * mul
                }]);
              }
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            var firstRechargeRewards = function firstRechargeRewards2() {
              var g = require_dailygift()._gold();
              return [[A.ITEM, soul(g[dayNow() * 7919 % g.length]), 10], [A.GOLD, 0, 1e6], [A.SP, 0, 100], [A.STONE, 0, 1e3]];
            };
            H.ReceiveFirstRecharge = function(s) {
              var p = s.player;
              if (p.attr.had_recharge_gift) return {
                error: "\u0110\xE3 nh\u1EADn qu\xE0 n\u1EA1p l\u1EA7n \u0111\u1EA7u"
              };
              if (!p.god && !(ev(p).counters.recharge_times > 0)) return {
                error: "N\u1EA1p l\u1EA7n \u0111\u1EA7u \u0111\u1EC3 nh\u1EADn qu\xE0"
              };
              p.attr.had_recharge_gift = 1;
              var pushes = game.grantAll(p, firstRechargeRewards().map(function(_ref102) {
                var _ref103 = _slicedToArray(_ref102, 3), type = _ref103[0], item_id = _ref103[1], amount = _ref103[2];
                return {
                  type: type,
                  item_id: item_id,
                  amount: amount
                };
              }));
              return {
                data: {},
                pushes: pushes
              };
            };
            H.ReceiveVipGiftBag = function(s, _ref104) {
              var _ref105 = _slicedToArray(_ref104, 1), vip = _ref105[0];
              var p = s.player;
              vip = Number(vip) || 0;
              if (vip === 0) return {};
              var boxId = Number(Config.globalVar["VIP_" + vip + "_BOX"]);
              if (!boxId || !Config.boxDrop[boxId]) return {
                error: "Kh\xF4ng c\xF3 qu\xE0 VIP " + vip
              };
              if (p.attr.vip_lv < vip) return {
                error: "Ch\u01B0a \u0111\u1EE7 VIP " + vip
              };
              var e = ev(p);
              if (e.vipGift[vip]) return {
                error: "\u0110\xE3 nh\u1EADn qu\xE0 VIP " + vip
              };
              e.vipGift[vip] = 1;
              return {
                data: {},
                pushes: openBox(p, boxId)
              };
            };
            H.DailyInfo = function(s) {
              var p = s.player;
              require_economy().dailyReset(p);
              var e = ev(p);
              var dailyCount = Object.assign({}, p.daily, game.cardInfo(p));
              if (p.attr.had_recharge_gift) dailyCount.FIRST_RECHARGE = 1;
              for (var _i27 = 0, _arr6 = [5, 9, 11, 13]; _i27 < _arr6.length; _i27++) {
                var v = _arr6[_i27];
                if (e.vipGift[v]) dailyCount["VIP_GIFTBAG_" + v] = 1;
              }
              return {
                dailyCount: dailyCount
              };
            };
            H.GetLvRewardInfo = function(s) {
              return Object.assign({}, s.player.lvRewards || {});
            };
            H.GetLvReward = function(s, _ref106) {
              var _ref107 = _slicedToArray(_ref106, 1), id = _ref107[0];
              var p = s.player;
              p.lvRewards = p.lvRewards || {};
              if (p.lvRewards[id]) return {
                error: "\u0110\xE3 nh\u1EADn"
              };
              var row = (Config.raw.lv_reward || []).find(function(r) {
                return r.id === Number(id);
              });
              if (!row) return {
                error: "Kh\xF4ng c\xF3 qu\xE0 c\u1EA5p " + id
              };
              if (p.attr.team_lv < row.lv) return {
                error: "Ch\u01B0a \u0111\u1EE7 c\u1EA5p"
              };
              p.lvRewards[id] = 1;
              var rewards = [];
              if (row.exp) rewards.push({
                type: 10,
                item_id: 0,
                amount: row.exp
              });
              if (row.sp) rewards.push({
                type: A.SP,
                item_id: 0,
                amount: row.sp
              });
              for (var _i28 = 0, _arr7 = [1, 2]; _i28 < _arr7.length; _i28++) {
                var k = _arr7[_i28];
                if (row["item_id_" + k]) rewards.push({
                  type: A.ITEM,
                  item_id: row["item_id_" + k],
                  amount: row["item_amount_" + k] || 1
                });
              }
              return {
                data: {},
                pushes: game.grantAll(p, rewards)
              };
            };
            module22.exports = H;
          }
        });
        var require_guild = __commonJS2({
          "server/features/guild.js": function server_features_guildJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var ROLE_BOSS = 1;
            var ROLE_ELDERS = 2;
            var ROLE_DARK = 3;
            var ROLE_NORMAL = 4;
            var JOIN_FREE = 2;
            var LOG = {
              JOIN: 1,
              APPLY: 2,
              APPLY_OK: 3,
              ROLE: 4,
              EXIT_SELF: 5,
              EXIT_OTHER: 6,
              NOTICE: 7,
              MIN_LV: 8,
              JOIN_TYPE: 9,
              TRANSFER: 10
            };
            var PH_FREE = 1;
            var PH_PREPARE = 3;
            var PH_FIGHT = 4;
            var PREPARE_SEC = 120;
            var FIGHT_SEC = 86400;
            var MAIL_TYPE_CS_BOSS = 19;
            var BOSS_LEVELS = [70, 90, 110, 130, 150, 170, 190, 210, 230, 300];
            var BOSS_BOTS = 40;
            var hireMax = function hireMax2(h) {
              return 5e3 * Math.max(1, h.quality || 1);
            };
            var hirePerMin = function hirePerMin2(h) {
              return Math.max(1, Math.round(hireMax(h) / 480));
            };
            var HIRE_CAMP = 1;
            var GUILD_RESOURCE = 1e5;
            var gv = function gv2(k, d) {
              return Number(Config.globalVar[k] !== void 0 ? Config.globalVar[k] : d);
            };
            var now = function now2() {
              return game.now();
            };
            var dayOf = function dayOf2(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            };
            var rint = function rint2(rnd, a, b) {
              return a + Math.floor(rnd() * (b - a + 1));
            };
            var clamp = function clamp2(v, a, b) {
              return Math.max(a, Math.min(b, v));
            };
            function mulberry32(seed) {
              return function() {
                seed |= 0;
                seed = seed + 1831565813 | 0;
                var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
                t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
                return ((t ^ t >>> 14) >>> 0) / 4294967296;
              };
            }
            var NAME_A = ["Shadow", "Kage", "H\u1EAFc", "B\u1EA1ch", "Phong", "H\u1ECFa", "L\xF4i", "B\u0103ng", "D\u1EA1", "Huy\u1EBFt", "Thi\xEAn", "Long", "T\u1EED", "\u1EA2nh", "S\xE1t", "V\xF4", "Uchiha", "Senju", "Hyuga", "Uzumaki", "Hatake", "Nara", "Sarutobi", "Yamanaka", "Inuzuka"];
            var NAME_B = ["Ninja", "Ki\u1EBFm", "Lang", "H\u1ED5", "\u01AFng", "X\xE0", "Qu\u1EF7", "Th\u1EA7n", "Ma", "H\u1ED3n", "V\u0169", "Tinh", "V\xE2n", "Nguy\u1EC7t", "Ryu", "Kenji", "Hayate", "Kaito", "Takeshi", "Sora", "Rin", "Yuki", "Akira", "Raiden"];
            var botName = function botName2(rnd) {
              return NAME_A[rint(rnd, 0, NAME_A.length - 1)] + " " + NAME_B[rint(rnd, 0, NAME_B.length - 1)];
            };
            var POOL = null;
            function heroPool() {
              if (POOL) return POOL;
              POOL = [];
              for (var id in Config.hero) {
                var ok = Config.headOk.has(Number(id));
                for (var q = 1; q <= 17 && ok; q++) if (!(Config.heroQuality[q] || {})[id]) ok = false;
                if (ok) POOL.push(Number(id));
              }
              return POOL.sort(function(a, b) {
                return a - b;
              });
            }
            function refOf(p) {
              var hs = Object.values(p.heroes).sort(function(a, b) {
                return b.quality - a.quality || b.lv - a.lv;
              }).slice(0, 5);
              var n = Math.max(1, hs.length);
              return {
                lv: Math.round(hs.reduce(function(s, h) {
                  return s + h.lv;
                }, 0) / n) || 1,
                quality: _callSpread(Math.max, Math, [1].concat(_toConsumableArray(hs.map(function(h) {
                  return h.quality;
                })), [1])),
                teamLv: p.attr.team_lv
              };
            }
            function botTeam(rnd, ref, n) {
              var pool = heroPool(), used = /* @__PURE__ */ new Set(), out = [];
              while (out.length < n) {
                var hid = pool[rint(rnd, 0, pool.length - 1)];
                if (used.has(hid)) continue;
                used.add(hid);
                var lv = clamp(ref.lv + rint(rnd, -3, 3), 1, Config.maxHeroLevel);
                var quality = clamp(ref.quality + rint(rnd, -1, 0), 1, 17);
                var sk = clamp(lv, 1, 100);
                out.push({
                  hero_id: hid,
                  lv: lv,
                  exp: 0,
                  quality: quality,
                  has_awake: quality >= 9 ? 1 : 0,
                  skills: [sk, sk, sk, sk, sk]
                });
              }
              return out;
            }
            function heroPower(h) {
              var s = game.heroStats(h.hero_id, h.quality, h.lv);
              return Math.round(s.hp * 0.1 + s.atk * 0.6 + s.def * 0.3 + s.mp * 0.6 + s.mp_def * 0.3 + (s.cri + s.mp_cri) * 25);
            }
            var teamPower = function teamPower2(hs) {
              return hs.reduce(function(s, h) {
                return s + heroPower(h);
              }, 0);
            };
            function makeBot(rnd, pid, role, ref) {
              var heroes = botTeam(rnd, ref, 5);
              return {
                player_id: pid,
                team_name: botName(rnd),
                team_lv: clamp(ref.teamLv + rint(rnd, -10, 15), 10, Config.maxTeamLevel),
                icon: heroes[0].hero_id,
                role: role,
                last_signin_time: now() - rint(rnd, 60, 3 * 86400),
                heroes: heroes
              };
            }
            function botTeamK(bot, k, ref) {
              if (k === 0) return bot.heroes;
              bot.teams = bot.teams || {};
              if (!bot.teams[k]) bot.teams[k] = botTeam(mulberry32(bot.player_id * 31 + k), ref || {
                lv: bot.heroes[0].lv,
                quality: bot.heroes[0].quality,
                teamLv: bot.team_lv
              }, 5);
              return bot.teams[k];
            }
            var ICONS = [20806, 20801, 20810, 20805, 20803, 20808, 20002, 20003].filter(function(id) {
              return Config.equip[id];
            });
            var ICON_IMGS = new Set(Object.values(Config.equip).map(function(e) {
              return e.img_id;
            }).filter(Boolean));
            var TEMPLATES = [{
              id: 10001,
              name: "M\u1ED9c Di\u1EC7p Th\xF4n",
              icon: ICONS[0],
              min_lv: 1,
              size: 22,
              notice: "Ch\xE0o m\u1EEBng \u0111\u1EBFn M\u1ED9c Di\u1EC7p. C\xF9ng nhau chi\u1EBFn bang m\u1ED7i ng\xE0y!"
            }, {
              id: 10002,
              name: "Akatsuki V\xE2n",
              icon: ICONS[1],
              min_lv: 1,
              size: 25,
              notice: "Bang ho\u1EA1t \u0111\u1ED9ng m\u1EA1nh, l\xEAn c\u1EA5p c\xF9ng nhau."
            }, {
              id: 10003,
              name: "H\u1ECFa Ch\xED Truy\u1EC1n Nh\xE2n",
              icon: ICONS[2],
              min_lv: 10,
              size: 20,
              notice: "Tuy\u1EC3n th\xE0nh vi\xEAn ch\u0103m ch\u1EC9, nh\u1EADn l\xEDnh \u0111\xE1nh thu\xEA tho\u1EA3i m\xE1i."
            }, {
              id: 10004,
              name: "S\u01B0\u01A1ng M\xF9 \u1EA8n Th\xF4n",
              icon: ICONS[3],
              min_lv: 1,
              size: 18,
              notice: "Bang m\u1EDBi, c\u1EA7n th\xEAm anh em."
            }, {
              id: 10005,
              name: "Thi\xEAn \u0110\u1ECBa Minh",
              icon: ICONS[4],
              min_lv: 20,
              size: 28,
              notice: "\u0110\xE1nh boss li\xEAn server m\u1ED7i ng\xE0y."
            }, {
              id: 10006,
              name: "V\xF4 \u1EA2nh C\xE1c",
              icon: ICONS[5],
              min_lv: 1,
              size: 21,
              notice: "Vui l\xE0 ch\xEDnh."
            }].map(function(t) {
              return Object.assign(t, {
                capacity: 30,
                join_type: JOIN_FREE
              });
            });
            function groupBrief(g) {
              return {
                id: g.id,
                icon: g.icon,
                name: g.name,
                size: g.size,
                capacity: g.capacity,
                min_lv: g.min_lv,
                notice: g.notice,
                join_type: g.join_type
              };
            }
            function memberOfMe(p, g) {
              return {
                player_id: p.player.id,
                team_lv: p.attr.team_lv,
                team_name: p.attr.team_name,
                icon: p.attr.icon,
                role: g.myRole,
                last_signin_time: p.player.last_signin_time || now()
              };
            }
            function membersOf(p, g) {
              return g.bots.map(function(b) {
                return {
                  player_id: b.player_id,
                  team_lv: b.team_lv,
                  team_name: b.team_name,
                  icon: b.icon,
                  role: b.role,
                  last_signin_time: b.last_signin_time
                };
              }).concat([memberOfMe(p, g)]);
            }
            function sizeOf(g) {
              return g.bots.length + 1;
            }
            function addLog(g, type, params) {
              g.logs.push({
                msg_type: type,
                params: params.join(","),
                create_time: now()
              });
              if (g.logs.length > 200) g.logs.shift();
            }
            function newWarState() {
              return {
                reg: 0,
                prepEnd: 0,
                fightEnd: 0,
                opp: null,
                myPoint: 0,
                autoPoint: 0,
                botPoint: 0,
                stars: {},
                atk: {},
                gold: 0,
                pts: 0,
                history: [],
                nextId: 1,
                win: 0,
                lost: 0,
                season_win: 0,
                season_lost: 0,
                last: null
              };
            }
            function buildGuild(p, base, role, botsCount, seed) {
              var rnd = mulberry32(seed);
              var ref = refOf(p);
              var g = {
                id: base.id,
                name: base.name,
                icon: base.icon,
                notice: base.notice,
                join_type: base.join_type,
                min_lv: base.min_lv,
                capacity: base.capacity,
                resource: GUILD_RESOURCE,
                myRole: role,
                bots: [],
                logs: [],
                applies: [],
                hires: [],
                war: newWarState(),
                cswar: newWarState(),
                worship: {
                  since: now()
                },
                created: now()
              };
              var base_pid = base.id * 100;
              for (var i = 0; i < botsCount; i++) {
                var r = role === ROLE_BOSS ? i < 2 ? ROLE_ELDERS : i < 5 ? ROLE_DARK : ROLE_NORMAL : i === 0 ? ROLE_BOSS : i < 3 ? ROLE_ELDERS : i < 6 ? ROLE_DARK : ROLE_NORMAL;
                g.bots.push(makeBot(rnd, base_pid + i + 1, r, ref));
              }
              g.bots.forEach(function(b, i2) {
                return g.logs.push({
                  msg_type: LOG.APPLY_OK,
                  params: b.team_name,
                  create_time: now() - (botsCount - i2) * 3600
                });
              });
              return g;
            }
            function myGuild(p) {
              return p.guild || null;
            }
            function needGuild(p) {
              return p.guild ? null : {
                error: "B\u1EA1n ch\u01B0a c\xF3 bang h\u1ED9i"
              };
            }
            function resetWorshipDay(p) {
              var g = p.guild;
              if (!g) return;
              if (g.worshipDay !== dayOf(now())) {
                g.worshipDay = dayOf(now());
                p.daily.WORSHIP_COUNT = 0;
              }
            }
            function playerGroupData(p) {
              var g = myGuild(p);
              if (!g) return {
                playerGroup: null
              };
              resetWorshipDay(p);
              phaseOf(g, "war", p);
              phaseOf(g, "cswar", p);
              var w = g.war.last || {}, c = g.cswar.last || {};
              return {
                playerGroup: {
                  group_id: g.id,
                  player_id: p.player.id,
                  role: g.myRole
                },
                group: Object.assign(groupBrief(g), {
                  size: sizeOf(g),
                  resource: g.resource,
                  last_opponent: w.name || "",
                  last_opponent_icon: w.icon || 0,
                  last_opponent_point: w.theirPoint || 0,
                  last_is_win: w.win ? 1 : 0,
                  last_point: w.myPoint || 0,
                  cs_last_opponent: c.name || "",
                  cs_last_opponent_icon: c.icon || 0,
                  cs_last_opponent_point: c.theirPoint || 0,
                  cs_last_is_win: c.win ? 1 : 0,
                  cs_last_point: c.myPoint || 0,
                  cs_last_opponent_server_id: c.server_id || 0
                })
              };
            }
            var H = {};
            H.PlayerGroupInfo = function(s) {
              return playerGroupData(s.player);
            };
            H.CreateGroup = function(s, _ref108) {
              var _ref109 = _slicedToArray(_ref108, 2), name = _ref109[0], icon = _ref109[1];
              var p = s.player;
              if (p.guild) return {
                error: "B\u1EA1n \u0111\xE3 c\xF3 bang h\u1ED9i"
              };
              name = String(name || "").trim();
              if (!name) return {
                error: "T\xEAn bang kh\xF4ng \u0111\u01B0\u1EE3c tr\u1ED1ng"
              };
              var cost = gv("CREATE_GROUP_STONE", 1e3);
              if (p.attr.stone < cost) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.stone -= cost;
              var base = {
                id: 2e4 + p.player.id,
                name: name.slice(0, 20),
                icon: Number(icon) || ICONS[0],
                notice: "Ch\xE0o m\u1EEBng \u0111\u1EBFn v\u1EDBi bang h\u1ED9i!",
                join_type: JOIN_FREE,
                min_lv: 1,
                capacity: 30
              };
              p.guild = buildGuild(p, base, ROLE_BOSS, 19, base.id);
              var rnd = mulberry32(base.id + 7);
              for (var i = 0; i < 3; i++) p.guild.applies.push(makeBot(rnd, base.id * 100 + 50 + i, ROLE_NORMAL, refOf(p)));
              store.save();
              return {
                data: {},
                pushes: [game.attrPush(p)]
              };
            };
            H.BestMatchGroups = function(s) {
              return {
                groups: TEMPLATES.map(groupBrief),
                logs: []
              };
            };
            H.SearchGroup = function(s, _ref110) {
              var _ref111 = _slicedToArray(_ref110, 1), id = _ref111[0];
              id = Number(id);
              var g = TEMPLATES.find(function(t) {
                return t.id === id;
              });
              var mine = s.player.guild && s.player.guild.id === id ? s.player.guild : null;
              return {
                groups: g ? [groupBrief(g)] : mine ? [Object.assign(groupBrief(mine), {
                  size: sizeOf(mine)
                })] : [],
                logs: []
              };
            };
            H.ApplyGroup = function(s, _ref112) {
              var _ref113 = _slicedToArray(_ref112, 1), id = _ref113[0];
              var p = s.player;
              if (p.guild) return {
                error: "B\u1EA1n \u0111\xE3 c\xF3 bang h\u1ED9i"
              };
              var t = TEMPLATES.find(function(x) {
                return x.id === Number(id);
              });
              if (!t) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y bang"
              };
              if (p.attr.team_lv < t.min_lv) return {
                error: "C\u1EA5p \u0111\u1ED9i ch\u01B0a \u0111\u1EE7 \u0111\u1EC3 v\xE0o bang n\xE0y"
              };
              p.guild = buildGuild(p, t, ROLE_NORMAL, t.size - 1, t.id);
              addLog(p.guild, LOG.APPLY_OK, [p.attr.team_name]);
              store.save();
              return {};
            };
            H.CancelApplyGroup = function() {
              return {};
            };
            H.GroupMembers = function(s) {
              var g = myGuild(s.player);
              return {
                members: g ? membersOf(s.player, g) : []
              };
            };
            H.GetGroupInfo = function(s) {
              var d = playerGroupData(s.player);
              return d.group ? {
                group: d.group
              } : {
                group: {}
              };
            };
            H.GroupSetting = function(s, _ref114) {
              var _ref115 = _slicedToArray(_ref114, 3), icon = _ref115[0], type = _ref115[1], minLv = _ref115[2];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              if (g.myRole !== ROLE_BOSS) return {
                error: "Ch\u1EC9 bang ch\u1EE7 m\u1EDBi \u0111\u01B0\u1EE3c c\xE0i \u0111\u1EB7t"
              };
              if (Number(icon) && ICON_IMGS.has(Number(icon))) g.icon = Number(icon);
              type = Number(type);
              if (type >= 1 && type <= 3 && type !== g.join_type) {
                g.join_type = type;
                addLog(g, LOG.JOIN_TYPE, [p.attr.team_name, type]);
              }
              minLv = Number(minLv);
              if (minLv >= 1 && minLv !== g.min_lv) {
                g.min_lv = minLv;
                addLog(g, LOG.MIN_LV, [p.attr.team_name, minLv]);
              }
              store.save();
              return {};
            };
            H.SetGroupNotice = function(s, _ref116) {
              var _ref117 = _slicedToArray(_ref116, 1), text = _ref117[0];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              if (g.myRole !== ROLE_BOSS && g.myRole !== ROLE_ELDERS) return {
                error: "Ch\u1EC9 bang ch\u1EE7/tr\u01B0\u1EDFng l\xE3o m\u1EDBi \u0111\u01B0\u1EE3c s\u1EEDa th\xF4ng b\xE1o"
              };
              g.notice = String(text || "").slice(0, 100);
              addLog(g, LOG.NOTICE, [g.myRole, p.attr.team_name]);
              store.save();
              return {};
            };
            H.SetGroupRole = function(s, _ref118) {
              var _ref119 = _slicedToArray(_ref118, 2), pid = _ref119[0], role = _ref119[1];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              var b = g.bots.find(function(x) {
                return x.player_id === Number(pid);
              });
              role = Number(role);
              if (!b) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y th\xE0nh vi\xEAn"
              };
              if (g.myRole !== ROLE_BOSS && !(g.myRole === ROLE_ELDERS && b.role >= ROLE_DARK)) return {
                error: "Kh\xF4ng \u0111\u1EE7 quy\u1EC1n"
              };
              if (![ROLE_ELDERS, ROLE_DARK, ROLE_NORMAL].includes(role)) return {
                error: "Ch\u1EE9c v\u1EE5 kh\xF4ng h\u1EE3p l\u1EC7"
              };
              if (role === ROLE_ELDERS && b.role !== ROLE_ELDERS && g.bots.filter(function(x) {
                return x.role === ROLE_ELDERS;
              }).length >= 2) return {
                error: "\u0110\xE3 \u0111\u1EE7 tr\u01B0\u1EDFng l\xE3o"
              };
              var old = b.role;
              b.role = role;
              addLog(g, LOG.ROLE, [g.myRole, p.attr.team_name, b.team_name, role]);
              store.save();
              return {};
            };
            H.TransferBoss = function(s, _ref120) {
              var _ref121 = _slicedToArray(_ref120, 1), pid = _ref121[0];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              if (g.myRole !== ROLE_BOSS) return {
                error: "Ch\u1EC9 bang ch\u1EE7 m\u1EDBi \u0111\u01B0\u1EE3c nh\u01B0\u1EE3ng ch\u1EE9c"
              };
              var b = g.bots.find(function(x) {
                return x.player_id === Number(pid);
              });
              if (!b) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y th\xE0nh vi\xEAn"
              };
              b.role = ROLE_BOSS;
              g.myRole = ROLE_ELDERS;
              addLog(g, LOG.TRANSFER, [p.attr.team_name, b.team_name]);
              store.save();
              return {};
            };
            H.ExtendGroupBoss = function(s) {
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              if (g.myRole !== ROLE_ELDERS) return {
                error: "Ch\u1EC9 tr\u01B0\u1EDFng l\xE3o m\u1EDBi \u0111\u01B0\u1EE3c k\u1EBF th\u1EEBa"
              };
              var old = g.bots.find(function(x) {
                return x.role === ROLE_BOSS;
              });
              if (old) old.role = ROLE_ELDERS;
              g.myRole = ROLE_BOSS;
              addLog(g, LOG.TRANSFER, [old ? old.team_name : "-", p.attr.team_name]);
              store.save();
              return {};
            };
            H.ExitGroup = function(s, _ref122) {
              var _ref123 = _slicedToArray(_ref122, 1), pid = _ref123[0];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              pid = Number(pid);
              if (pid === p.player.id) {
                p.guild = null;
                store.save();
                return {};
              }
              var i = g.bots.findIndex(function(x) {
                return x.player_id === pid;
              });
              if (i < 0) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y th\xE0nh vi\xEAn"
              };
              if (g.myRole !== ROLE_BOSS && !(g.myRole === ROLE_ELDERS && g.bots[i].role >= ROLE_DARK)) return {
                error: "Kh\xF4ng \u0111\u1EE7 quy\u1EC1n"
              };
              addLog(g, LOG.EXIT_OTHER, [p.attr.team_name, g.bots[i].team_name]);
              g.bots.splice(i, 1);
              store.save();
              return {};
            };
            H.GetGroupResource = function(s) {
              return {
                resource: s.player.guild ? s.player.guild.resource : 0
              };
            };
            var WORSHIP = {
              1: {
                sp: "WORSHIP_FREE_SP",
                cost: 0,
                field: null
              },
              2: {
                sp: "WORSHIP_GOLD_SP",
                cost: "WORSHIP_GOLD_COST",
                field: "gold"
              },
              3: {
                sp: "WORSHIP_STONE_SP",
                cost: "WORSHIP_STONE_COST",
                field: "stone"
              }
            };
            H.Worship = function(s, _ref124) {
              var _ref125 = _slicedToArray(_ref124, 2), pid = _ref125[0], type = _ref125[1];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              resetWorshipDay(p);
              if ((p.daily.WORSHIP_COUNT || 0) >= 1) return {
                error: "H\xF4m nay \u0111\xE3 b\xE1i r\u1ED3i"
              };
              var w = WORSHIP[Number(type)];
              if (!w) return {
                error: "Ki\u1EC3u b\xE1i kh\xF4ng h\u1EE3p l\u1EC7"
              };
              var cost = w.field ? gv(w.cost, 0) : 0;
              if (w.field && p.attr[w.field] < cost) return {
                error: w.field === "gold" ? "Kh\xF4ng \u0111\u1EE7 v\xE0ng" : "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              if (w.field) p.attr[w.field] -= cost;
              p.attr.sp += gv(w.sp, 0);
              p.daily.WORSHIP_COUNT = 1;
              store.save();
              return {
                data: {},
                pushes: [game.attrPush(p)]
              };
            };
            function worshipPending(g) {
              var n = Math.min(10, Math.floor((now() - g.worship.since) / 1800));
              return {
                count2: n,
                gold: n * gv("WORSHIP_FREE_GOLD", 1e3)
              };
            }
            H.GetWorShipGold = function(s) {
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              return worshipPending(g);
            };
            H.ReceiveWorship = function(s) {
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              var w = worshipPending(g);
              if (w.gold <= 0) return {
                error: "Ch\u01B0a c\xF3 qu\xE0 \u0111\u1EC3 nh\u1EADn"
              };
              g.worship.since = now();
              p.attr.gold += w.gold;
              store.save();
              return {
                data: {},
                pushes: [game.attrPush(p)]
              };
            };
            H.GroupEventLogs = function(s) {
              var g = s.player.guild;
              return {
                logs: g ? g.logs.slice(-60) : []
              };
            };
            H.GroupApplyLogList = function(s) {
              var g = s.player.guild;
              return {
                logs: g ? g.applies.map(function(b) {
                  return {
                    player_id: b.player_id,
                    icon: b.icon,
                    lv: b.team_lv,
                    player_name: b.team_name
                  };
                }) : []
              };
            };
            H.AduitGroupApplyLog = function(s, _ref126) {
              var _ref127 = _slicedToArray(_ref126, 2), pid = _ref127[0], agree = _ref127[1];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              if (g.myRole !== ROLE_BOSS && g.myRole !== ROLE_ELDERS) return {
                error: "Kh\xF4ng \u0111\u1EE7 quy\u1EC1n"
              };
              var i = g.applies.findIndex(function(b2) {
                return b2.player_id === Number(pid);
              });
              if (i < 0) return {
                error: "\u0110\u01A1n \u0111\xE3 \u0111\u01B0\u1EE3c x\u1EED l\xFD"
              };
              var _g$applies$splice = g.applies.splice(i, 1), _g$applies$splice2 = _slicedToArray(_g$applies$splice, 1), b = _g$applies$splice2[0];
              if (Number(agree)) {
                if (sizeOf(g) >= g.capacity) return {
                  error: "Bang \u0111\xE3 \u0111\u1EA7y"
                };
                g.bots.push(b);
                addLog(g, LOG.JOIN, [p.attr.team_name, b.team_name]);
              }
              store.save();
              return {};
            };
            var hireRecord = function hireRecord2(pid, name, plv, h) {
              return {
                player_id: pid,
                hero_id: h.hero_id,
                player_name: name,
                player_lv: plv,
                cost_gold: h.lv * 100,
                hero_lv: h.lv,
                hero: JSON.stringify(Object.assign({
                  player_id: pid
                }, game.heroRecord(h)))
              };
            };
            H.GetGroupHires = function(s) {
              var g = s.player.guild;
              if (!g) return {
                hires: []
              };
              return {
                hires: g.bots.slice(0, 15).map(function(b) {
                  return hireRecord(b.player_id, b.team_name, b.team_lv, b.heroes[0]);
                })
              };
            };
            H.GetPlayerHireEx = function() {
              return {
                hires: []
              };
            };
            function myHireRecord(p, h) {
              var hero = p.heroes[h.hero_id];
              var mins = Math.max(0, Math.floor((now() - h.hire_time) / 60));
              return Object.assign(hireRecord(p.player.id, p.attr.team_name, p.attr.team_lv, hero), {
                hire_time: h.hire_time,
                camp_gold: Math.min(hireMax(hero), mins * hirePerMin(hero)),
                hire_gold: 0,
                max_gold: hireMax(hero)
              });
            }
            H.GetPlayerHires = function(s) {
              var g = s.player.guild;
              if (!g) return {
                hires: []
              };
              return {
                hires: g.hires.filter(function(h) {
                  return s.player.heroes[h.hero_id];
                }).map(function(h) {
                  return myHireRecord(s.player, h);
                })
              };
            };
            H.SetHire = function(s, _ref128) {
              var _ref129 = _slicedToArray(_ref128, 1), heroId = _ref129[0];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              heroId = Number(heroId);
              if (!p.heroes[heroId]) return {
                error: "Kh\xF4ng c\xF3 t\u01B0\u1EDBng n\xE0y"
              };
              var limit = 2 + Math.floor(Math.min(p.attr.vip_lv, 15) / 5);
              if (g.hires.length >= limit) return {
                error: "\u0110\xE3 ph\xE1i t\u1ED1i \u0111a l\xEDnh \u0111\xE1nh thu\xEA"
              };
              if (g.hires.some(function(h) {
                return h.hero_id === heroId;
              })) return {
                error: "T\u01B0\u1EDBng n\xE0y \u0111\xE3 \u0111\u01B0\u1EE3c ph\xE1i \u0111i"
              };
              if ((p.heroStatus || {})[heroId] === 2) return {
                error: "T\u01B0\u1EDBng \u0111ang gi\u1EEF c\u1EE9 \u0111i\u1EC3m"
              };
              g.hires.push({
                hero_id: heroId,
                hire_time: now()
              });
              p.heroStatus = p.heroStatus || {};
              p.heroStatus[heroId] = HIRE_CAMP;
              store.save();
              return {
                data: {},
                pushes: [["Hero", {
                  hero: Object.assign(game.heroRecord(p.heroes[heroId]), {
                    status: HIRE_CAMP
                  })
                }]]
              };
            };
            H.RemoveHire = function(s, _ref130) {
              var _ref131 = _slicedToArray(_ref130, 1), heroId = _ref131[0];
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              var i = g.hires.findIndex(function(h) {
                return h.hero_id === Number(heroId);
              });
              if (i < 0) return {
                error: "T\u01B0\u1EDBng n\xE0y kh\xF4ng \u1EDF doanh tr\u1EA1i"
              };
              if (now() - g.hires[i].hire_time < gv("GROUP_HIRE_CD_MINUTE", 30) * 60) return {
                error: "Ch\u01B0a \u0111\u1EE7 th\u1EDDi gian canh gi\u1EEF"
              };
              var rec = myHireRecord(p, g.hires[i]);
              g.hires.splice(i, 1);
              var gold = Math.min(rec.camp_gold + rec.hire_gold, rec.max_gold);
              p.attr.gold += gold;
              var hid = Number(heroId);
              if (p.heroStatus && p.heroStatus[hid] === HIRE_CAMP) delete p.heroStatus[hid];
              store.save();
              return {
                data: {
                  hire_gold: rec.hire_gold,
                  camp_gold: rec.camp_gold
                },
                pushes: [game.attrPush(p), ["Hero", {
                  hero: Object.assign(game.heroRecord(p.heroes[hid]), {
                    status: (p.heroStatus || {})[hid] || 0
                  })
                }]]
              };
            };
            var SIDE = {
              war: {
                reg: "Registration",
                resKey: "GROUP_FIGHT_RESOURCE",
                min: "GROUP_FIGHT_MIN_NIUM",
                atk: "GROUP_FIGHT_ATK_COUNT",
                teams: 1,
                server: 0
              },
              cswar: {
                resKey: "CS_GROUP_FIGHT_RESOURCE",
                min: "CS_GROUP_FIGHT_MIN_NIUM",
                atk: "CS_GROUP_FIGHT_ATK_COUNT",
                teams: 5,
                server: 1
              }
            };
            var totalPoint = function totalPoint2(st) {
              return (st.myPoint || 0) + (st.autoPoint || 0);
            };
            function autoPointAt(elapsed) {
              return Math.floor(elapsed / 4800) + Math.min(10, 2 + Math.floor(elapsed / 3600));
            }
            function settle(g, key, p) {
              var s = g[key];
              s.autoPoint = Math.max(s.autoPoint || 0, autoPointAt(FIGHT_SEC));
              var mine = totalPoint(s);
              var win = mine > s.botPoint;
              var k = key === "cswar" ? "CS_" : "";
              var mult = win ? gv(k + "GROUP_FIGHT_WIN_MILIT", 3) : 1;
              var baseGold = gv(k + "GROUP_FIGHT_BASE_GOLD", 5e3), basePt = gv(k + "GROUP_FIGHT_BASE_GROUP_FIGHT", 30);
              var gold = (baseGold + (s.gold || 0)) * mult - (s.gold || 0);
              var pts = (basePt + (s.pts || 0)) * mult - (s.pts || 0);
              var rec = {
                name: s.opp.name,
                icon: s.opp.icon,
                server_id: s.opp.server_id,
                myPoint: mine,
                theirPoint: s.botPoint,
                win: win,
                gold: gold,
                point: pts
              };
              s.last = rec;
              if (win) {
                s.win++;
                s.season_win++;
              } else {
                s.lost++;
                s.season_lost++;
              }
              s.reg = 0;
              s.opp = null;
              g.resource += gv(SIDE[key].resKey, 5e3);
              if (p && (gold > 0 || pts > 0)) game.grantAll(p, [{
                type: 3,
                item_id: 0,
                amount: Math.max(0, gold)
              }, {
                type: 9,
                item_id: 0,
                amount: Math.max(0, pts)
              }]);
            }
            function phaseOf(g, key, p) {
              var s = g[key];
              if (!s.reg) return {
                status: PH_FREE,
                change_time: now() + 3600
              };
              var t = now();
              if (t < s.prepEnd) return {
                status: PH_PREPARE,
                change_time: s.prepEnd
              };
              if (t < s.fightEnd) {
                s.botPoint = Math.max(s.botPoint, Math.floor((t - s.prepEnd) / 4800));
                s.autoPoint = Math.max(s.autoPoint || 0, autoPointAt(t - s.prepEnd));
                return {
                  status: PH_FIGHT,
                  change_time: s.fightEnd
                };
              }
              s.botPoint = Math.max(s.botPoint, Math.floor(FIGHT_SEC / 4800));
              settle(g, key, p);
              store.save();
              return {
                status: PH_FREE,
                change_time: now() + 3600
              };
            }
            function roleAtkLimit(key, role) {
              var arr = String(Config.globalVar[SIDE[key].atk] || "1").split(",");
              return parseInt(arr[clamp(role - 1, 0, arr.length - 1)], 10) || 1;
            }
            function register(s, key) {
              var p = s.player, g = p.guild;
              if (!g) return needGuild(p);
              phaseOf(g, key, p);
              var st = g[key];
              if (st.reg) return {
                error: "Bang \u0111\xE3 tuy\xEAn chi\u1EBFn r\u1ED3i"
              };
              if (g.myRole !== ROLE_BOSS && g.myRole !== ROLE_ELDERS) return {
                error: "Ch\u1EC9 bang ch\u1EE7 v\xE0 tr\u01B0\u1EDFng l\xE3o \u0111\u01B0\u1EE3c tuy\xEAn chi\u1EBFn"
              };
              var need = gv(SIDE[key].resKey, 5e3);
              if (g.resource < need) return {
                error: "V\u1EADt t\u01B0 bang kh\xF4ng \u0111\u1EE7"
              };
              var min = gv(SIDE[key].min, 15);
              if (sizeOf(g) < min) return {
                error: "Bang c\u1EA7n t\u1ED1i thi\u1EC3u " + min + " th\xE0nh vi\xEAn"
              };
              g.resource -= need;
              var rnd = mulberry32(now());
              var oppId = 3e4 + rint(rnd, 1, 8999);
              var ref = refOf(p);
              var opp = {
                id: oppId,
                name: NAME_A[rint(rnd, 0, NAME_A.length - 1)] + " Bang",
                icon: ICONS[rint(rnd, 0, ICONS.length - 1)],
                server_id: SIDE[key].server ? rint(rnd, 2, 9) : 1,
                members: []
              };
              var cnt = Math.max(15, sizeOf(g));
              for (var i = 0; i < cnt; i++) opp.members.push(makeBot(rnd, oppId * 100 + i + 1, i === 0 ? ROLE_BOSS : i < 3 ? ROLE_ELDERS : i < 6 ? ROLE_DARK : ROLE_NORMAL, ref));
              Object.assign(st, {
                reg: 1,
                prepEnd: now() + PREPARE_SEC,
                fightEnd: now() + PREPARE_SEC + FIGHT_SEC,
                opp: opp,
                myPoint: 0,
                autoPoint: autoPointAt(0),
                botPoint: 0,
                stars: {},
                atk: {},
                gold: 0,
                pts: 0
              });
              store.save();
              return {};
            }
            H.Registration = function(s) {
              return register(s, "war");
            };
            H.CsRegistration = function(s) {
              return register(s, "cswar");
            };
            H.GroupStatus = function(s) {
              var g = s.player.guild;
              if (!g) return {
                status: 0,
                cs_status: 0
              };
              phaseOf(g, "war", s.player);
              phaseOf(g, "cswar", s.player);
              return {
                status: g.war.reg ? 1 : 0,
                cs_status: g.cswar.reg ? 1 : 0
              };
            };
            function fightStatus(s, key) {
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              return phaseOf(g, key, s.player);
            }
            H.GroupFightStatus = function(s) {
              return fightStatus(s, "war");
            };
            H.CsGroupFightStatus = function(s) {
              return fightStatus(s, "cswar");
            };
            var warMember = function warMember2(b) {
              return {
                player_id: b.player_id,
                name: b.team_name,
                icon: b.icon,
                lv: b.team_lv,
                role: b.role
              };
            };
            var warMe = function warMe2(p, g) {
              return {
                player_id: p.player.id,
                name: p.attr.team_name,
                icon: p.attr.icon,
                lv: p.attr.team_lv,
                role: g.myRole
              };
            };
            function inFight(s, key) {
              var g = s.player.guild;
              if (!g) return {
                err: needGuild(s.player)
              };
              var ph = phaseOf(g, key, s.player);
              var st = g[key];
              if (!st.reg || !st.opp) return {
                err: {
                  error: "Bang ch\u01B0a tuy\xEAn chi\u1EBFn"
                }
              };
              return {
                g: g,
                st: st,
                ph: ph
              };
            }
            function fightInfo(s, key) {
              var r = inFight(s, key);
              if (r.err) return r.err;
              var g = r.g;
              var o = {
                group: {
                  id: g.id,
                  icon: g.icon,
                  name: g.name,
                  server_id: 1
                },
                server_id: 1,
                opponent: g.bots.map(warMember).concat([warMe(s.player, g)])
              };
              if (key === "cswar") o.opponent.forEach(function(m) {
                m.server_id = 1;
              });
              return o;
            }
            H.GroupFightInfo = function(s) {
              return fightInfo(s, "war");
            };
            H.CsGroupFightInfo = function(s) {
              return fightInfo(s, "cswar");
            };
            function opponentInfo(s, key) {
              var r = inFight(s, key);
              if (r.err) return r.err;
              var st = r.st;
              var o = {
                group: {
                  id: st.opp.id,
                  icon: st.opp.icon,
                  name: st.opp.name,
                  server_id: st.opp.server_id
                },
                opponent: st.opp.members.map(warMember)
              };
              if (key === "cswar") o.opponent.forEach(function(m) {
                m.server_id = st.opp.server_id;
              });
              return o;
            }
            H.OpponentInfo = function(s) {
              return opponentInfo(s, "war");
            };
            H.CsOpponentInfo = function(s) {
              return opponentInfo(s, "cswar");
            };
            function battleInfo(s, key) {
              var r = inFight(s, key);
              if (r.err) return r.err;
              var g = r.g, st = r.st;
              var mine = g.bots.map(function(b) {
                return b.player_id;
              }).concat([s.player.player.id]);
              return {
                point: {
                  point: totalPoint(st)
                },
                targetPoint: {
                  point: st.botPoint
                },
                lineupStatus: mine.map(function(pid) {
                  return {
                    player_id: pid,
                    star: 0,
                    status: 0,
                    last_atk_time: 0
                  };
                }),
                targetLineupStatus: st.opp.members.map(function(b) {
                  return {
                    player_id: b.player_id,
                    star: st.stars[b.player_id] || 0,
                    status: 0,
                    last_atk_time: 0
                  };
                }),
                hireStatus: {}
              };
            }
            H.BattleInfo = function(s) {
              return battleInfo(s, "war");
            };
            H.CsBattleInfo = function(s) {
              return battleInfo(s, "cswar");
            };
            function fighter(s, key) {
              var r = inFight(s, key);
              if (r.err) return r.err;
              var g = r.g, st = r.st;
              return {
                fighter: {
                  role: g.myRole,
                  gold: st.gold,
                  group_point: totalPoint(st),
                  atk_count: st.atk[s.player.player.id] || 0,
                  hero_info: "",
                  hire_info: "",
                  hire_key: "",
                  hire_hero: ""
                }
              };
            }
            H.GetGroupFighter = function(s) {
              return fighter(s, "war");
            };
            H.CsGetGroupFighter = function(s) {
              return fighter(s, "cswar");
            };
            H.HireStatusInfo = function() {
              return {
                hireStatus: {}
              };
            };
            H.CsHireStatusInfo = function() {
              return {
                hireStatus: {}
              };
            };
            function lineupOf(p) {
              return p.guildLineup = p.guildLineup || {};
            }
            function parseIds(str, p) {
              return String(str || "").split(",").map(Number).filter(function(id) {
                return id > 0 && p.heroes[id];
              }).slice(0, 5);
            }
            function defaultTeam(p) {
              return Object.values(p.heroes).sort(function(a, b) {
                return b.quality - a.quality || b.lv - a.lv;
              }).slice(0, 5).map(function(h) {
                return h.hero_id;
              });
            }
            function myWarTeam(p) {
              var l = lineupOf(p);
              return (l.war && l.war.length ? l.war : defaultTeam(p)).filter(function(id) {
                return p.heroes[id];
              });
            }
            function myCsTeams(p) {
              var l = lineupOf(p);
              if (l.cs && l.cs.some(function(t) {
                return t && t.length;
              })) return l.cs.map(function(t) {
                return (t || []).filter(function(id) {
                  return p.heroes[id];
                });
              });
              var all = Object.values(p.heroes).sort(function(a, b) {
                return b.quality - a.quality || b.lv - a.lv;
              }).map(function(h) {
                return h.hero_id;
              });
              return [0, 1, 2, 3, 4].map(function(k) {
                return all.slice(k * 5, k * 5 + 5);
              });
            }
            var recs = function recs2(p, ids) {
              return JSON.stringify(ids.map(function(id) {
                return game.heroRecord(p.heroes[id]);
              }));
            };
            H.GetGroupLinuUp = function(s) {
              return {
                lineup: {
                  heros: recs(s.player, myWarTeam(s.player))
                }
              };
            };
            H.CsGetGroupLinuUp = function(s) {
              var o = {};
              myCsTeams(s.player).forEach(function(t, i) {
                o["def_heros" + (i + 1)] = t.length ? recs(s.player, t) : "";
              });
              return {
                lineup: o
              };
            };
            H.SetGroupFightLineup = function(s, _ref132) {
              var _ref133 = _slicedToArray(_ref132, 1), str = _ref133[0];
              var ids = parseIds(str, s.player);
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              lineupOf(s.player).war = ids;
              store.save();
              return {};
            };
            H.CsSetGroupFightLineup = function(s, args) {
              var teams = [0, 1, 2, 3, 4].map(function(k) {
                return parseIds(args[k], s.player);
              });
              if (!teams.some(function(t) {
                return t.length;
              })) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              lineupOf(s.player).cs = teams;
              store.save();
              return {};
            };
            function findMember(s, g, st, pid) {
              if (pid === s.player.player.id) return {
                me: true
              };
              var b = g.bots.find(function(x) {
                return x.player_id === pid;
              }) || (st && st.opp ? st.opp.members.find(function(x) {
                return x.player_id === pid;
              }) : null);
              return b ? {
                bot: b
              } : null;
            }
            H.GetHeroLineup = function(s, _ref134) {
              var _ref135 = _slicedToArray(_ref134, 2), gid = _ref135[0], pid = _ref135[1];
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              var m = findMember(s, g, g.war, Number(pid));
              if (!m) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i"
              };
              var hs = m.me ? myWarTeam(s.player).map(function(id) {
                return s.player.heroes[id];
              }) : m.bot.heroes;
              return {
                lineup: {
                  def_heros: JSON.stringify(hs.map(game.heroRecord))
                }
              };
            };
            H.CsGetHeroLineup = function(s, _ref136) {
              var _ref137 = _slicedToArray(_ref136, 3), server = _ref137[0], gid = _ref137[1], pid = _ref137[2];
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              var m = findMember(s, g, g.cswar, Number(pid));
              if (!m) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i"
              };
              var o = {};
              for (var k = 0; k < 5; k++) {
                var hs = m.me ? (myCsTeams(s.player)[k] || []).map(function(id) {
                  return s.player.heroes[id];
                }) : botTeamK(m.bot, k);
                o["def_heros" + (k + 1)] = hs.length ? JSON.stringify(hs.map(game.heroRecord)) : "";
              }
              return {
                lineup: o
              };
            };
            function safeQuality(hid, q) {
              for (var x = q; x >= 1; x--) if ((Config.heroQuality[x] || {})[hid]) return x;
              for (var _x = q + 1; _x <= 17; _x++) if ((Config.heroQuality[_x] || {})[hid]) return _x;
              return 0;
            }
            function unitOf(h) {
              var q = safeQuality(h.hero_id, h.quality);
              if (!q || !Config.hero[h.hero_id]) return null;
              var st = game.withBeasts(h, game.heroStats(h.hero_id, q, h.lv)), cfg = Config.hero[h.hero_id];
              var skills = [];
              var ids = [cfg.id, cfg.skill_id_1, cfg.skill_id_2, cfg.skill_id_3, cfg.skill_id_4, cfg.skill_id_5];
              ids.forEach(function(sid, i) {
                var c = Config.skill[sid];
                if (!c) return;
                var lv = i === 0 ? 1 : clamp(h.skills && h.skills[i - 1] || 1, 1, c.max_level || 1);
                skills.push([sid, lv]);
              });
              return {
                hero_id: h.hero_id,
                lv: h.lv,
                quality: q,
                st: st,
                speed: cfg.speed || 0,
                skills: skills,
                awake: h.has_awake ? 1 : 0
              };
            }
            function bmBytes(atk, def, result) {
              var b = [0];
              var i32 = function i322(v) {
                v = Math.max(0, Math.round(v)) % 4294967296;
                b.push(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255);
              };
              var grp = function grp2(list, base) {
                b.push(list.length);
                list.forEach(function(u, i) {
                  i32(base + i + 1);
                  i32(u.hero_id);
                  i32(u.st.hp);
                  i32(u.lv);
                  i32(u.quality);
                  i32(u.st.hp);
                  i32(u.st.atk);
                  i32(u.st.def);
                  i32(u.st.cri * 100);
                  i32(0);
                  i32(100);
                  i32(u.st.mp);
                  i32(u.st.mp_def);
                  i32(u.st.mp_cri * 100);
                  i32(300);
                  i32(0);
                  i32(u.speed);
                  i32(0);
                  i32(0);
                  b.push(u.skills.length);
                  var _iterator69 = _createForOfIteratorHelper(u.skills), _step69;
                  try {
                    for (_iterator69.s(); !(_step69 = _iterator69.n()).done; ) {
                      var _step69$value = _slicedToArray(_step69.value, 2), sid = _step69$value[0], lv = _step69$value[1];
                      i32(sid);
                      i32(lv);
                      i32(0);
                    }
                  } catch (err) {
                    _iterator69.e(err);
                  } finally {
                    _iterator69.f();
                  }
                  b.push(u.awake);
                });
              };
              grp(atk, 0);
              grp(def, 100);
              b.push(result ? 1 : 0);
              var len = b.length;
              return [len >> 8 & 255, len & 255].concat(b);
            }
            function replayJson(atkHeroes, defHeroes, result, totalDmg) {
              var atk = atkHeroes.map(unitOf).filter(Boolean), def = defHeroes.map(unitOf).filter(Boolean);
              if (!atk.length || !def.length) return null;
              var d = {};
              var w = atk.map(function(u) {
                return u.st.atk + u.st.mp + 1;
              }), ws = w.reduce(function(a, b) {
                return a + b;
              }, 0);
              atk.forEach(function(u, i) {
                d[i + 1] = Math.round(totalDmg * w[i] / ws);
              });
              def.forEach(function(u, i) {
                d[101 + i] = 0;
              });
              return JSON.stringify({
                bm: bmBytes(atk, def, result).join(","),
                result: !!result,
                d: d,
                maxframetime: 4e3,
                seed: 0
              });
            }
            function rollWin(my, foe) {
              var ratio = my / Math.max(1, foe);
              return Math.random() < clamp(1 / (1 + Math.exp(-(ratio - 1) * 6)), 0.05, 0.95);
            }
            var starsOf = function starsOf2() {
              return 5;
            };
            function dynamicPush(key, g, st, pid) {
              return [key === "cswar" ? "CsDynamicBattleInfo" : "DynamicBattleInfo", {
                pointInfo: [{
                  group_id: g.id,
                  point: totalPoint(st)
                }, {
                  group_id: st.opp.id,
                  point: st.botPoint
                }],
                status: {
                  group_id: st.opp.id,
                  player_id: pid,
                  star: st.stars[pid] || 0,
                  last_atk_time: 0
                }
              }];
            }
            function pushHistory(g, st, p, opp, win, star, fightData, isCs) {
              var h = {
                id: st.nextId++,
                atk_group_id: g.id,
                def_group_id: st.opp.id,
                atk_name: p.attr.team_name,
                def_name: opp.team_name,
                atk_lv: p.attr.team_lv,
                def_lv: opp.team_lv,
                is_atk_win: win ? 1 : 0,
                star: star,
                create_time: now(),
                fight_data: fightData
              };
              if (isCs) Object.assign(h, {
                atk_server_id: 1,
                def_server_id: st.opp.server_id,
                viewer_is_attacker: true
              });
              st.history.push(h);
              if (st.history.length > 20) st.history.shift();
            }
            function reward(p, st, stars) {
              var gold = gv("GROUP_FIGHT_PER_ATK_GOLD", 3e3) + stars * gv("GROUP_FIGHT_PER_STAR_GOLD", 1e3);
              var gp = gv("GROUP_FIGHT_PER_ATK_GROUP_POINT", 10) + stars * gv("GROUP_FIGHT_PER_STAR_GROUP_POINT", 5);
              st.gold += gold;
              st.pts = (st.pts || 0) + gp;
              return game.grantAll(p, [{
                type: 3,
                item_id: 0,
                amount: gold
              }, {
                type: 9,
                item_id: 0,
                amount: gp
              }]);
            }
            H.AfterGroupFight = function(s, _ref138) {
              var _ref139 = _slicedToArray(_ref138, 3), heroIds = _ref139[0], hireKey = _ref139[1], oppPid = _ref139[2];
              var r = inFight(s, "war");
              if (r.err) return r.err;
              var g = r.g, st = r.st, ph = r.ph, p = s.player;
              if (ph.status !== PH_FIGHT) return {
                error: "Ch\u01B0a \u0111\u1EBFn gi\u1EDD chi\u1EBFn bang"
              };
              var myId = p.player.id;
              if ((st.atk[myId] || 0) >= roleAtkLimit("war", g.myRole)) return {
                error: "\u0110\xE3 h\u1EBFt l\u01B0\u1EE3t t\u1EA5n c\xF4ng"
              };
              var opp = st.opp.members.find(function(b) {
                return b.player_id === Number(oppPid);
              });
              if (!opp) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7"
              };
              var ids = parseIds(heroIds, p);
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              var atk = ids.map(function(id) {
                return p.heroes[id];
              });
              if (hireKey) {
                var _String$split$map = String(hireKey).split("_").map(Number), _String$split$map2 = _slicedToArray(_String$split$map, 2), hp = _String$split$map2[0], hh = _String$split$map2[1];
                var bot = g.bots.find(function(b) {
                  return b.player_id === hp;
                });
                var hero = bot && bot.heroes.find(function(h) {
                  return h.hero_id === hh;
                });
                if (!hero) return {
                  error: "L\xEDnh \u0111\xE1nh thu\xEA kh\xF4ng h\u1EE3p l\u1EC7"
                };
                if (atk.length >= 5) atk.pop();
                var cost = hero.lv * 100;
                if (p.attr.gold < cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng thu\xEA l\xEDnh"
                };
                p.attr.gold -= cost;
                atk.push(hero);
              }
              var my = teamPower(atk), foe = teamPower(opp.heroes);
              var win = rollWin(my, foe);
              var stars = win ? starsOf(my, foe) : 0;
              var fightData = replayJson(atk, opp.heroes, win, my * 30);
              if (!fightData) return {
                error: "Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c tr\u1EADn \u0111\u1EA5u"
              };
              st.atk[myId] = (st.atk[myId] || 0) + 1;
              if (win) {
                st.stars[opp.player_id] = Math.max(st.stars[opp.player_id] || 0, stars);
                st.myPoint += stars;
              }
              pushHistory(g, st, p, opp, win, stars, fightData, false);
              var pushes = reward(p, st, stars);
              pushes.unshift(dynamicPush("war", g, st, opp.player_id));
              store.save();
              return {
                data: {
                  fightData: fightData,
                  useZip: false
                },
                pushes: pushes
              };
            };
            H.CsAfterGroupFight = function(s, _ref140) {
              var _ref141 = _slicedToArray(_ref140, 7), t1 = _ref141[0], t2 = _ref141[1], t3 = _ref141[2], t4 = _ref141[3], t5 = _ref141[4], serverId = _ref141[5], oppPid = _ref141[6];
              var r = inFight(s, "cswar");
              if (r.err) return r.err;
              var g = r.g, st = r.st, ph = r.ph, p = s.player;
              if (ph.status !== PH_FIGHT) return {
                error: "Ch\u01B0a \u0111\u1EBFn gi\u1EDD chi\u1EBFn bang"
              };
              var myId = p.player.id;
              if ((st.atk[myId] || 0) >= roleAtkLimit("cswar", g.myRole)) return {
                error: "\u0110\xE3 h\u1EBFt l\u01B0\u1EE3t t\u1EA5n c\xF4ng"
              };
              var opp = st.opp.members.find(function(b) {
                return b.player_id === Number(oppPid);
              });
              if (!opp) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7"
              };
              var out = {}, datas = [];
              var wins = 0;
              for (var k = 0; k < 5; k++) {
                var ids = parseIds([t1, t2, t3, t4, t5][k], p);
                if (!ids.length) return {
                  error: "\u0110\u1ED9i " + (k + 1) + " tr\u1ED1ng"
                };
                var atk = ids.map(function(id) {
                  return p.heroes[id];
                }), def = botTeamK(opp, k);
                var win2 = rollWin(teamPower(atk), teamPower(def));
                if (win2) wins++;
                var fd = replayJson(atk, def, win2, teamPower(atk) * 30);
                if (!fd) return {
                  error: "Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c tr\u1EADn \u0111\u1EA5u"
                };
                out["fightData" + (k + 1)] = fd;
                datas.push(fd);
              }
              var stars = wins;
              var win = wins >= 3;
              st.atk[myId] = (st.atk[myId] || 0) + 1;
              if (stars) {
                st.stars[opp.player_id] = Math.max(st.stars[opp.player_id] || 0, stars);
                st.myPoint += stars;
              }
              pushHistory(g, st, p, opp, win, stars, datas, true);
              var pushes = reward(p, st, stars);
              pushes.unshift(dynamicPush("cswar", g, st, opp.player_id));
              store.save();
              return {
                data: {
                  fightDatas: out,
                  useZip: false
                },
                pushes: pushes
              };
            };
            function rankList(g, key, mapRec, top) {
              var me = Object.assign({
                icon: g.icon,
                name: g.name,
                server_id: 1
              }, top ? mapRec(9999, 0, 9999, 0) : mapRec(g[key].win, g[key].lost, g[key].season_win, g[key].season_lost));
              var rnd = mulberry32(777);
              var others = TEMPLATES.map(function(t, i) {
                return Object.assign({
                  icon: t.icon,
                  name: t.name,
                  server_id: 1 + i % 3
                }, mapRec(rint(rnd, 3, 40), rint(rnd, 2, 30), rint(rnd, 3, 40), rint(rnd, 2, 30)));
              });
              return {
                groups: others.concat([me])
              };
            }
            function seasonRank(p, g) {
              if (p.guildTop1) return 1;
              var rnd = mulberry32(777);
              var others = TEMPLATES.map(function() {
                rint(rnd, 3, 40);
                rint(rnd, 2, 30);
                var sw = rint(rnd, 3, 40);
                rint(rnd, 2, 30);
                return sw;
              });
              return 1 + others.filter(function(sw) {
                return sw > g.cswar.season_win;
              }).length;
            }
            Object.defineProperty(H, "_dailyTick", {
              enumerable: false,
              value: function value(p) {
                var g = p.guild;
                if (!g) return;
                var today = dayOf(now());
                if (g.seasonDay === today) return;
                var first = !g.seasonDay;
                g.seasonDay = today;
                if (!first && (p.guildTop1 || g.cswar.season_win + g.cswar.season_lost > 0)) {
                  var rank = seasonRank(p, g);
                  var row = (Config.raw.cs_group_fight_season_rank_box || []).find(function(r) {
                    return rank >= r.rank_start && rank <= r.rank_end;
                  });
                  if (row) {
                    p.mails = p.mails || [];
                    if (!p.nextMailId) p.nextMailId = 1;
                    p.mails.push({
                      id: p.nextMailId++,
                      box_id: row.box_id,
                      has_read: 0,
                      message_type: 22,
                      params: JSON.stringify({
                        rank: rank
                      }),
                      send_name: "-1",
                      create_time: now()
                    });
                  }
                }
                g.cswar.season_win = 0;
                g.cswar.season_lost = 0;
                store.save();
              }
            });
            H.GroupRank = function(s) {
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              var o = rankList(g, "war", function(w, l) {
                return {
                  win_count: w,
                  lost_count: l
                };
              }, s.player.guildTop1);
              o.groups.sort(function(a, b) {
                return b.win_count - a.win_count;
              });
              return o;
            };
            H.CsGroupRank = function(s) {
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              var o = rankList(g, "cswar", function(w, l) {
                return {
                  cs_win_count: w,
                  cs_lost_count: l
                };
              }, s.player.guildTop1);
              o.groups.sort(function(a, b) {
                return b.cs_win_count - a.cs_win_count;
              });
              return o;
            };
            H.CsGroupSeasonRank = function(s) {
              var g = s.player.guild;
              if (!g) return needGuild(s.player);
              var o = rankList(g, "cswar", function(w, l, sw, sl) {
                return {
                  cs_season_win_count: sw,
                  cs_season_lost_count: sl
                };
              }, s.player.guildTop1);
              o.groups.sort(function(a, b) {
                return b.cs_season_win_count - a.cs_season_win_count;
              });
              return o;
            };
            var histBrief = function histBrief2(h) {
              var o = Object.assign({}, h);
              delete o.fight_data;
              return o;
            };
            H.GroupFightHistorys = function(s) {
              var g = s.player.guild;
              return {
                history: g ? g.war.history.map(histBrief) : []
              };
            };
            H.CsGroupFightHistorys = function(s) {
              var g = s.player.guild;
              return {
                history: g ? g.cswar.history.map(histBrief) : []
              };
            };
            H.GroupFightHistoryInfo = function(s, _ref142) {
              var _ref143 = _slicedToArray(_ref142, 1), id = _ref143[0];
              var g = s.player.guild;
              var h = g && g.war.history.find(function(x) {
                return x.id === Number(id);
              });
              return h ? {
                history: {
                  fight_data: h.fight_data
                }
              } : {
                error: "Kh\xF4ng c\xF3 b\u1EA3n ghi tr\u1EADn"
              };
            };
            H.CsGroupFightHistoryInfo = function(s, _ref144) {
              var _ref145 = _slicedToArray(_ref144, 2), id = _ref145[0], idx = _ref145[1];
              var g = s.player.guild;
              var h = g && g.cswar.history.find(function(x) {
                return x.id === Number(id);
              });
              var fd = h && h.fight_data[clamp(Number(idx) || 1, 1, h.fight_data.length) - 1];
              return fd ? {
                history: {
                  fight_data: fd
                }
              } : {
                error: "Kh\xF4ng c\xF3 b\u1EA3n ghi tr\u1EADn"
              };
            };
            H.CrossServerStatus = function() {
              return {
                features: [{
                  feature: "guild_war",
                  enabled: true,
                  message: ""
                }, {
                  feature: "boss",
                  enabled: true,
                  message: ""
                }, {
                  feature: "arena",
                  enabled: true,
                  message: ""
                }, {
                  feature: "dark_arena",
                  enabled: true,
                  message: ""
                }]
              };
            };
            function bossBracket(teamLv) {
              var i = 0;
              for (var k = 0; k < BOSS_LEVELS.length - 1; k++) if (teamLv >= BOSS_LEVELS[k]) i = k;
              return {
                lv: BOSS_LEVELS[i],
                max: BOSS_LEVELS[i + 1] - 1
              };
            }
            function bossBots(lv) {
              var rnd = mulberry32(lv * 97 + 5);
              var top = lv * 12e5;
              var list = [];
              for (var k = 0; k < BOSS_BOTS; k++) {
                var hid = heroPool()[rint(rnd, 0, heroPool().length - 1)];
                list.push({
                  icon: hid,
                  player_name: botName(rnd),
                  server_id: rint(rnd, 1, 9),
                  player_lv: clamp(lv + rint(rnd, 0, 25), 1, Config.maxTeamLevel),
                  group_name: TEMPLATES[rint(rnd, 0, TEMPLATES.length - 1)].name,
                  total_damage: Math.round(top * Math.pow(1 - k / (BOSS_BOTS + 5), 2) * (0.9 + rnd() * 0.2)),
                  fighter_id: 7e5 + lv * 100 + k
                });
              }
              return list.sort(function(a, b) {
                return b.total_damage - a.total_damage;
              });
            }
            function bossState(p) {
              var today = dayOf(now());
              if (!p.crossBoss) p.crossBoss = {
                day: today,
                fightCount: 0,
                jyCount: 0,
                total: 0,
                lv: bossBracket(p.attr.team_lv).lv
              };
              var c = p.crossBoss;
              if (c.day !== today) {
                if (c.total > 0) {
                  var rank = bossRankOf(c.lv, c.total);
                  var row = (Config.raw.cs_world_boss_rank_box || []).find(function(r) {
                    return r.level === c.lv && rank >= r.rank_start && rank <= r.rank_end;
                  });
                  if (row) {
                    p.mails = p.mails || [];
                    p.nextMailId = p.nextMailId || 1;
                    p.mails.push({
                      id: p.nextMailId++,
                      box_id: row.box_id,
                      has_read: 0,
                      message_type: MAIL_TYPE_CS_BOSS,
                      params: JSON.stringify({
                        rank: rank
                      }),
                      send_name: "-1",
                      create_time: now()
                    });
                  }
                }
                Object.assign(c, {
                  day: today,
                  fightCount: 0,
                  jyCount: 0,
                  total: 0,
                  lv: bossBracket(p.attr.team_lv).lv
                });
                store.save();
              }
              return c;
            }
            function bossRankOf(lv, total) {
              return bossBots(lv).filter(function(b) {
                return b.total_damage > total;
              }).length + 1;
            }
            H.CrossBossInfo = function(s) {
              var p = s.player, c = bossState(p), br = bossBracket(p.attr.team_lv);
              var all = {};
              BOSS_LEVELS.slice(0, -1).forEach(function(lv, i) {
                var t = bossBots(lv)[0];
                all["ranks_" + lv] = {
                  group_name: t.group_name,
                  icon: t.icon,
                  player_name: t.player_name,
                  rank: 1,
                  server_id: t.server_id,
                  lv: lv,
                  min_lv: lv,
                  max_lv: BOSS_LEVELS[i + 1] - 1
                };
              });
              return {
                rank: c.total > 0 ? bossRankOf(c.lv, c.total) : -1,
                total_damage: c.total > 0 ? c.total : -1,
                boss_lv: c.lv,
                min_lv: br.lv,
                max_lv: br.max,
                fightCount: c.fightCount,
                fightJingYingCount: c.jyCount,
                join_hero_ids: "",
                all_ranks: all
              };
            };
            Object.defineProperty(H, "_gmTop1", {
              enumerable: false,
              value: function value(p) {
                var c = bossState(p);
                c.total = 9e12;
                store.save();
                return bossRankOf(c.lv, c.total);
              }
            });
            H.CrossBossRank = function(s, _ref146) {
              var _ref147 = _slicedToArray(_ref146, 1), level = _ref147[0];
              var p = s.player, c = bossState(p);
              var lv = BOSS_LEVELS.includes(Number(level)) ? Number(level) : c.lv;
              var list = bossBots(lv).map(function(b) {
                return {
                  icon: b.icon,
                  player_name: b.player_name,
                  server_id: b.server_id,
                  player_lv: b.player_lv,
                  group_name: b.group_name,
                  total_damage: b.total_damage
                };
              });
              if (lv === c.lv && c.total > 0) {
                list.push({
                  icon: p.attr.icon,
                  player_name: p.attr.team_name,
                  server_id: 1,
                  player_lv: p.attr.team_lv,
                  group_name: p.guild ? p.guild.name : "",
                  total_damage: c.total
                });
                list.sort(function(a, b) {
                  return b.total_damage - a.total_damage;
                });
              }
              return {
                ranks: list.slice(0, 50)
              };
            };
            H.CrossBossFight = function(s, _ref148) {
              var _ref149 = _slicedToArray(_ref148, 3), heroIds = _ref149[0], type = _ref149[1], marker = _ref149[2];
              var p = s.player, c = bossState(p);
              type = Number(type) === 1 ? 1 : 0;
              var ids = parseIds(heroIds, p);
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              var pushes = [];
              if (type === 0) {
                if (c.fightCount >= gv("CS_BOSS_MAX_FIGHT_COUNT", 5)) return {
                  error: "H\xF4m nay h\u1EBFt l\u01B0\u1EE3t \u0111\xE1nh boss"
                };
              } else {
                var tier = (Config.goods2[20001] || []).find(function(t) {
                  return t.buy_count === c.jyCount + 1;
                });
                var nextTier = (Config.goods2[20001] || []).find(function(t) {
                  return t.buy_count === c.jyCount + 2;
                });
                if (!tier || !nextTier) return {
                  error: "H\xF4m nay h\u1EBFt l\u01B0\u1EE3t \u0111\xE1nh boss tinh anh"
                };
                var price = tier.price;
                if (p.attr.stone < price) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= price;
              }
              var wd = new Date((now() + TZ_OFFSET) * 1e3).getUTCDay();
              if (wd === 0) wd = 7;
              var npc = (Config.chapterNpc[(type ? 13e4 : 12e4) + wd * 1e3 + c.lv] || {})[15] || [];
              var boss = npc.map(function(n) {
                return {
                  hero_id: n.hero_id,
                  lv: n.hero_level,
                  quality: n.hero_quality,
                  has_awake: 0,
                  skills: [1, 1, 1, 1, 1]
                };
              });
              var atk = ids.map(function(id) {
                return p.heroes[id];
              });
              if (marker === "NRLOCAL") {
                var gear = require_gear();
                var defs = npc.map(function(n) {
                  var h = {
                    hero_id: n.hero_id,
                    lv: clamp(n.hero_level, 1, Config.maxHeroLevel),
                    exp: 0,
                    quality: safeQuality(n.hero_id, clamp(n.hero_quality, 1, 17)) || 17,
                    has_awake: 0,
                    skills: [1, 1, 1, 1, 1]
                  };
                  game.maxSkills(h);
                  gear.maxBot(h);
                  var r = game.heroRecord(h);
                  r.hp = Math.round(r.hp * (type ? 1.5 : 1));
                  return r;
                });
                if (!defs.length) return {
                  error: "Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c boss"
                };
                if (type === 0) c.fightCount++;
                else c.jyCount++;
                c.pending = {
                  type: type,
                  at: now()
                };
                pushes.push(game.attrPush(p));
                store.save();
                return {
                  data: {
                    local: 1,
                    battles: [{
                      seed: Math.floor(Math.random() * 2e9),
                      report: {
                        cmd: "CrossBossReport",
                        arg: "boss"
                      },
                      hp_timeout: false,
                      chain: false,
                      atk_heros: JSON.stringify(atk.map(game.heroRecord)),
                      def_heros: JSON.stringify(defs),
                      atk_name: p.attr.team_name,
                      atk_lv: p.attr.team_lv,
                      def_name: "Boss li\xEAn server",
                      def_lv: c.lv
                    }]
                  },
                  pushes: pushes
                };
              }
              var dmg = Math.round(teamPower(atk) * 30 * (0.85 + Math.random() * 0.3) * (type ? 1.5 : 1));
              var fightData = replayJson(atk, boss, true, dmg);
              if (!fightData) return {
                error: "Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c tr\u1EADn \u0111\u1EA5u"
              };
              if (type === 0) c.fightCount++;
              else c.jyCount++;
              c.total += dmg;
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {
                  fightData: fightData,
                  useZip: false
                },
                pushes: pushes
              };
            };
            H.CrossBossReport = function(s, _ref150) {
              var _ref151 = _slicedToArray(_ref150, 4), dmgRaw = _ref151[3];
              var p = s.player, c = bossState(p);
              if (!c.pending) return {};
              c.pending = null;
              var dmg = Math.max(0, Math.min(2e9, Math.round(Number(dmgRaw) || 0)));
              c.total += dmg;
              store.save();
              return {
                data: {
                  damage: dmg,
                  total: c.total
                }
              };
            };
            module22.exports = H;
          }
        });
        var require_limited = __commonJS2({
          "server/features/limited.js": function server_features_limitedJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var DAILY_FIGHTS = 5;
            var COOLDOWN = 600;
            var MIN_FIGHTS_FOR_REWARD = 3;
            var BUY_FIGHTS = 3;
            var BUY_MAX = 3;
            var BOT_COUNT = 100;
            var ROSTER_SIZE = 30;
            var STARTERS = [10020, 10030, 10040, 10050, 10080];
            var APPLE = 10150;
            var CHEST = 11020;
            var FRAME_TOP = 780;
            var HISTORY_MAX = 30;
            var MAIL_TYPE_SYS = 3;
            function now() {
              return game.now();
            }
            function dayNum(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            }
            function dayStr(ts) {
              var d = new Date((ts + TZ_OFFSET) * 1e3);
              return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
            }
            function revisionNow() {
              return Math.floor((now() + TZ_OFFSET) / 604800);
            }
            function mulberry32(seed) {
              return function() {
                seed |= 0;
                seed = seed + 1831565813 | 0;
                var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
                t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
                return ((t ^ t >>> 14) >>> 0) / 4294967296;
              };
            }
            function gv(name, def) {
              var r = Config.globalVar && Config.globalVar[name];
              return r !== void 0 ? Number(r) : def;
            }
            function heroPool() {
              var out = [];
              for (var id in Config.hero) {
                var ok = Config.headOk.has(Number(id));
                for (var q = 1; q <= 17 && ok; q++) if (!(Config.heroQuality[q] || {})[id]) ok = false;
                if (ok && Number(id) < 11e3) out.push(Number(id));
              }
              return out.sort(function(a, b) {
                return a - b;
              });
            }
            var CACHE = null;
            function heroPower(h) {
              var s = game.heroStats(h.hero_id, h.quality, h.lv);
              return Math.round(s.hp * 0.1 + s.atk * 0.6 + s.def * 0.3 + s.mp * 0.6 + s.mp_def * 0.3 + (s.cri + s.mp_cri) * 25);
            }
            function build(revision) {
              var rnd = mulberry32(77e5 + revision);
              var pool = heroPool().filter(function(id2) {
                return !STARTERS.includes(id2);
              });
              var roster = STARTERS.slice();
              while (roster.length < ROSTER_SIZE && pool.length) roster.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
              var bots = {};
              var order = [];
              for (var rank = 1; rank <= BOT_COUNT; rank++) {
                var t = (rank - 1) / (BOT_COUNT - 1);
                var lv = Math.max(8, Math.round(Config.maxHeroLevel * (1 - t) + 8 * t + (rnd() - 0.5) * 6));
                var quality = Math.max(1, Math.min(17, Math.round(17 * (1 - t) + t + (rnd() - 0.5) * 2)));
                var used = /* @__PURE__ */ new Set(), heroes = [];
                while (heroes.length < 5) {
                  var hid = roster[Math.floor(rnd() * roster.length)];
                  if (used.has(hid)) continue;
                  used.add(hid);
                  var hl = Math.max(1, Math.min(Config.maxHeroLevel, lv + Math.round((rnd() - 0.5) * 4)));
                  var sk = Math.max(1, Math.min(hl, 100));
                  var bh = {
                    hero_id: hid,
                    lv: hl,
                    exp: 0,
                    quality: quality,
                    has_awake: quality >= 9 ? 1 : 0,
                    skills: [sk, sk, sk, sk, sk]
                  };
                  require_botscale().scaleBot(bh, t);
                  heroes.push(bh);
                }
                var id = -(1e3 + rank);
                bots[id] = {
                  fighter_id: id,
                  player_name: "Gi\u1EDBi H\u1EA1n " + rank,
                  icon: heroes[0].hero_id,
                  player_lv: require_botscale().teamLv(Math.max(10, Math.min(Config.maxTeamLevel, Math.round(lv * 0.9 + 10)))),
                  wins: Math.round((BOT_COUNT - rank) * (1 + rnd() * 2)),
                  heroes: heroes,
                  fight_value: heroes.reduce(function(s, h) {
                    return s + heroPower(h);
                  }, 0)
                };
                order.push(id);
              }
              return {
                revision: revision,
                roster: roster,
                bots: bots,
                order: order
              };
            }
            function cache() {
              var rev = revisionNow();
              var dn = require_botscale().version();
              if (!CACHE || CACHE.revision !== rev || CACHE.day !== dn) {
                CACHE = build(rev);
                CACHE.day = dn;
              }
              return CACHE;
            }
            function ranking() {
              var c = cache();
              var r = store.db.ranking;
              if (!r.limited || r.limited.revision !== c.revision) r.limited = {
                revision: c.revision,
                list: c.order.slice()
              };
              return r.limited.list;
            }
            function stateOf(p) {
              var c = cache(), list = ranking();
              var t = now(), today = dayNum(t);
              if (!p.limited) p.limited = {
                revision: c.revision,
                attack: [],
                defense: [],
                day: today,
                fightCount: 0,
                lastFightTime: 0,
                buyCount: 0,
                history: [],
                nextHistoryId: 1,
                lastRewardDay: today,
                wins: 0
              };
              var st = p.limited;
              if (st.revision !== c.revision) Object.assign(st, {
                revision: c.revision,
                attack: [],
                defense: [],
                history: [],
                wins: 0
              });
              var key = "p:" + p.player.id;
              if (!list.includes(key)) list.push(key);
              if (st.day !== today) {
                if (st.fightCount >= MIN_FIGHTS_FOR_REWARD && st.lastRewardDay !== today) sendDailyReward(p, list.indexOf(key) + 1);
                Object.assign(st, {
                  day: today,
                  fightCount: 0,
                  lastFightTime: 0,
                  buyCount: 0,
                  lastRewardDay: today
                });
                store.save();
              }
              return st;
            }
            function rewardFor(rank) {
              if (rank === 1) return {
                apples: 1e3,
                chests: 10,
                frame: true
              };
              if (rank <= 3) return {
                apples: 700,
                chests: 7,
                frame: false
              };
              if (rank <= 10) return {
                apples: 400,
                chests: 4,
                frame: false
              };
              if (rank <= 50) return {
                apples: 200,
                chests: 2,
                frame: false
              };
              return {
                apples: 100,
                chests: 1,
                frame: false
              };
            }
            function sendDailyReward(p, rank) {
              var r = rewardFor(rank);
              var items = [{
                type: 1,
                item_id: APPLE,
                amount: r.apples
              }];
              if (Config.item[CHEST]) items.push({
                type: 1,
                item_id: CHEST,
                amount: r.chests
              });
              if (r.frame && Config.item[FRAME_TOP]) items.push({
                type: 1,
                item_id: FRAME_TOP,
                amount: 1
              });
              p.mails = p.mails || [];
              if (!p.nextMailId) p.nextMailId = 1;
              p.mails.push({
                id: p.nextMailId++,
                box_id: 0,
                has_read: 0,
                message_type: MAIL_TYPE_SYS,
                send_name: "-1",
                create_time: now(),
                params: JSON.stringify({
                  intro: "Th\u01B0\u1EDFng \u0110\u1EA5u Tr\u01B0\u1EDDng Gi\u1EDBi H\u1EA1n h\xF4m qua \u2014 h\u1EA1ng " + rank,
                  items: items
                })
              });
            }
            function heroRec(h) {
              return game.heroRecord(h);
            }
            function heroJson(list) {
              return JSON.stringify(list.map(heroRec));
            }
            function lineupRows(p, ids) {
              return ids.filter(function(id) {
                return p.heroes[id];
              }).map(function(id) {
                return {
                  hero_id: id,
                  id: id,
                  lv: p.heroes[id].lv,
                  quality: p.heroes[id].quality
                };
              });
            }
            function teamHeroes(p, side) {
              var c = cache(), st = stateOf(p);
              var ids = (st[side] || []).filter(function(id) {
                return p.heroes[id] && c.roster.includes(id);
              });
              if (!ids.length && side === "defense") ids = (st.attack || []).filter(function(id) {
                return p.heroes[id] && c.roster.includes(id);
              });
              if (!ids.length) ids = Object.keys(p.heroes).map(Number).filter(function(id) {
                return c.roster.includes(id);
              }).sort(function(a, b) {
                return heroPower({
                  hero_id: b,
                  quality: p.heroes[b].quality,
                  lv: p.heroes[b].lv
                }) - heroPower({
                  hero_id: a,
                  quality: p.heroes[a].quality,
                  lv: p.heroes[a].lv
                });
              }).slice(0, 5);
              return ids.map(function(id) {
                return p.heroes[id];
              });
            }
            function power(list) {
              return list.reduce(function(s, h) {
                return s + heroPower(h);
              }, 0);
            }
            function info(p) {
              var c = cache(), st = stateOf(p), t = now();
              var rank = ranking().indexOf("p:" + p.player.id) + 1;
              var buyAvailable = st.buyCount < BUY_MAX;
              var def = teamHeroes(p, "defense"), atk = teamHeroes(p, "attack");
              return {
                day: dayStr(t),
                revision: c.revision,
                rank: rank,
                fightCount: st.fightCount,
                dailyFights: DAILY_FIGHTS,
                lastFightTime: st.lastFightTime,
                cooldown: COOLDOWN,
                clearCooldownCost: gv("ARENA_CD_COST_STONE", 50),
                buyCount: st.buyCount,
                buyFights: BUY_FIGHTS,
                buyPrice: 100 * (st.buyCount + 1),
                buyAvailable: buyAvailable,
                heroIds: c.roster,
                heroes: c.roster.map(function(id) {
                  return {
                    id: id,
                    name: String((Config.hero[id] || {}).name || id).trim(),
                    owned: !!p.heroes[id]
                  };
                }),
                attack: lineupRows(p, atk.map(function(h) {
                  return h.hero_id;
                })),
                defense: lineupRows(p, def.map(function(h) {
                  return h.hero_id;
                })),
                defensePower: power(def),
                // thời gian sang kỳ mới (giây), client không đọc nhưng để dễ gỡ lỗi
                revisionEnds: (c.revision + 1) * 604800 - TZ_OFFSET
              };
            }
            function stale(day, revision) {
              var c = cache();
              return String(day) !== dayStr(now()) || Number(revision) !== c.revision;
            }
            var STALE = {
              error: "Danh s\xE1ch t\u01B0\u1EDBng \u0111\xE3 \u0111\u1ED5i. H\xE3y t\u1EA3i l\u1EA1i."
            };
            function foeRecord(p, key, rank) {
              var c = cache();
              if (typeof key === "number") {
                var b = c.bots[key];
                if (!b) return null;
                return {
                  rank: rank,
                  fighter_id: b.fighter_id,
                  player_id: b.fighter_id,
                  player_name: b.player_name,
                  player_lv: b.player_lv,
                  icon: b.icon,
                  fight_value: b.fight_value,
                  win_count: b.wins,
                  wins: b.wins,
                  server_id: 1,
                  def_heros: heroJson(b.heroes),
                  atk_heros: heroJson(b.heroes)
                };
              }
              var id = Number(String(key).slice(2));
              var o = store.db.players[id];
              if (!o) return null;
              var heroes = teamHeroes(o, "defense");
              return {
                rank: rank,
                fighter_id: id,
                player_id: id,
                player_name: o.attr.team_name,
                player_lv: o.attr.team_lv,
                icon: o.attr.icon,
                fight_value: power(heroes),
                win_count: o.limited && o.limited.wins || 0,
                wins: o.limited && o.limited.wins || 0,
                server_id: 1,
                def_heros: heroJson(heroes),
                atk_heros: heroJson(heroes)
              };
            }
            function foeByFighterId(p, fighterId) {
              var id = Number(fighterId);
              var list = ranking();
              var key = id < 0 ? id : "p:" + id;
              var rank = list.indexOf(key) + 1;
              if (!rank || key === "p:" + p.player.id) return null;
              var rec = foeRecord(p, key, rank);
              if (!rec) return null;
              rec.key = key;
              rec.rank = rank;
              rec.heroes = typeof key === "number" ? cache().bots[key].heroes : teamHeroes(store.db.players[id], "defense");
              return rec;
            }
            var H = {};
            H.LimitedArenaInfo = function(s) {
              var d = info(s.player);
              store.save();
              return d;
            };
            H.LimitedArenaOpponents = function(s) {
              var p = s.player, c = cache(), list = ranking();
              var st = stateOf(p), my = list.indexOf("p:" + p.player.id) + 1;
              var picks = [];
              for (var _i29 = 0, _arr8 = [1, 3, 6, 10, 15, 21]; _i29 < _arr8.length; _i29++) {
                var d = _arr8[_i29];
                var r = my - d;
                if (r >= 1 && picks.length < 3) picks.push(r);
              }
              for (var _r11 = my + 1; picks.length < 3 && _r11 <= list.length; _r11++) picks.push(_r11);
              var fighters = [];
              var _iterator70 = _createForOfIteratorHelper(picks.sort(function(a, b) {
                return a - b;
              })), _step70;
              try {
                for (_iterator70.s(); !(_step70 = _iterator70.n()).done; ) {
                  var _r12 = _step70.value;
                  var rec = foeRecord(p, list[_r12 - 1], _r12);
                  if (rec) fighters.push(rec);
                }
              } catch (err) {
                _iterator70.e(err);
              } finally {
                _iterator70.f();
              }
              return {
                day: dayStr(now()),
                revision: c.revision,
                fighters: fighters
              };
            };
            H.LimitedArenaLineup = function(s, _ref152) {
              var _ref153 = _slicedToArray(_ref152, 4), side = _ref153[0], idsStr = _ref153[1], day = _ref153[2], revision = _ref153[3];
              var p = s.player, c = cache();
              stateOf(p);
              if (stale(day, revision)) return STALE;
              if (side !== "attack" && side !== "defense") return {
                error: "Lo\u1EA1i \u0111\u1ED9i h\xECnh kh\xF4ng h\u1EE3p l\u1EC7"
              };
              var ids = String(idsStr || "").split(",").map(Number).filter(function(id2) {
                return id2 > 0;
              });
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              if (ids.length > 5) return {
                error: "T\u1ED1i \u0111a 5 t\u01B0\u1EDBng"
              };
              var _iterator71 = _createForOfIteratorHelper(ids), _step71;
              try {
                for (_iterator71.s(); !(_step71 = _iterator71.n()).done; ) {
                  var id = _step71.value;
                  if (!p.heroes[id]) return {
                    error: "B\u1EA1n ch\u01B0a c\xF3 t\u01B0\u1EDBng " + id
                  };
                  if (!c.roster.includes(id)) return {
                    error: "T\u01B0\u1EDBng " + id + " \u0111ang b\u1ECB c\u1EA5m"
                  };
                }
              } catch (err) {
                _iterator71.e(err);
              } finally {
                _iterator71.f();
              }
              p.limited[side] = ids;
              store.save();
              return info(p);
            };
            function canFight(p, st) {
              if (p.god) return null;
              var left = DAILY_FIGHTS + st.buyCount * BUY_FIGHTS - st.fightCount;
              if (left <= 0) return "H\xF4m nay \u0111\xE3 h\u1EBFt l\u01B0\u1EE3t khi\xEAu chi\u1EBFn";
              if (st.lastFightTime && now() - st.lastFightTime < COOLDOWN) return "\u0110ang trong th\u1EDDi gian ch\u1EDD gi\u1EEFa 2 tr\u1EADn";
              return null;
            }
            function rollWin(myFv, foeFv) {
              var ratio = myFv / Math.max(1, foeFv);
              return Math.random() < Math.max(0.05, Math.min(0.95, 1 / (1 + Math.exp(-(ratio - 1) * 6))));
            }
            function addHistory(p, st, foe, isWin, newRank, atkHeroes) {
              var t = now();
              var team = function team2(list) {
                return list.map(function(h) {
                  return {
                    hero_id: h.hero_id,
                    lv: h.lv
                  };
                });
              };
              st.history.unshift({
                id: st.nextHistoryId++,
                defender: foe.fighter_id,
                day: dayStr(t),
                time: t,
                result: {
                  isWin: isWin ? 1 : 0,
                  newRank: newRank,
                  match: {
                    attack: {
                      name: p.attr.team_name,
                      level: p.attr.team_lv,
                      team: team(atkHeroes)
                    },
                    defense: {
                      name: foe.player_name,
                      level: foe.player_lv,
                      team: team(foe.heroes)
                    }
                  }
                }
              });
              if (st.history.length > HISTORY_MAX) st.history.length = HISTORY_MAX;
            }
            function settle(p, foeKeyId, isWin) {
              var st = stateOf(p), list = ranking();
              var foe = foeByFighterId(p, foeKeyId);
              if (!foe) return null;
              var myKey = "p:" + p.player.id, oldRank = list.indexOf(myKey) + 1;
              var newRank = oldRank;
              if (isWin) {
                if (foe.rank >= 1 && foe.rank < oldRank) {
                  list[foe.rank - 1] = myKey;
                  list[oldRank - 1] = foe.key;
                  newRank = foe.rank;
                }
                st.wins += 1;
              }
              var climb = oldRank - newRank;
              var gold = isWin ? 2e3 + climb * 100 : 500;
              var pt = isWin ? 20 + Math.min(30, climb) : 5;
              var pushes = game.grantAll(p, [{
                type: 3,
                item_id: 0,
                amount: gold
              }, {
                type: 6,
                item_id: 0,
                amount: pt
              }]);
              addHistory(p, st, foe, isWin, newRank, teamHeroes(p, "attack"));
              store.save();
              return {
                newRank: newRank,
                gold: gold,
                pt: pt,
                pushes: pushes
              };
            }
            H.LimitedArenaFight = function(s, _ref154) {
              var _ref155 = _slicedToArray(_ref154, 4), foeId = _ref155[0], day = _ref155[1], revision = _ref155[2], marker = _ref155[3];
              var p = s.player, st = stateOf(p);
              if (stale(day, revision)) return STALE;
              var foe = foeByFighterId(p, foeId);
              if (!foe) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7"
              };
              var bad = canFight(p, st);
              if (bad) return {
                error: bad
              };
              var atk = teamHeroes(p, "attack");
              if (!atk.length) return {
                error: "Ch\u01B0a c\xF3 \u0111\u1ED9i h\xECnh t\u1EA5n c\xF4ng h\u1EE3p l\u1EC7"
              };
              if (marker !== "NRLOCAL") {
                var isWin = rollWin(power(atk), foe.fight_value);
                if (!p.god) {
                  st.fightCount += 1;
                  st.lastFightTime = now();
                }
                var r = settle(p, foe.fighter_id, isWin);
                return {
                  data: {
                    isWin: isWin ? 1 : 0,
                    newRank: r.newRank,
                    seed: 0,
                    reward: {
                      gold: r.gold,
                      arena_point: r.pt
                    }
                  },
                  pushes: r.pushes
                };
              }
              if (!p.god) {
                st.fightCount += 1;
                st.lastFightTime = now();
              }
              st.pending = {
                foeId: foe.fighter_id,
                at: now()
              };
              store.save();
              return {
                local: 1,
                need: 1,
                battles: [{
                  seed: Math.floor(Math.random() * 2e9),
                  report: {
                    cmd: "LimitedArenaReport",
                    arg: String(foe.fighter_id)
                  },
                  hp_timeout: true,
                  atk_heros: heroJson(atk),
                  def_heros: heroJson(foe.heroes),
                  atk_name: p.attr.team_name,
                  atk_lv: p.attr.team_lv,
                  def_name: foe.player_name,
                  def_lv: foe.player_lv
                }]
              };
            };
            H.LimitedArenaReport = function(s, _ref156) {
              var _ref157 = _slicedToArray(_ref156, 2), arg = _ref157[0], isWinRaw = _ref157[1];
              var p = s.player, st = stateOf(p), pend = st.pending;
              if (!pend || String(pend.foeId) !== String(arg)) return {};
              st.pending = null;
              var r = settle(p, pend.foeId, Number(isWinRaw) === 1);
              if (!r) return {};
              return {
                data: {
                  isWin: Number(isWinRaw) === 1 ? 1 : 0,
                  newRank: r.newRank
                },
                pushes: r.pushes
              };
            };
            H.LimitedArenaRank = function(s) {
              var p = s.player, c = cache(), list = ranking();
              stateOf(p);
              var ranks = [];
              for (var r = 1; r <= Math.min(50, list.length); r++) {
                var rec = foeRecord(p, list[r - 1], r);
                if (rec) ranks.push(rec);
              }
              var my = list.indexOf("p:" + p.player.id) + 1;
              if (my > 50) {
                var _rec2 = foeRecord(p, list[my - 1], my);
                if (_rec2) ranks.push(_rec2);
              }
              return {
                day: dayStr(now()),
                revision: c.revision,
                ranks: ranks
              };
            };
            H.LimitedArenaHistory = function(s, _ref158) {
              var _ref159 = _slicedToArray(_ref158, 1), mode = _ref159[0];
              var st = stateOf(s.player);
              if (mode === "replay_v1") return {
                error: "Tr\u1EADn n\xE0y kh\xF4ng c\xF3 video (b\u1EA3n local ch\u1EC9 t\xEDnh k\u1EBFt qu\u1EA3)"
              };
              return {
                history: st.history
              };
            };
            H.LimitedArenaClearCD = function(s, _ref160) {
              var _ref161 = _slicedToArray(_ref160, 2), day = _ref161[0], revision = _ref161[1];
              var p = s.player, st = stateOf(p);
              if (stale(day, revision)) return STALE;
              var cost = gv("ARENA_CD_COST_STONE", 50);
              if (!p.god) {
                if (p.attr.stone < cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= cost;
              }
              st.lastFightTime = 0;
              store.save();
              return {
                data: info(p),
                pushes: [game.attrPush(p)]
              };
            };
            H.LimitedArenaBuyFights = function(s, _ref162) {
              var _ref163 = _slicedToArray(_ref162, 3), day = _ref163[0], revision = _ref163[1], buyCount = _ref163[2];
              var p = s.player, st = stateOf(p);
              if (stale(day, revision)) return STALE;
              if (Number(buyCount) !== st.buyCount) return {
                error: "D\u1EEF li\u1EC7u \u0111\xE3 \u0111\u1ED5i. H\xE3y t\u1EA3i l\u1EA1i."
              };
              if (st.buyCount >= BUY_MAX) return {
                error: "H\u1EBFt l\u01B0\u1EE3t mua h\xF4m nay"
              };
              var price = 100 * (st.buyCount + 1);
              if (!p.god) {
                if (p.attr.stone < price) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= price;
              }
              st.buyCount += 1;
              store.save();
              return {
                data: info(p),
                pushes: [game.attrPush(p)]
              };
            };
            Object.defineProperty(H, "_gmSetRank", {
              enumerable: false,
              value: function value(p, rank) {
                stateOf(p);
                var list = ranking(), key = "p:" + p.player.id;
                list.splice(list.indexOf(key), 1);
                list.splice(Math.max(0, Math.min(list.length, rank - 1)), 0, key);
                store.save();
                return list.indexOf(key) + 1;
              }
            });
            module22.exports = H;
          }
        });
        var require_misc = __commonJS2({
          "server/features/misc.js": function server_features_miscJs(exports3, module22) {
            init_define_process_env();
            var __dirname = "/nr/server/features";
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var fs = require_fs();
            var path = require_path_browserify();
            var H = {};
            var CODE_FILE = path.join(__dirname, "..", "..", "data", "giftcodes.json");
            function loadCodes() {
              try {
                return JSON.parse(fs.readFileSync(CODE_FILE, "utf8"));
              } catch (e) {
                return {};
              }
            }
            H.UseGiftBagCode = function(s, _ref164) {
              var _ref165 = _slicedToArray(_ref164, 1), code = _ref165[0];
              var p = s.player;
              var codes = loadCodes();
              var key = String(code || "").trim().toUpperCase();
              var c = codes[key];
              if (!c) return {
                error: "M\xE3 kh\xF4ng \u0111\xFAng ho\u1EB7c \u0111\xE3 h\u1EBFt h\u1EA1n"
              };
              p.giftCodes = p.giftCodes || {};
              if (c.once !== false && p.giftCodes[key]) return {
                error: "M\xE3 n\xE0y \u0111\xE3 d\xF9ng r\u1ED3i"
              };
              if (c.expires && Date.now() / 1e3 > c.expires) return {
                error: "M\xE3 \u0111\xE3 h\u1EBFt h\u1EA1n"
              };
              p.giftCodes[key] = game.now();
              if (c.action === "god") {
                game.maxOut(p);
                require_ninja().fillBag(p);
                store.save();
                return {
                  data: {
                    items: []
                  },
                  pushes: [game.attrPush(p)]
                };
              }
              var pushes = game.grantAll(p, c.items || []);
              store.save();
              return {
                data: {
                  items: c.items || []
                },
                pushes: pushes
              };
            };
            function blacks(p) {
              return p.blacks = p.blacks || [];
            }
            H.BlackList = function(s) {
              return {
                blacks: blacks(s.player)
              };
            };
            H.AddBlack = function(s, _ref166) {
              var _ref167 = _slicedToArray(_ref166, 4), targetId = _ref167[0], icon = _ref167[1], lv = _ref167[2], name = _ref167[3];
              var list = blacks(s.player);
              targetId = Number(targetId);
              if (!list.find(function(b) {
                return b.target_id === targetId;
              })) list.push({
                target_id: targetId,
                icon: Number(icon) || 0,
                lv: Number(lv) || 1,
                name: String(name || "")
              });
              store.save();
              return {
                blacks: list
              };
            };
            H.RemoveFromBlack = function(s, _ref168) {
              var _ref169 = _slicedToArray(_ref168, 1), targetId = _ref169[0];
              s.player.blacks = blacks(s.player).filter(function(b) {
                return b.target_id !== Number(targetId);
              });
              store.save();
              return {
                blacks: s.player.blacks
              };
            };
            H.SendLatern = function(s, _ref170) {
              var _ref171 = _slicedToArray(_ref170, 1), content = _ref171[0];
              var p = s.player;
              var lantern = {
                type: 1,
                params: [p.attr.team_name, String(content || "").slice(0, 120), p.player.id],
                time: game.now()
              };
              store.db.lanterns = (store.db.lanterns || []).slice(-20);
              store.db.lanterns.push(lantern);
              store.save();
              var _iterator72 = _createForOfIteratorHelper(require_entry().sessions || []), _step72;
              try {
                for (_iterator72.s(); !(_step72 = _iterator72.n()).done; ) {
                  var o = _step72.value;
                  o.push("Lantern", {
                    lantern: lantern
                  });
                }
              } catch (err) {
                _iterator72.e(err);
              } finally {
                _iterator72.f();
              }
              return {};
            };
            H.LanternInfo = function() {
              return {
                lanterns: (store.db.lanterns || []).slice(-10)
              };
            };
            H.Hero2Soul = function(s, _ref172) {
              var _ref173 = _slicedToArray(_ref172, 1), heroId = _ref173[0];
              return {
                heroId: Number(heroId) || 0
              };
            };
            H.AbandonBattle = function(s, _ref174) {
              var _ref175 = _slicedToArray(_ref174, 1), nonce = _ref175[0];
              if (typeof nonce !== "string" || !/^quit-[A-Za-z0-9._-]+$/.test(nonce)) return {
                error: "M\xE3 b\u1ECF tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              var keys = Object.keys(s.fights || {});
              if (!keys.length) return {
                error: "Kh\xF4ng c\xF3 tr\u1EADn \u0111ang ch\u1EDD"
              };
              delete s.fights[keys[keys.length - 1]];
              return {};
            };
            H.RinNoelAvatarInfo = function(s) {
              return {
                unlocked: !!(s.player.xmas && s.player.xmas.skins && s.player.xmas.skins.rin_christmas)
              };
            };
            H.GiftCodeList = function() {
              return {
                text: Object.keys(loadCodes()).join("\n")
              };
            };
            H.HeroResetInfo = function(s, _ref176) {
              var _ref177 = _slicedToArray(_ref176, 1), heroId = _ref177[0];
              return {
                refund: s.player.heroes[Number(heroId)] ? {} : {}
              };
            };
            H.HeroReset = function(s, _ref178) {
              var _ref179 = _slicedToArray(_ref178, 1), heroId = _ref179[0];
              var id = Number(heroId), p = s.player;
              if (!p.heroes[id] || !Config.hero[id]) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              delete p.heroes[id];
              var h = game.newHero(p, id);
              store.save();
              return {
                data: {},
                pushes: [["Hero", {
                  hero: game.heroRecord(h)
                }]]
              };
            };
            H.QuickLevelUp = function(s, _ref180) {
              var _ref181 = _slicedToArray(_ref180, 1), heroId = _ref181[0];
              var p = s.player, h = p.heroes[Number(heroId)];
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              var cap = game.heroLevelCap(h);
              var level = h.lv, exp = h.exp, need = 0;
              while (level < cap) {
                var row = Config.heroLevel[level];
                if (!row || !row.upg_exp || !Config.heroLevel[level + 1]) break;
                need += row.upg_exp - exp;
                exp = 0;
                level += 1;
              }
              if (!need) return {
                error: "hero already at cap"
              };
              var books = Config.raw.item.filter(function(it2) {
                return it2.item_type === 1 && it2.add_exp > 0;
              }).sort(function(a, b) {
                return a.add_exp - b.add_exp;
              });
              var plan = [];
              var _iterator73 = _createForOfIteratorHelper(books), _step73;
              try {
                for (_iterator73.s(); !(_step73 = _iterator73.n()).done; ) {
                  var _it = _step73.value;
                  if (need <= 0) break;
                  var _use = Math.min(p.items[_it.id] || 0, Math.ceil(need / _it.add_exp));
                  if (!_use) continue;
                  plan.push({
                    it: _it,
                    use: _use
                  });
                  need -= _it.add_exp * _use;
                }
              } catch (err) {
                _iterator73.e(err);
              } finally {
                _iterator73.f();
              }
              if (need > 0) return {
                error: "not enough exp books"
              };
              var pushes = [];
              var gain = 0;
              for (var _i30 = 0, _plan = plan; _i30 < _plan.length; _i30++) {
                var _plan$_i = _plan[_i30], it = _plan$_i.it, use = _plan$_i.use;
                p.items[it.id] -= use;
                gain += it.add_exp * use;
                pushes.push(["Item", {
                  item: {
                    item_id: it.id,
                    amount: p.items[it.id] || 0
                  }
                }]);
              }
              game.addHeroExp(h, gain);
              store.save();
              pushes.push(["Hero", {
                hero: game.heroRecord(h)
              }]);
              return {
                data: {},
                pushes: pushes
              };
            };
            H.SkinInfo = function(s) {
              return {
                own: [],
                wear: Object.fromEntries(Object.values(s.player.heroes || {}).filter(function(h) {
                  return h.skin;
                }).map(function(h) {
                  return [h.hero_id, h.skin];
                }))
              };
            };
            H.SkinWear = function(s, _ref182) {
              var _ref183 = _slicedToArray(_ref182, 2), heroId = _ref183[0], skinId = _ref183[1];
              var h = s.player.heroes[Number(heroId)];
              if (!h || String(skinId) !== "0" && String(skinId) !== "default") return {
                error: "Ch\u01B0a m\u1EDF kho\xE1 Skin"
              };
              h.skin = "default";
              store.save();
              return {
                data: {
                  own: [],
                  wear: _defineProperty({}, h.hero_id, "default")
                },
                pushes: [["Hero", {
                  hero: game.heroRecord(h)
                }]]
              };
            };
            H.Skins = function(s) {
              return H.SkinInfo(s);
            };
            H.TopRechargeInfo = function() {
              return {
                active: 1,
                from: 0,
                to: 0,
                end: 0,
                day: 0,
                settles: [],
                daily: [],
                weekly: [],
                daily_top: 5
              };
            };
            H.XmasBoxInfo = function() {
              return {
                active: 0,
                from: 0,
                to: 0,
                turns: 0,
                tasks: [],
                pool: []
              };
            };
            H.XmasBoxOpen = function() {
              return {
                info: {}
              };
            };
            H.XmasBoxTask = function() {
              return {
                info: H.XmasBoxInfo()
              };
            };
            H.XmasBoxTrade = function() {
              return {
                info: H.XmasBoxInfo(),
                piece: 0
              };
            };
            H.XmasBoxSkin = function() {
              return {
                info: H.XmasBoxInfo()
              };
            };
            H.SetGroupFightStatus = function() {
              return {};
            };
            H.SetCsGroupFightStatus = function() {
              return {};
            };
            H.GMSendCrossGroupFightSeasonRankAward = function() {
              return {};
            };
            H.LsvChatHistory = function() {
              return {
                messages: []
              };
            };
            H.LsvChatSend = function() {
              return {};
            };
            H.LsvChatReplay = function() {
              return {
                data: {}
              };
            };
            module22.exports = H;
          }
        });
        var require_quest = __commonJS2({
          "server/features/quest.js": function server_features_questJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var eventsFeature = require_events();
            var TZ_OFFSET = 25200;
            function dayIndex(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            }
            function hourVN(ts) {
              return Math.floor((ts + TZ_OFFSET) % 86400 / 3600);
            }
            function gv(k, def) {
              var v = Config.globalVar[k];
              return v === void 0 ? def : Number(v);
            }
            function clamp(x, a, b) {
              return Math.max(a, Math.min(b, x));
            }
            function parseIds(str) {
              return String(str || "").split(",").map(function(x) {
                return Number(x);
              }).filter(function(x) {
                return x > 0;
              });
            }
            function heroName(id) {
              var h = Config.hero[id];
              return h ? String(h.name).trim() : String(id);
            }
            function questOf(p) {
              if (!p.quest) p.quest = {};
              return p.quest;
            }
            var NINJA_NPC = {};
            var _iterator74 = _createForOfIteratorHelper(Config.raw.ninja_npc || []), _step74;
            try {
              for (_iterator74.s(); !(_step74 = _iterator74.n()).done; ) {
                var r = _step74.value;
                (NINJA_NPC[r.wave] = NINJA_NPC[r.wave] || {})[r.difficult] = r;
              }
            } catch (err) {
              _iterator74.e(err);
            } finally {
              _iterator74.f();
            }
            var CHAPTER_BOX = {};
            var _iterator75 = _createForOfIteratorHelper(Config.raw.chapter_box || []), _step75;
            try {
              for (_iterator75.s(); !(_step75 = _iterator75.n()).done; ) {
                var _r13 = _step75.value;
                if (_r13.box_id) (CHAPTER_BOX[_r13.chapter_id] = CHAPTER_BOX[_r13.chapter_id] || []).push(_r13);
              }
            } catch (err) {
              _iterator75.e(err);
            } finally {
              _iterator75.f();
            }
            var TASK = {};
            var _iterator76 = _createForOfIteratorHelper(Config.raw.task || []), _step76;
            try {
              for (_iterator76.s(); !(_step76 = _iterator76.n()).done; ) {
                var _r14 = _step76.value;
                TASK[_r14.id] = _r14;
              }
            } catch (err) {
              _iterator76.e(err);
            } finally {
              _iterator76.f();
            }
            var TASK_POOL = (Config.raw.task || []).filter(function(t) {
              return t.weight > 0;
            });
            var DAILY_TASK = {};
            var _iterator77 = _createForOfIteratorHelper(Config.raw.daily_task || []), _step77;
            try {
              for (_iterator77.s(); !(_step77 = _iterator77.n()).done; ) {
                var _r15 = _step77.value;
                DAILY_TASK[_r15.task_type] = _r15;
              }
            } catch (err) {
              _iterator77.e(err);
            } finally {
              _iterator77.f();
            }
            var ACHIEVEMENT = {};
            var _iterator78 = _createForOfIteratorHelper(Config.raw.achievement || []), _step78;
            try {
              for (_iterator78.s(); !(_step78 = _iterator78.n()).done; ) {
                var _r16 = _step78.value;
                ACHIEVEMENT[_r16.id] = _r16;
              }
            } catch (err) {
              _iterator78.e(err);
            } finally {
              _iterator78.f();
            }
            var SCHOOL = {};
            var _iterator79 = _createForOfIteratorHelper(Config.raw.school || []), _step79;
            try {
              for (_iterator79.s(); !(_step79 = _iterator79.n()).done; ) {
                var _r17 = _step79.value;
                SCHOOL[_r17.id] = _r17;
              }
            } catch (err) {
              _iterator79.e(err);
            } finally {
              _iterator79.f();
            }
            var EQUIP_LEVEL = {};
            var _iterator80 = _createForOfIteratorHelper(Config.raw.equip_level || []), _step80;
            try {
              for (_iterator80.s(); !(_step80 = _iterator80.n()).done; ) {
                var _r18 = _step80.value;
                (EQUIP_LEVEL[_r18.lv] = EQUIP_LEVEL[_r18.lv] || {})[_r18.quality] = _r18;
              }
            } catch (err) {
              _iterator80.e(err);
            } finally {
              _iterator80.f();
            }
            var NINJA_WAVES = 15;
            var NINJA_CHAPTER_BASE = 6e4;
            var TASK_PER_DAY = 10;
            var BOXDROP_TO_GRANT = {
              1: 1,
              2: 2,
              4: 3,
              5: 4,
              6: 1,
              7: 1,
              8: 8,
              9: 6,
              10: 5
            };
            var TASKREWARD_TO_GRANT = {
              1: 1,
              2: 2,
              3: 10,
              4: 3,
              5: 4,
              6: 1,
              7: 1,
              8: 5,
              9: 9
            };
            function isSecretEquip(id) {
              var e = Config.equip[id];
              return !!e && e.type !== 1;
            }
            function newSecret(p, equipId) {
              p.secrets = p.secrets || [];
              p.nextSecretId = p.nextSecretId || 1;
              var sec = {
                id: p.nextSecretId++,
                equip_id: equipId,
                lv: 1,
                exp: 0,
                pos: 0,
                status: 0,
                hero_id: 0
              };
              p.secrets.push(sec);
              return sec;
            }
            function grantDrops(p, drops) {
              var pushes = [];
              var _iterator81 = _createForOfIteratorHelper(drops), _step81;
              try {
                for (_iterator81.s(); !(_step81 = _iterator81.n()).done; ) {
                  var d = _step81.value;
                  if (d.type === 3) {
                    if (Config.hero[d.item_id] && !p.heroes[d.item_id]) {
                      game.newHero(p, d.item_id);
                      pushes.push(["Hero", {
                        hero: game.heroRecord(p.heroes[d.item_id])
                      }]);
                    }
                    continue;
                  }
                  if (d.type === 2 && isSecretEquip(d.item_id)) {
                    for (var i = 0; i < (d.amount || 1); i++) pushes.push(["Secret", {
                      secret: newSecret(p, d.item_id)
                    }]);
                    continue;
                  }
                  var t = BOXDROP_TO_GRANT[d.type];
                  if (!t) continue;
                  var push = game.grant(p, t, d.item_id, d.amount);
                  if (push) pushes.push(push);
                }
              } catch (err) {
                _iterator81.e(err);
              } finally {
                _iterator81.f();
              }
              return pushes;
            }
            function grantTaskRewards(p, rewards) {
              var pushes = [];
              var _iterator82 = _createForOfIteratorHelper(rewards), _step82;
              try {
                for (_iterator82.s(); !(_step82 = _iterator82.n()).done; ) {
                  var r2 = _step82.value;
                  if (!r2.item_type || !r2.amount) continue;
                  if (r2.item_type === 10) {
                    p.attr.vip_exp += r2.amount;
                    continue;
                  }
                  if (r2.item_type === 2 && isSecretEquip(r2.item_id)) {
                    for (var i = 0; i < r2.amount; i++) pushes.push(["Secret", {
                      secret: newSecret(p, r2.item_id)
                    }]);
                    continue;
                  }
                  var t = TASKREWARD_TO_GRANT[r2.item_type];
                  if (!t) continue;
                  var push = game.grant(p, t, r2.item_id, r2.amount);
                  if (push) pushes.push(push);
                }
              } catch (err) {
                _iterator82.e(err);
              } finally {
                _iterator82.f();
              }
              return pushes;
            }
            function rollChapterBoxes(chapterId) {
              var out = [];
              var _iterator83 = _createForOfIteratorHelper(CHAPTER_BOX[chapterId] || []), _step83;
              try {
                for (_iterator83.s(); !(_step83 = _iterator83.n()).done; ) {
                  var cb = _step83.value;
                  var rows = Config.boxDrop[cb.box_id];
                  if (!rows || !rows.length) continue;
                  var r2 = game.pickWeighted(rows);
                  out.push({
                    type: r2.type,
                    item_id: r2.item_id,
                    amount: r2.amount,
                    box_id: cb.box_id
                  });
                }
              } catch (err) {
                _iterator83.e(err);
              } finally {
                _iterator83.f();
              }
              return out;
            }
            function rollBox(boxId, count) {
              var rows = Config.boxDrop[boxId];
              var out = [];
              if (!rows || !rows.length) return out;
              for (var i = 0; i < count; i++) {
                var r2 = game.pickWeighted(rows);
                out.push({
                  type: r2.type,
                  item_id: r2.item_id,
                  amount: r2.amount
                });
              }
              return out;
            }
            function pushHeroes(p, heroIds, pushes) {
              var _iterator84 = _createForOfIteratorHelper(heroIds), _step84;
              try {
                for (_iterator84.s(); !(_step84 = _iterator84.n()).done; ) {
                  var hid = _step84.value;
                  if (p.heroes[hid]) pushes.push(["Hero", {
                    hero: game.heroRecord(p.heroes[hid])
                  }]);
                }
              } catch (err) {
                _iterator84.e(err);
              } finally {
                _iterator84.f();
              }
            }
            var CHOICE_HEROES = null;
            function choiceHeroes() {
              if (!CHOICE_HEROES) {
                CHOICE_HEROES = parseIds(Config.globalVar.CHOICE_NINJA_FIGHT_HERO_IDS).filter(function(id) {
                  return Config.hero[id];
                });
                if (!CHOICE_HEROES.length) CHOICE_HEROES = Object.keys(Config.hero).map(Number);
              }
              return CHOICE_HEROES;
            }
            function baseQuality(p) {
              var qs = Object.values(p.heroes).map(function(h) {
                return h.quality || 1;
              }).sort(function(a, b) {
                return b - a;
              }).slice(0, 5);
              if (!qs.length) return 1;
              return Math.round(qs.reduce(function(s, q) {
                return s + q;
              }, 0) / qs.length);
            }
            function genWave(p, difficult, wave) {
              var npc = (NINJA_NPC[wave] || {})[difficult] || {
                lv_change: 0,
                quality_change: 0
              };
              var lv = clamp(p.attr.team_lv + npc.lv_change, 1, Config.maxHeroLevel);
              var q = clamp(baseQuality(p) + npc.quality_change, 1, 17);
              var pool = choiceHeroes().filter(function(id) {
                return (Config.heroQuality[q] || {})[id];
              });
              if (!pool.length) {
                q = 1;
                pool = choiceHeroes().filter(function(id) {
                  return (Config.heroQuality[1] || {})[id];
                });
              }
              if (!pool.length) pool = choiceHeroes();
              var ids = [];
              var cand = pool.slice();
              while (ids.length < 5 && cand.length) ids.push(cand.splice(Math.floor(Math.random() * cand.length), 1)[0]);
              return {
                wave: wave,
                has_pick: 0,
                is_win: 0,
                npc: ids.join(","),
                npc_lv: lv,
                npc_quality: q,
                npc_name: heroName(ids[0]) + " Squad",
                npc_info: ""
              };
            }
            function ninjaReset(p, difficult) {
              var q = questOf(p);
              difficult = clamp(Number(difficult) || 1, 1, 3);
              q.ninja = {
                difficult: difficult,
                current_wave: 1,
                hero_info: "",
                waves: [genWave(p, difficult, 1)],
                pass: q.ninja && q.ninja.pass || {}
              };
              return q.ninja;
            }
            function ninjaOf(p) {
              var q = questOf(p);
              if (!q.ninja) ninjaReset(p, 1);
              return q.ninja;
            }
            function ninjaInfo(p) {
              var n = ninjaOf(p);
              return {
                ninjaFight: {
                  difficult: n.difficult,
                  current_wave: n.current_wave,
                  hero_info: n.hero_info || "",
                  hire_info: "",
                  hire_key: "",
                  hire_hero: ""
                },
                fightWaves: n.waves,
                hasPass3: n.pass[3] ? 1 : 0
              };
            }
            function curWave(n) {
              return n.waves[n.current_wave - 1];
            }
            function ninjaWin(p, n, w) {
              w.is_win = 1;
              w.npc_info = "";
              if (w.wave >= NINJA_WAVES) {
                n.pass[n.difficult] = 1;
                return;
              }
              if (n.current_wave === w.wave) {
                n.current_wave = w.wave + 1;
                n.waves.push(genWave(p, n.difficult, n.current_wave));
              }
            }
            var H = {};
            H.NinjaFightInfo = function(s) {
              return ninjaInfo(s.player);
            };
            H.GetNinjaPassData = function(s) {
              var n = ninjaOf(s.player);
              return {
                1: n.pass[1] ? 1 : 0,
                2: n.pass[2] ? 1 : 0,
                3: n.pass[3] ? 1 : 0
              };
            };
            H.ResetNinjaFight = function(s, _ref184) {
              var _ref185 = _slicedToArray(_ref184, 1), difficult = _ref185[0];
              var n = ninjaOf(s.player);
              difficult = clamp(Number(difficult) || 1, 1, 3);
              if (difficult >= 2 && !n.pass[1]) return {
                error: "Ch\u01B0a qua \u0111\u1ED9 kh\xF3 D\u1EC5"
              };
              if (difficult >= 3 && !n.pass[2]) return {
                error: "Ch\u01B0a qua \u0111\u1ED9 kh\xF3 Th\u01B0\u1EDDng"
              };
              ninjaReset(s.player, difficult);
              store.save();
              return {};
            };
            H.SetNinjaFightDifficult = function(s, _ref186) {
              var _ref187 = _slicedToArray(_ref186, 1), difficult = _ref187[0];
              ninjaReset(s.player, difficult);
              store.save();
              return {};
            };
            H.BeforeNinjaFight = function(s, _ref188) {
              var _ref189 = _slicedToArray(_ref188, 1), heroObj = _ref189[0];
              var p = s.player;
              var n = ninjaOf(p);
              var w = curWave(n);
              if (!w || w.is_win) return {
                error: "\u1EA2i n\xE0y \u0111\xE3 th\u1EAFng"
              };
              var prev = w.wave - 1;
              if (prev >= 1 && !n.waves[prev - 1].has_pick) return {
                error: "H\xE3y m\u1EDF h\xF2m \u1EA3i tr\u01B0\u1EDBc"
              };
              var heroIds = heroObj && _typeof(heroObj) === "object" ? Object.keys(heroObj).map(Number).filter(function(x) {
                return x > 0;
              }) : [];
              var sign = store.randomKey(16);
              s.fights[sign] = {
                kind: "ninja",
                wave: w.wave,
                difficult: n.difficult,
                heroIds: heroIds,
                items: [],
                started: game.now()
              };
              return {
                sign: sign,
                items: []
              };
            };
            H.AfterNinjaFight = function(s, _ref190) {
              var _ref191 = _slicedToArray(_ref190, 4), sign = _ref191[0], isWin = _ref191[1], heroObj = _ref191[2], npcObj = _ref191[3];
              var p = s.player;
              var f = s.fights[sign];
              if (!f || f.kind !== "ninja") return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete s.fights[sign];
              var n = ninjaOf(p);
              var w = n.waves[f.wave - 1];
              if (!w || n.difficult !== f.difficult) return {
                error: "Tr\u1EADn \u0111\xE3 h\u1EBFt h\u1EA1n"
              };
              var heroData = {};
              try {
                heroData = n.hero_info ? JSON.parse(n.hero_info) : {};
              } catch (e) {
                heroData = {};
              }
              if (heroObj && _typeof(heroObj) === "object") Object.assign(heroData, heroObj);
              n.hero_info = JSON.stringify(heroData);
              if (isWin) ninjaWin(p, n, w);
              else w.npc_info = npcObj && _typeof(npcObj) === "object" ? JSON.stringify(npcObj) : "";
              store.save();
              return {};
            };
            H.OpenNinjaFightBox = function(s, _ref192) {
              var _ref193 = _slicedToArray(_ref192, 1), wave = _ref193[0];
              var p = s.player;
              var n = ninjaOf(p);
              var w = n.waves[Number(wave) - 1];
              if (!w) return {
                error: "Kh\xF4ng c\xF3 \u1EA3i " + wave
              };
              if (!w.is_win) return {
                error: "Ch\u01B0a th\u1EAFng \u1EA3i n\xE0y"
              };
              if (w.has_pick) return {
                error: "H\xF2m \u0111\xE3 m\u1EDF"
              };
              var items = rollChapterBoxes(NINJA_CHAPTER_BASE + w.wave);
              w.has_pick = 1;
              var pushes = grantDrops(p, items);
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {
                  items: items
                },
                pushes: pushes
              };
            };
            H.SweepNinja = function(s) {
              var p = s.player;
              var n = ninjaOf(p);
              if (!n.pass[3]) return {
                error: "C\u1EA7n qua \u0111\u1ED9 kh\xF3 Tra t\u1EA5n tr\u01B0\u1EDBc"
              };
              var last = n.waves[NINJA_WAVES - 1];
              if (n.current_wave >= NINJA_WAVES && last && last.is_win && last.has_pick) return {
                error: "\u0110\xE3 \u0111\xE1nh h\u1EBFt c\xE1c \u1EA3i"
              };
              var itemId = gv("SWEEP_NINJA_COST_ITEM_ID", 40010), itemNum = gv("SWEEP_NINJA_COST_ITEM_NUM", 5), stoneNum = gv("SWEEP_NINJA_COST_STONE_NUM", 50);
              var pushes = [];
              if ((p.items[itemId] || 0) >= itemNum) {
                p.items[itemId] -= itemNum;
                pushes.push(["Item", {
                  item: {
                    item_id: itemId,
                    amount: p.items[itemId]
                  }
                }]);
              } else if (p.attr.stone >= stoneNum) p.attr.stone -= stoneNum;
              else return {
                error: "Kh\xF4ng \u0111\u1EE7 v\xE9 c\xE0n qu\xE9t ho\u1EB7c kim c\u01B0\u01A1ng"
              };
              var allItems = [];
              for (; ; ) {
                var w = curWave(n);
                if (!w) break;
                if (!w.is_win) ninjaWin(p, n, w);
                if (!w.has_pick) {
                  var items = rollChapterBoxes(NINJA_CHAPTER_BASE + w.wave);
                  w.has_pick = 1;
                  _callSpread(pushes.push, pushes, _toConsumableArray(grantDrops(p, items)));
                  allItems.push({
                    items: items,
                    exp: 0,
                    gold: items.filter(function(x) {
                      return x.type === 4;
                    }).reduce(function(a, x) {
                      return a + x.amount;
                    }, 0)
                  });
                }
                if (w.wave >= NINJA_WAVES) break;
              }
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {
                  allItems: allItems
                },
                pushes: pushes
              };
            };
            function randomTask() {
              return TASK_POOL.length ? game.pickWeighted(TASK_POOL) : Config.raw.task[0];
            }
            function taskOf(p) {
              var q = questOf(p);
              var today = dayIndex(game.now());
              if (!q.task || !TASK[q.task.task_id]) q.task = {
                task_id: randomTask().id,
                today_count: 0,
                total_count: TASK_PER_DAY,
                gold_refresh_count: 0,
                day: today
              };
              if (q.task.day !== today) {
                q.task.day = today;
                q.task.today_count = 0;
                q.task.gold_refresh_count = 0;
              }
              return q.task;
            }
            function taskInfo(p) {
              var t = taskOf(p);
              return {
                task_id: t.task_id,
                today_count: t.today_count,
                total_count: t.total_count,
                gold_refresh_count: t.gold_refresh_count
              };
            }
            function completeTask(p, t, cfg, items, heroIds) {
              var pushes = [];
              p.attr.gold += cfg.gold;
              game.addTeamExp(p, cfg.team_exp);
              var ch = Config.chapter[cfg.chapter_id];
              if (ch && ch.hero_exp) {
                var _iterator85 = _createForOfIteratorHelper(heroIds || []), _step85;
                try {
                  for (_iterator85.s(); !(_step85 = _iterator85.n()).done; ) {
                    var hid = _step85.value;
                    if (p.heroes[hid]) game.addHeroExp(p.heroes[hid], ch.hero_exp);
                  }
                } catch (err) {
                  _iterator85.e(err);
                } finally {
                  _iterator85.f();
                }
              }
              pushHeroes(p, heroIds || [], pushes);
              _callSpread(pushes.push, pushes, _toConsumableArray(grantDrops(p, items)));
              t.today_count += 1;
              t.task_id = TASK[cfg.next_id] ? cfg.next_id : randomTask().id;
              pushes.push(game.attrPush(p));
              store.save();
              return pushes;
            }
            H.TaskInfo = function(s) {
              return taskInfo(s.player);
            };
            H.RefreshTask = function(s, _ref194) {
              var _ref195 = _slicedToArray(_ref194, 1), type = _ref195[0];
              var p = s.player;
              var t = taskOf(p);
              if (Number(type) === 2) {
                var cost = gv("TASK_STONE_REFRESH_COST", 30);
                if (p.attr.stone < cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= cost;
              } else {
                var _cost = gv("TASK_GOLD_REFRESH_COST", 5e4);
                if (t.gold_refresh_count >= gv("TASK_GOLD_REFRESH_PER_DAY_COUNT", 20)) return {
                  error: "H\u1EBFt l\u01B0\u1EE3t l\xE0m m\u1EDBi b\u1EB1ng v\xE0ng h\xF4m nay"
                };
                if (p.attr.gold < _cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
                };
                p.attr.gold -= _cost;
                t.gold_refresh_count += 1;
              }
              var S_POOL = TASK_POOL.filter(function(x) {
                return x.lv === 5;
              });
              var roll = function roll2() {
                return S_POOL.length && Math.random() < 0.5 ? game.pickWeighted(S_POOL) : randomTask();
              };
              var next = roll();
              for (var i = 0; i < 5 && next.id === t.task_id && TASK_POOL.length > 1; i++) next = roll();
              t.task_id = next.id;
              store.save();
              return {
                data: taskInfo(p),
                pushes: [game.attrPush(p)]
              };
            };
            H.BeforeTaskFight = function(s, _ref196) {
              var _ref197 = _slicedToArray(_ref196, 1), heroids = _ref197[0];
              var p = s.player;
              var t = taskOf(p);
              var cfg = TASK[t.task_id];
              if (t.today_count >= t.total_count) return {
                error: "H\u1EBFt l\u01B0\u1EE3t nhi\u1EC7m v\u1EE5 h\xF4m nay"
              };
              if (p.attr.sp < cfg.cost_sp) return {
                error: "Kh\xF4ng \u0111\u1EE7 th\u1EC3 l\u1EF1c"
              };
              p.attr.sp -= cfg.cost_sp;
              var items = rollBox(cfg.box_id, 1);
              var sign = store.randomKey(16);
              s.fights[sign] = {
                kind: "task",
                task_id: cfg.id,
                heroIds: parseIds(heroids),
                items: items,
                started: game.now()
              };
              store.save();
              return {
                data: {
                  sign: sign,
                  items: items
                },
                pushes: [game.attrPush(p)]
              };
            };
            H.AfterTaskFight = function(s, _ref198) {
              var _ref199 = _slicedToArray(_ref198, 2), sign = _ref199[0], isWin = _ref199[1];
              var p = s.player;
              var f = s.fights[sign];
              if (!f || f.kind !== "task") return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete s.fights[sign];
              var cfg = TASK[f.task_id];
              if (!isWin) return {
                is_win: 0,
                exp: 0,
                gold: 0,
                items: []
              };
              var t = taskOf(p);
              var pushes = completeTask(p, t, cfg, f.items, f.heroIds);
              return {
                data: {
                  is_win: 1,
                  exp: cfg.team_exp,
                  gold: cfg.gold,
                  items: f.items
                },
                pushes: pushes
              };
            };
            H.TaskSweep = function(s) {
              var p = s.player;
              var t = taskOf(p);
              var cfg = TASK[t.task_id];
              var cost = gv("TASK_SEEEP_STONE_COST", 50);
              if (t.today_count >= t.total_count) return {
                error: "H\u1EBFt l\u01B0\u1EE3t nhi\u1EC7m v\u1EE5 h\xF4m nay"
              };
              if (p.attr.sp < cfg.cost_sp) return {
                error: "Kh\xF4ng \u0111\u1EE7 th\u1EC3 l\u1EF1c"
              };
              if (p.attr.stone < cost) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.sp -= cfg.cost_sp;
              p.attr.stone -= cost;
              var items = rollBox(cfg.box_id, 1);
              var pushes = completeTask(p, t, cfg, items, []);
              return {
                data: {
                  items: items
                },
                pushes: pushes
              };
            };
            function dailyDone(p, type) {
              var eco = require_economy();
              var n = eco.count(p, "daily_" + type);
              if (Number(type) === 16 && p.treasure && p.treasure.day === eco.dayIndex()) n = Math.max(n, p.daily.DUG_COUNT || 0);
              return n;
            }
            function dailyOf(p) {
              var q = questOf(p);
              var today = dayIndex(game.now());
              if (!q.daily || q.daily.day !== today) q.daily = {
                day: today,
                claimed: {}
              };
              return q.daily;
            }
            function dailyKeys(p) {
              var d = dailyOf(p);
              var eco = require_economy();
              var out = {};
              for (var type in DAILY_TASK) {
                var cfg = DAILY_TASK[type];
                if (cfg.amount <= 0) continue;
                out["PLAYER_DIALY_TASK_" + type] = p.god ? cfg.amount : Math.min(cfg.amount, dailyDone(p, type));
              }
              for (var k in d.claimed) out["PLAYER_COMPLETE_DAILT_TASK_" + k] = 1;
              if (!p.god) {
                var c = eco.dayCounters(p);
                for (var _k3 in c) if (_k3.startsWith("chgrp_")) out["CHAPTER_DIFFICULT_" + _k3.slice(6)] = c[_k3];
              }
              return out;
            }
            H.DailyInfo = function(s) {
              var r2 = eventsFeature.DailyInfo(s);
              Object.assign(r2.dailyCount, dailyKeys(s.player));
              return r2;
            };
            function dailyRewards(cfg) {
              var out = [];
              for (var _i31 = 0, _arr9 = [1, 2, 3]; _i31 < _arr9.length; _i31++) {
                var i = _arr9[_i31];
                var type = cfg["award_type_" + i];
                if (type > 0) out.push({
                  item_type: type,
                  item_id: cfg["award_id_" + i],
                  amount: cfg["award_amount_" + i]
                });
              }
              return out;
            }
            H.DailyTaskAward = function(s, _ref200) {
              var _ref201 = _slicedToArray(_ref200, 1), type = _ref201[0];
              var p = s.player;
              type = Number(type);
              var cfg = DAILY_TASK[type];
              if (!cfg) return {
                error: "Kh\xF4ng c\xF3 nhi\u1EC7m v\u1EE5 ng\xE0y " + type
              };
              var d = dailyOf(p);
              var key = String(type);
              var rewards = dailyRewards(cfg);
              if (type === 12) {
                var h = hourVN(game.now());
                var slot = 0, amount = 0;
                if (h >= 12 && h < 14) {
                  slot = 12;
                  amount = 120;
                } else if (h >= 18 && h < 20) {
                  slot = 18;
                  amount = 60;
                } else if (h >= 21) {
                  slot = 21;
                  amount = 60;
                }
                if (!slot) return {
                  error: "Ch\u01B0a \u0111\u1EBFn gi\u1EDD l\u0129nh th\u1EC3 l\u1EF1c"
                };
                key = type + "_" + slot;
                rewards = [{
                  item_type: 8,
                  item_id: 0,
                  amount: amount
                }];
              } else if (type === 13) {
                if (p.attr.vip_lv <= 0) return {
                  error: "C\u1EA7n VIP 1"
                };
                if (rewards.length) rewards[0] = Object.assign({}, rewards[0], {
                  amount: rewards[0].amount + Math.max(p.attr.vip_lv - 1, 0) * 10
                });
              }
              if (d.claimed[key]) return {
                error: "H\xF4m nay \u0111\xE3 nh\u1EADn"
              };
              if (!p.god && cfg.amount > 0 && dailyDone(p, type) < cfg.amount) return {
                error: "Ch\u01B0a ho\xE0n th\xE0nh nhi\u1EC7m v\u1EE5"
              };
              d.claimed[key] = 1;
              var pushes = grantTaskRewards(p, rewards);
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            function achOf(p) {
              var q = questOf(p);
              if (!q.achievements) q.achievements = {};
              return q.achievements;
            }
            function chapterDone(p, chapterId) {
              for (var d in p.chapters) if ((p.chapters[d][chapterId] || 0) > 0) return true;
              return false;
            }
            function achReached(p, a) {
              var heroes = Object.values(p.heroes);
              switch (a.target_type) {
                case 1:
                case 2:
                  return chapterDone(p, a.target_id);
                // qua ải
                case 3:
                  return p.attr.team_lv >= a.target_count;
                // cấp đội
                case 4:
                  return heroes.length >= a.target_count;
                // số tướng
                case 5:
                  return !!p.heroes[a.target_id];
                // có tướng
                case 6:
                  return heroes.filter(function(h) {
                    return (h.quality || 1) >= a.target_id;
                  }).length >= a.target_count;
                // số tướng đạt phẩm
                case 7:
                  return !p.arena || !p.arena.rank || p.arena.rank <= a.target_count;
                // hạng đấu trường (nới lỏng)
                default:
                  return true;
              }
            }
            H.ServerInfo = function(s) {
              var p = s.player;
              var playerInfo = {};
              var ach = achOf(p);
              for (var id in ach) playerInfo["PLAYER_ACHIEVEMENT_" + id] = 1;
              if (p.attr.had_recharge_gift) playerInfo.FIRST_RECHARGE = 1;
              Object.assign(playerInfo, game.cardInfo(p));
              return {
                playerInfo: playerInfo,
                serverInfo: {
                  START_TIME: p.player.create_time
                }
              };
            };
            H.ReceiveAchievement = function(s, _ref202) {
              var _ref203 = _slicedToArray(_ref202, 1), id = _ref203[0];
              var p = s.player;
              id = Number(id);
              var a = ACHIEVEMENT[id];
              if (!a) return {
                error: "Kh\xF4ng c\xF3 th\xE0nh t\u1EF1u " + id
              };
              var ach = achOf(p);
              if (ach[id]) return {
                error: "\u0110\xE3 nh\u1EADn th\xE0nh t\u1EF1u n\xE0y"
              };
              if (a.pre_id && !ach[a.pre_id]) return {
                error: "H\xE3y nh\u1EADn th\xE0nh t\u1EF1u tr\u01B0\u1EDBc \u0111\xF3"
              };
              if (!achReached(p, a)) return {
                error: "Ch\u01B0a \u0111\u1EA1t th\xE0nh t\u1EF1u"
              };
              ach[id] = 1;
              var rewards = [{
                item_type: a.item1_type,
                item_id: a.item1_id,
                amount: a.item1_count
              }, {
                item_type: a.item2_type,
                item_id: a.item2_id,
                amount: a.item2_count
              }, {
                item_type: a.item3_type,
                item_id: a.item3_id,
                amount: a.item_3_count
              }];
              var pushes = grantTaskRewards(p, rewards);
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            var SCHOOL_ROOT = 1101;
            function schoolOf(p) {
              var q = questOf(p);
              if (!q.school) q.school = {
                school_1: SCHOOL_ROOT,
                school_2: 0,
                school_2_expire_time: 0,
                school_3: 0,
                school_3_expire_time: 0,
                school_4: 0,
                school_4_expire_time: 0,
                school_5: 0,
                school_5_expire_time: 0
              };
              var sc = q.school;
              var t = game.now();
              for (var k = 2; k <= 5; k++) {
                var exp = sc["school_" + k + "_expire_time"];
                if (sc["school_" + k] && exp > 0 && exp <= t) {
                  for (var j = k; j <= 5; j++) {
                    sc["school_" + j] = 0;
                    sc["school_" + j + "_expire_time"] = 0;
                  }
                  break;
                }
              }
              return sc;
            }
            function schoolView(sc) {
              var out = {};
              for (var k = 1; k <= 5; k++) {
                out["school_" + k] = sc["school_" + k] || 0;
                if (k > 1) out["school_" + k + "_expire_time"] = sc["school_" + k + "_expire_time"] || 0;
              }
              return out;
            }
            function schoolLesson(p, index) {
              index = Number(index);
              if (!(index >= 1 && index <= 5)) return {
                error: "V\u1ECB tr\xED kho\xE1 h\u1ECDc kh\xF4ng h\u1EE3p l\u1EC7"
              };
              var sc = schoolOf(p);
              var cfg = SCHOOL[sc["school_" + index]];
              if (!cfg) return {
                error: "Ch\u01B0a c\xF3 kho\xE1 h\u1ECDc \u1EDF v\u1ECB tr\xED " + index
              };
              return {
                sc: sc,
                cfg: cfg,
                index: index
              };
            }
            function payTraining(p, cfg) {
              if (cfg.cost_type === 2) {
                if (p.attr.stone < cfg.training_cost) return "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng";
                p.attr.stone -= cfg.training_cost;
              } else {
                if (p.attr.gold < cfg.training_cost) return "Kh\xF4ng \u0111\u1EE7 v\xE0ng";
                p.attr.gold -= cfg.training_cost;
              }
              return null;
            }
            function completeLesson(p, L, items) {
              var sc = L.sc, cfg = L.cfg, index = L.index;
              var pushes = grantDrops(p, items);
              for (var j = index + 1; j <= 5; j++) {
                sc["school_" + j] = 0;
                sc["school_" + j + "_expire_time"] = 0;
              }
              if (index < 5) {
                var ids = String(cfg.adv_id || "").split(";").map(Number).filter(function(x) {
                  return SCHOOL[x];
                });
                var ws = String(cfg.adv_weight || "").split(";").map(Number);
                if (ids.length) {
                  var rows = ids.map(function(id, i) {
                    return {
                      id: id,
                      weight: ws[i] > 0 ? ws[i] : 1
                    };
                  });
                  var adv = SCHOOL[game.pickWeighted(rows).id];
                  sc["school_" + (index + 1)] = adv.id;
                  sc["school_" + (index + 1) + "_expire_time"] = adv.disappear_time > 0 ? game.now() + adv.disappear_time : 0;
                }
              }
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {
                  playerSchool: schoolView(sc),
                  items: items
                },
                pushes: pushes
              };
            }
            H.PlayerSchoolInfo = function(s) {
              return {
                playerSchool: schoolView(schoolOf(s.player))
              };
            };
            H.CompleteSchoolWithoutFight = function(s, _ref204) {
              var _ref205 = _slicedToArray(_ref204, 1), index = _ref205[0];
              var p = s.player;
              var L = schoolLesson(p, index);
              if (L.error) return L;
              if (L.cfg.need_fight && p.attr.vip_lv < gv("SCHOOL_NOT_FIGHT_VIP_LV", 3)) return {
                error: "Kho\xE1 n\xE0y c\u1EA7n \u0111\xE1nh \u1EA3i"
              };
              var err = payTraining(p, L.cfg);
              if (err) return {
                error: err
              };
              return completeLesson(p, L, rollChapterBoxes(L.cfg.chapter_id));
            };
            H.SchoolSweep = function(s, _ref206) {
              var _ref207 = _slicedToArray(_ref206, 1), index = _ref207[0];
              var p = s.player;
              var L = schoolLesson(p, index);
              if (L.error) return L;
              if (!(L.cfg.quick_complete_stone > 0)) return {
                error: "Kho\xE1 n\xE0y kh\xF4ng ho\xE0n th\xE0nh nhanh \u0111\u01B0\u1EE3c"
              };
              if (p.attr.stone < L.cfg.quick_complete_stone) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.stone -= L.cfg.quick_complete_stone;
              return completeLesson(p, L, rollChapterBoxes(L.cfg.chapter_id));
            };
            H.BeforeSchoolFight = function(s, _ref208) {
              var _ref209 = _slicedToArray(_ref208, 2), index = _ref209[0], heroids = _ref209[1];
              var p = s.player;
              var L = schoolLesson(p, index);
              if (L.error) return L;
              var ch = Config.chapter[L.cfg.chapter_id];
              if (ch && p.attr.sp < ch.cost_sp) return {
                error: "Kh\xF4ng \u0111\u1EE7 th\u1EC3 l\u1EF1c"
              };
              var err = payTraining(p, L.cfg);
              if (err) return {
                error: err
              };
              if (ch) p.attr.sp -= ch.cost_sp;
              var items = rollChapterBoxes(L.cfg.chapter_id);
              var sign = store.randomKey(16);
              s.fights[sign] = {
                kind: "school",
                index: L.index,
                school_id: L.cfg.id,
                heroIds: parseIds(heroids),
                items: items,
                started: game.now()
              };
              store.save();
              return {
                data: {
                  sign: sign,
                  items: items
                },
                pushes: [game.attrPush(p)]
              };
            };
            H.AfterSchoolFight = function(s, _ref210) {
              var _ref211 = _slicedToArray(_ref210, 2), sign = _ref211[0], isWin = _ref211[1];
              var p = s.player;
              var f = s.fights[sign];
              if (!f || f.kind !== "school") return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete s.fights[sign];
              if (!isWin) return {
                playerSchool: schoolView(schoolOf(p)),
                items: []
              };
              var L = schoolLesson(p, f.index);
              if (L.error || L.cfg.id !== f.school_id) return {
                error: "Kho\xE1 h\u1ECDc \u0111\xE3 thay \u0111\u1ED5i"
              };
              var r2 = completeLesson(p, L, f.items);
              pushHeroes(p, f.heroIds, r2.pushes);
              return r2;
            };
            function secretMaxLevel(quality) {
              return quality === 6 ? 20 : 15;
            }
            function secretValue(sec) {
              var eq = Config.equip[sec.equip_id] || {};
              var v = (eq.forge_coin || 0) + (sec.exp || 0);
              for (var i = 1; i < sec.lv; i++) v += ((EQUIP_LEVEL[i] || {})[eq.quality] || {}).exp || 0;
              return v;
            }
            H.UpgradeSecret = function(s, _ref212) {
              var _ref213 = _slicedToArray(_ref212, 3), secretId = _ref213[0], ids = _ref213[1], flag = _ref213[2];
              var p = s.player;
              var secrets = p.secrets || [];
              var target = secrets.find(function(x) {
                return x.id === Number(secretId);
              });
              if (!target) return {
                error: "Kh\xF4ng c\xF3 b\xED k\xEDp"
              };
              var eq = Config.equip[target.equip_id];
              if (!eq) return {
                error: "B\xED k\xEDp l\u1ED7i c\u1EA5u h\xECnh"
              };
              var maxLv = secretMaxLevel(eq.quality);
              if (target.lv >= maxLv) return {
                error: "B\xED k\xEDp \u0111\xE3 t\u1ED1i \u0111a c\u1EA5p"
              };
              var matIds = parseIds(ids).filter(function(id) {
                return id !== target.id;
              });
              var mats = [];
              var _iterator86 = _createForOfIteratorHelper(new Set(matIds)), _step86;
              try {
                var _loop6 = function _loop62() {
                  var id = _step86.value;
                  var m2 = secrets.find(function(x) {
                    return x.id === id;
                  });
                  if (!m2) return {
                    v: {
                      error: "Kh\xF4ng c\xF3 nguy\xEAn li\u1EC7u " + id
                    }
                  };
                  if (m2.status === 1 || m2.hero_id) return {
                    v: {
                      error: "B\xED k\xEDp \u0111ang trang b\u1ECB kh\xF4ng th\u1EC3 l\xE0m nguy\xEAn li\u1EC7u"
                    }
                  };
                  mats.push(m2);
                }, _ret2;
                for (_iterator86.s(); !(_step86 = _iterator86.n()).done; ) {
                  _ret2 = _loop6();
                  if (_ret2) return _ret2.v;
                }
              } catch (err) {
                _iterator86.e(err);
              } finally {
                _iterator86.f();
              }
              if (!mats.length) return {
                error: "Ch\u01B0a ch\u1ECDn nguy\xEAn li\u1EC7u"
              };
              var exp = target.exp + mats.reduce(function(a, m2) {
                return a + secretValue(m2);
              }, 0);
              var lv = target.lv;
              for (; ; ) {
                var need = ((EQUIP_LEVEL[lv] || {})[eq.quality] || {}).exp;
                if (!need || exp < need || lv >= maxLv) break;
                exp -= need;
                lv += 1;
              }
              if (lv >= maxLv) exp = 0;
              target.lv = lv;
              target.exp = exp;
              var pushes = [];
              for (var _i32 = 0, _mats = mats; _i32 < _mats.length; _i32++) {
                var m = _mats[_i32];
                secrets.splice(secrets.indexOf(m), 1);
              }
              if (flag === "secret_delta_v1") pushes.push(["DeleteSecret", {
                secrets: mats.map(function(m2) {
                  return m2.id;
                })
              }]);
              else {
                var _iterator87 = _createForOfIteratorHelper(mats), _step87;
                try {
                  for (_iterator87.s(); !(_step87 = _iterator87.n()).done; ) {
                    var _m = _step87.value;
                    pushes.push(["DeleteSecret", {
                      secret: _m.id
                    }]);
                  }
                } catch (err) {
                  _iterator87.e(err);
                } finally {
                  _iterator87.f();
                }
              }
              pushes.push(["Secret", {
                secret: target
              }]);
              if (target.hero_id && p.heroes[target.hero_id]) pushes.push(["Hero", {
                hero: game.heroRecord(p.heroes[target.hero_id])
              }]);
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            H.HasSepcialChapterOpenInEvent = function() {
              return {
                hasOpenInEvent: 0
              };
            };
            module22.exports = H;
          }
        });
        var require_raid = __commonJS2({
          "server/features/raid.js": function server_features_raidJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var DAILY_FIGHTS = 5;
            var TIME_COLD = 600;
            var HISTORY_MAX = 30;
            var BOT_COUNT = 200;
            var POINT_CAP = Number(Config.globalVar.CS_DARK_ARENA_MAX_POINT || 1e6);
            var BUY_KEY = "PLAYER_GOODS2_COUNT_ID_12001";
            function dayOf(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            }
            function now() {
              return game.now();
            }
            function mulberry32(seed) {
              return function() {
                seed |= 0;
                seed = seed + 1831565813 | 0;
                var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
                t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
                return ((t ^ t >>> 14) >>> 0) / 4294967296;
              };
            }
            var NAME_A = ["Shadow", "Kage", "H\u1EAFc", "B\u1EA1ch", "Phong", "H\u1ECFa", "L\xF4i", "B\u0103ng", "D\u1EA1", "Huy\u1EBFt", "Thi\xEAn", "Long", "T\u1EED", "\u1EA2nh", "S\xE1t", "V\xF4", "Akatsuki", "Uchiha", "Senju", "Hyuga"];
            var NAME_B = ["Ninja", "Ki\u1EBFm", "Lang", "H\u1ED5", "\u01AFng", "X\xE0", "Qu\u1EF7", "Th\u1EA7n", "Ma", "H\u1ED3n", "V\u0169", "Tinh", "Ryu", "Kenji", "Hayate", "Kaito", "Sora", "Rin", "Yuki", "Raiden"];
            var POOL = null;
            function heroPool() {
              if (POOL) return POOL;
              POOL = [];
              for (var id in Config.hero) {
                var ok = Config.headOk.has(Number(id));
                for (var q = 1; q <= 17 && ok; q++) if (!(Config.heroQuality[q] || {})[id]) ok = false;
                if (ok) POOL.push(Number(id));
              }
              POOL.sort(function(a, b) {
                return a - b;
              });
              return POOL;
            }
            function heroPower(h) {
              var s = game.heroStats(h.hero_id, h.quality, h.lv);
              return Math.round(s.hp * 0.1 + s.atk * 0.6 + s.def * 0.3 + s.mp * 0.6 + s.mp_def * 0.3 + (s.cri + s.mp_cri) * 25);
            }
            function teamPower(team) {
              return team.reduce(function(s, h) {
                return s + heroPower(h);
              }, 0);
            }
            function rollWin(my, foe) {
              var ratio = my / Math.max(1, foe);
              var prob = Math.max(0.05, Math.min(0.95, 1 / (1 + Math.exp(-(ratio - 1) * 6))));
              return Math.random() < prob;
            }
            var BOARDS = {
              shadow: {
                key: "shadow",
                field: "shadowArena",
                teamNum: 3,
                battles: 3,
                cross: false,
                idBase: 91e4,
                pointAttr: "dark_arena_point",
                table: "arenateam_rank_box",
                cd: "DARK_ARENA_CD_COST_STONE",
                gold: [3e3, 800],
                point: [30, 8],
                banFmt: false
              },
              csShadow: {
                key: "csShadow",
                field: "csShadowArena",
                teamNum: 7,
                battles: 7,
                cross: true,
                idBase: 92e4,
                pointAttr: "cs_dark_arena_point",
                table: "cs_arenateam_rank_box",
                cd: "CS_DARK_ARENA_CD_COST_STONE",
                gold: [5e3, 1500],
                point: [30, 8],
                banFmt: false
              },
              csArena: {
                key: "csArena",
                field: "csPkArena",
                teamNum: 2,
                battles: 1,
                cross: true,
                idBase: 93e4,
                pointAttr: "cs_group_point",
                table: "cs_arenateam_rank_box",
                cd: "CS_ARENA_CD_COST_STONE",
                gold: [4e3, 1200],
                point: [20, 5],
                banFmt: true
              }
            };
            var BANDS = [];
            for (var lv = 70; lv <= 230; lv += 20) BANDS.push(lv);
            function bandOf(teamLv) {
              var b = BANDS[0];
              var _iterator88 = _createForOfIteratorHelper(BANDS), _step88;
              try {
                for (_iterator88.s(); !(_step88 = _iterator88.n()).done; ) {
                  var _lv = _step88.value;
                  if (teamLv >= _lv) b = _lv;
                }
              } catch (err) {
                _iterator88.e(err);
              } finally {
                _iterator88.f();
              }
              return b;
            }
            function bandRange(lv2) {
              return {
                lv: lv2,
                min_lv: lv2,
                max_lv: lv2 === BANDS[BANDS.length - 1] ? lv2 + 19 : lv2 + 19
              };
            }
            var BOTS = {};
            var LISTS_DAY = {};
            var LISTS = {};
            function listOf(cfg, lv2) {
              var k = cfg.key + ":" + lv2;
              var dayNow = require_botscale().version();
              if (LISTS[k] && LISTS_DAY[k] === dayNow) return LISTS[k];
              LISTS_DAY[k] = dayNow;
              var band = cfg.cross ? BANDS.indexOf(lv2) : 0;
              var rnd = mulberry32(777 + cfg.idBase + band * 31);
              var pool = heroPool();
              var list = [];
              var perBot = cfg.teamNum * 5;
              for (var rank = 1; rank <= BOT_COUNT; rank++) {
                var t = (rank - 1) / (BOT_COUNT - 1);
                var lvTop = cfg.cross ? Math.min(Config.maxHeroLevel, lv2 + 20 + 40) : Config.maxHeroLevel;
                var lvBot = cfg.cross ? Math.max(8, lv2 - 20) : 8;
                var hl0 = Math.max(8, Math.round(lvTop * (1 - t) + lvBot * t + (rnd() - 0.5) * 6));
                var quality = Math.max(1, Math.min(17, Math.round(17 * (1 - t) + 1 * t + (rnd() - 0.5) * 2)));
                var used = /* @__PURE__ */ new Set();
                var teams = [];
                for (var ti = 0; ti < cfg.teamNum; ti++) {
                  var team = [];
                  while (team.length < 5 && used.size < Math.min(perBot, pool.length)) {
                    var hid = pool[Math.floor(rnd() * pool.length)];
                    if (used.has(hid)) continue;
                    used.add(hid);
                    var hl = Math.max(1, Math.min(Config.maxHeroLevel, hl0 + Math.round((rnd() - 0.5) * 4)));
                    var sk = Math.max(1, Math.min(hl, 100));
                    var bh = {
                      hero_id: hid,
                      lv: hl,
                      exp: 0,
                      quality: quality,
                      has_awake: quality >= 9 ? 1 : 0,
                      skills: [sk, sk, sk, sk, sk]
                    };
                    require_botscale().scaleBot(bh, t);
                    team.push(bh);
                  }
                  teams.push(team);
                }
                var id = cfg.idBase + Math.max(0, band) * 1e3 + rank;
                var bot = {
                  fighter_id: id,
                  player_id: id,
                  player_name: NAME_A[Math.floor(rnd() * NAME_A.length)] + " " + NAME_B[Math.floor(rnd() * NAME_B.length)],
                  icon: teams[0][0].hero_id,
                  player_lv: Math.max(10, Math.min(Config.maxTeamLevel, Math.round(hl0 * 0.9 + 10))),
                  win_count: Math.round((BOT_COUNT - rank) * (2 + rnd() * 3)),
                  server_id: cfg.cross ? 2 + Math.floor(rnd() * 5) : 1,
                  teams: teams,
                  cfg: cfg.key
                };
                bot.fight_value = teams.slice(0, cfg.battles).reduce(function(s, tm) {
                  return s + teamPower(tm);
                }, 0);
                BOTS[id] = bot;
                list.push(id);
              }
              var saved = store.db.ranking[k];
              if (Array.isArray(saved)) {
                var seen = /* @__PURE__ */ new Set();
                var valid = saved.filter(function(x) {
                  var ok = false;
                  if (!seen.has(x)) {
                    if (typeof x === "number") ok = !!BOTS[x] && list.includes(x);
                    else if (typeof x === "string" && /^p:\d+$/.test(x)) {
                      var o = store.db.players[x.slice(2)];
                      ok = !!o && (!cfg.cross || bandOf(o.attr.team_lv) === lv2);
                    }
                  }
                  if (ok) seen.add(x);
                  return ok;
                });
                LISTS[k] = valid.concat(list.filter(function(x) {
                  return !seen.has(x);
                }));
              } else LISTS[k] = list;
              store.db.ranking[k] = LISTS[k];
              return LISTS[k];
            }
            function foeOf(p, cfg, fighterId) {
              var id = Number(fighterId);
              if (BOTS[id] && BOTS[id].cfg === cfg.key) return Object.assign(BOTS[id], {
                key: id
              });
              var other = store.db.players[id];
              if (!other || id === p.player.id) return null;
              if (!listFor(p, cfg).includes("p:" + id)) return null;
              var st = stateOf(other, cfg);
              var teams = teamsOf(other, st, cfg, "def");
              return {
                key: "p:" + id,
                human: other,
                cfg: cfg.key,
                fighter_id: id,
                player_id: id,
                player_name: other.attr.team_name,
                icon: other.attr.icon,
                player_lv: other.attr.team_lv,
                win_count: st.winCount,
                server_id: 1,
                teams: teams,
                fight_value: fightPower(teams, cfg)
              };
            }
            function keyOfFoe(foe) {
              return foe.key !== void 0 ? foe.key : foe.fighter_id;
            }
            function stateOf(p, cfg) {
              var st = p[cfg.field];
              if (!st) st = p[cfg.field] = {
                used: 0,
                day: dayOf(now()),
                lastFightTime: 0,
                atk: null,
                def: null,
                history: [],
                nextHistoryId: 1,
                rank: 0,
                winCount: 0,
                lv: 0,
                pointAt: now(),
                pointStored: 0
              };
              var band = cfg.cross ? bandOf(p.attr.team_lv) : 0;
              var key = "p:" + p.player.id;
              if (st.lv !== band) {
                if (st.lv !== void 0 && st.lv !== band) {
                  var old = LISTS[cfg.key + ":" + st.lv];
                  if (old) {
                    var i = old.indexOf(key);
                    if (i >= 0) old.splice(i, 1);
                  }
                  st.rank = 0;
                }
                st.lv = band;
              }
              var list = listOf(cfg, band);
              if (!list.includes(key)) {
                var r = st.rank >= 1 && st.rank <= list.length + 1 ? st.rank : list.length + 1;
                list.splice(r - 1, 0, key);
              }
              st.rank = list.indexOf(key) + 1;
              var today = dayOf(now());
              if (st.day !== today) {
                st.day = today;
                st.used = 0;
              }
              for (var _i33 = 0, _arr0 = ["atk", "def"]; _i33 < _arr0.length; _i33++) {
                var f = _arr0[_i33];
                if (Array.isArray(st[f]) && st[f].length !== cfg.teamNum && !(cfg.key === "csArena" && f === "atk")) st[f] = null;
              }
              return st;
            }
            function listFor(p, cfg) {
              return listOf(cfg, cfg.cross ? bandOf(p.attr.team_lv) : 0);
            }
            function boughtExtra(p) {
              return (p.daily[BUY_KEY] || 0) * 3;
            }
            function remaining(p, st) {
              return DAILY_FIGHTS + boughtExtra(p) - st.used;
            }
            function shownCount(p, st) {
              return Math.max(0, Math.min(DAILY_FIGHTS, DAILY_FIGHTS - remaining(p, st)));
            }
            function ownedTeams(p, ids2d, cfg) {
              var out = [];
              for (var t = 0; t < cfg.teamNum; t++) out.push((ids2d && ids2d[t] || []).filter(function(id) {
                return p.heroes[id];
              }).map(function(id) {
                return p.heroes[id];
              }));
              return out;
            }
            function defaultTeams(p, cfg) {
              var sorted = Object.values(p.heroes).sort(function(a, b) {
                return heroPower(b) - heroPower(a);
              });
              var out = [];
              for (var t = 0; t < cfg.teamNum; t++) out.push(sorted.slice(t * 5, t * 5 + 5));
              if (cfg.banFmt) out[1] = [];
              return out;
            }
            function teamsOf(p, st, cfg, which) {
              var stored = st[which];
              return stored ? ownedTeams(p, stored, cfg) : defaultTeams(p, cfg);
            }
            function fightPower(teams, cfg) {
              return teams.slice(0, cfg.battles).reduce(function(s, tm) {
                return s + teamPower(tm);
              }, 0);
            }
            function heroJson(team) {
              return JSON.stringify(team.map(function(h) {
                return game.heroRecord(h);
              }));
            }
            function defField(cfg, n, team) {
              return cfg.banFmt && n > 1 ? "" : heroJson(team);
            }
            function myRecord(p, cfg, withAtk) {
              var st = stateOf(p, cfg);
              var def = teamsOf(p, st, cfg, "def");
              var r = {
                rank: st.rank,
                icon: p.attr.icon,
                win_count: st.winCount,
                player_lv: p.attr.team_lv,
                player_name: p.attr.team_name,
                player_id: p.player.id,
                fighter_id: p.player.id,
                fight_value: fightPower(def, cfg),
                server_id: 1
              };
              if (cfg.cross) r.team_num = cfg.teamNum;
              for (var n = 1; n <= cfg.teamNum; n++) r["def_heros_" + n] = st.def ? defField(cfg, n, def[n - 1]) : "";
              if (withAtk) for (var _n1 = 1; _n1 <= cfg.teamNum; _n1++) r["atk_heros_" + _n1] = st.atk && st.atk[_n1 - 1] ? st.atk[_n1 - 1].filter(function(id) {
                return p.heroes[id];
              }).join(",") : "";
              return r;
            }
            function botRecord(bot, cfg) {
              var list = LISTS[cfg.key + ":" + (cfg.cross ? bot.human ? bandOf(bot.human.attr.team_lv) : bandFromBot(bot, cfg) : 0)] || [];
              var r = {
                rank: list.indexOf(keyOfFoe(bot)) + 1,
                icon: bot.icon,
                win_count: bot.win_count,
                player_lv: bot.player_lv,
                player_name: bot.player_name,
                player_id: bot.player_id,
                fighter_id: bot.fighter_id,
                fight_value: bot.fight_value,
                server_id: bot.server_id
              };
              if (cfg.cross) r.team_num = cfg.teamNum;
              for (var n = 1; n <= cfg.teamNum; n++) r["def_heros_" + n] = defField(cfg, n, bot.teams[n - 1] || []);
              return r;
            }
            function bandFromBot(bot, cfg) {
              return BANDS[Math.floor((bot.fighter_id - cfg.idBase) / 1e3)];
            }
            function recordOfKey(p, cfg, key) {
              if (key === "p:" + p.player.id) return myRecord(p, cfg, false);
              if (typeof key === "string" && key.startsWith("p:")) {
                var f = foeOf(p, cfg, key.slice(2));
                return f ? botRecord(f, cfg) : null;
              }
              var bot = BOTS[key];
              return bot ? botRecord(bot, cfg) : null;
            }
            function hourPoint(cfg, rank) {
              var rows = Config.raw[cfg.table] || [];
              var row = rows.find(function(r) {
                return rank >= r.rank_start && rank <= r.rank_end;
              });
              return row ? row.point : 5;
            }
            function accrue(p, cfg) {
              var st = stateOf(p, cfg);
              var hours = Math.floor((now() - st.pointAt) / 3600);
              if (hours > 0) {
                st.pointStored = Math.min(POINT_CAP, st.pointStored + hours * hourPoint(cfg, st.rank));
                st.pointAt += hours * 3600;
              }
              return st;
            }
            function sessionMemo(s, cfg) {
              s.lastCross = cfg.key;
            }
            function infoOf(s, cfg) {
              var p = s.player;
              var st = accrue(p, cfg);
              if (cfg.cross) sessionMemo(s, cfg);
              store.save();
              var out = {
                rank: myRecord(p, cfg, true),
                fightCount: shownCount(p, st),
                lastFightTime: st.lastFightTime,
                hour_point: hourPoint(cfg, st.rank),
                total_point: st.pointStored
              };
              if (cfg.cross) Object.assign(out, {
                team_num: cfg.teamNum,
                arena_lv: st.lv,
                cur_rank: st.rank
              }, bandRange(st.lv));
              return out;
            }
            function matchOf(s, cfg) {
              var p = s.player;
              var st = stateOf(p, cfg);
              var list = listFor(p, cfg);
              var picks = [];
              for (var _i34 = 0, _arr1 = [1, 3, 6, 10, 15, 21]; _i34 < _arr1.length; _i34++) {
                var d = _arr1[_i34];
                var r = st.rank - d;
                if (r >= 1 && picks.length < 3) picks.push(r);
              }
              for (var _r19 = st.rank + 1; picks.length < 3 && _r19 <= list.length; _r19++) picks.push(_r19);
              var out = {};
              var _iterator89 = _createForOfIteratorHelper(picks.sort(function(a, b) {
                return a - b;
              })), _step89;
              try {
                for (_iterator89.s(); !(_step89 = _iterator89.n()).done; ) {
                  var _r20 = _step89.value;
                  var rec = recordOfKey(p, cfg, list[_r20 - 1]);
                  if (rec) out[_r20] = rec;
                }
              } catch (err) {
                _iterator89.e(err);
              } finally {
                _iterator89.f();
              }
              return out;
            }
            function foeInfoOf(s, cfg, foeId) {
              var id = Number(foeId);
              var foe = id === s.player.player.id ? null : foeOf(s.player, cfg, id);
              var rec = id === s.player.player.id ? myRecord(s.player, cfg, false) : foe ? botRecord(foe, cfg) : null;
              if (!rec) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7 " + foeId
              };
              return rec;
            }
            function setLineup(s, cfg, args) {
              var p = s.player;
              var st = stateOf(p, cfg);
              var type = Number(args[0]);
              var teams = [];
              for (var t = 0; t < cfg.teamNum; t++) {
                var ids = String(args[1 + t] || "").split(",").map(Number).filter(function(id) {
                  return id > 0 && p.heroes[id];
                });
                if (ids.length > 5) return {
                  error: "T\u1ED1i \u0111a 5 t\u01B0\u1EDBng m\u1ED7i \u0111\u1ED9i"
                };
                teams.push(ids);
              }
              if (!teams.some(function(t2) {
                return t2.length;
              })) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              if (cfg.key === "csArena" && type === 1) {
                st.atk = [teams[0], st.atk && st.atk[1] || []];
              } else if (type === 2) st.def = teams;
              else st.atk = teams;
              store.save();
              return {};
            }
            function addHistory(p, cfg, st, foe, wins, atkTeams, rankChange) {
              var n = Math.max(3, cfg.teamNum);
              var h = {
                id: st.nextHistoryId++,
                fight_data: "",
                create_time: now(),
                rank_change: rankChange,
                atk_icon: p.attr.icon,
                atk_id: p.player.id,
                atk_lv: p.attr.team_lv,
                atk_name: p.attr.team_name,
                atk_win_count: st.winCount,
                atk_server_id: 1,
                def_icon: foe.icon,
                def_id: foe.fighter_id,
                def_lv: foe.player_lv,
                def_name: foe.player_name,
                def_win_count: foe.win_count,
                def_server_id: foe.server_id,
                is_atk_win: wins.filter(function(x) {
                  return x === 1;
                }).length > wins.filter(function(x) {
                  return x === 2;
                }).length ? 1 : 2
              };
              for (var i = 1; i <= n; i++) {
                h["is_atk_win_" + i] = wins[i - 1] || 0;
                h["atk_heros_" + i] = JSON.stringify((atkTeams[i - 1] || []).map(function(x) {
                  return game.heroRecord(x);
                }));
                h["def_heros_" + i] = JSON.stringify((foe.teams[i - 1] || []).map(function(x) {
                  return game.heroRecord(x);
                }));
              }
              h.viewer_is_attacker = true;
              h.viewer_is_win = h.is_atk_win;
              h.viewer_rank_change = rankChange;
              st.history.unshift(h);
              if (st.history.length > HISTORY_MAX) st.history.length = HISTORY_MAX;
            }
            function canFight(p, st) {
              if (!p.god && remaining(p, st) <= 0) return "H\xF4m nay h\u1EBFt l\u01B0\u1EE3t khi\xEAu chi\u1EBFn";
              if (!p.god && st.lastFightTime && now() - st.lastFightTime < TIME_COLD) return "\u0110ang h\u1ED3i, ch\u01B0a th\u1EC3 khi\xEAu chi\u1EBFn";
              return null;
            }
            function settleFight(s, cfg, st, foe, wins, atk, countUse) {
              var p = s.player;
              var need = Math.floor(cfg.battles / 2) + 1;
              var w = wins.filter(function(x) {
                return x === 1;
              }).length, l = wins.filter(function(x) {
                return x === 2;
              }).length;
              var isWin = w >= need;
              var list = listFor(p, cfg);
              var myKey = "p:" + p.player.id;
              var oldRank = st.rank;
              var newRank = oldRank;
              var foeKey = keyOfFoe(foe);
              if (isWin) {
                var foeRank = list.indexOf(foeKey) + 1;
                if (foeRank >= 1 && foeRank < oldRank) {
                  list[foeRank - 1] = myKey;
                  list[oldRank - 1] = foeKey;
                  newRank = foeRank;
                }
                st.winCount += 1;
              } else if (foe.human) stateOf(foe.human, cfg).winCount += 1;
              else foe.win_count += 1;
              st.rank = newRank;
              if (countUse) {
                st.used += 1;
                st.lastFightTime = now();
              }
              var climb = oldRank - newRank;
              var gold = (isWin ? cfg.gold[0] : cfg.gold[1]) + (isWin ? climb * 50 : 0);
              var pt = (isWin ? cfg.point[0] : cfg.point[1]) + (isWin ? Math.min(30, climb) : 0);
              p.attr.gold += gold;
              p.attr[cfg.pointAttr] = (p.attr[cfg.pointAttr] || 0) + pt;
              addHistory(p, cfg, st, foe, wins, atk, climb);
              store.save();
              _callSpread(s.push, s, _toConsumableArray(game.attrPush(p)));
              return {
                isWin: isWin,
                w: w,
                l: l,
                climb: climb,
                newRank: newRank,
                gold: gold,
                pt: pt
              };
            }
            function fight(s, cfg, foeId, marker) {
              var p = s.player;
              var st = stateOf(p, cfg);
              var foe = foeOf(p, cfg, foeId);
              if (!foe) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y \u0111\u1ED1i th\u1EE7"
              };
              var bad = canFight(p, st);
              if (bad) return {
                error: bad
              };
              var atk = teamsOf(p, st, cfg, "atk");
              if (marker === "NRLOCAL") {
                var battles = [];
                for (var i = 0; i < cfg.battles; i++) {
                  var a = atk[i] || [], d = foe.teams[i] || [];
                  if (!a.length) return {
                    error: "\u0110\u1ED9i " + (i + 1) + " ch\u01B0a c\xF3 Ninja ra tr\u1EADn"
                  };
                  if (!d.length) return {
                    error: "\u0110\u1ED1i th\u1EE7 ch\u01B0a c\xF3 \u0111\u1ED9i " + (i + 1)
                  };
                  battles.push({
                    seed: Math.floor(Math.random() * 2e9),
                    report: {
                      cmd: "CrossFightReport",
                      arg: cfg.key + ":" + i
                    },
                    hp_timeout: true,
                    chain: true,
                    atk_heros: heroJson(a),
                    def_heros: heroJson(d),
                    atk_name: p.attr.team_name,
                    atk_lv: p.attr.team_lv,
                    def_name: foe.player_name,
                    def_lv: foe.player_lv
                  });
                }
                st.used += 1;
                st.lastFightTime = now();
                p.crossPending = {
                  board: cfg.key,
                  foeId: foe.fighter_id,
                  n: battles.length,
                  results: [],
                  at: now()
                };
                store.save();
                return {
                  local: 1,
                  need: Math.floor(battles.length / 2) + 1,
                  battles: battles
                };
              }
              var wins = [];
              var need = Math.floor(cfg.battles / 2) + 1;
              var w = 0, l = 0;
              for (var _i35 = 0; _i35 < cfg.battles && w < need && l < need; _i35++) {
                var win = rollWin(teamPower(atk[_i35] || []), teamPower(foe.teams[_i35] || []));
                wins.push(win ? 1 : 2);
                if (win) w++;
                else l++;
              }
              var r = settleFight(s, cfg, st, foe, wins, atk, true);
              return {
                error: (r.isWin ? "TH\u1EAENG " : "THUA ") + r.w + "-" + r.l + (r.climb ? " \xB7 l\xEAn " + r.climb + " h\u1EA1ng (h\u1EA1ng " + r.newRank + ")" : "") + " \xB7 +" + r.gold + " v\xE0ng, +" + r.pt + " \u0111i\u1EC3m. (B\u1EA3n local kh\xF4ng c\xF3 video tr\u1EADn \u0111\u1EA5u)"
              };
            }
            function crossReport(s, _ref214) {
              var _ref215 = _slicedToArray(_ref214, 2), arg = _ref215[0], isWin = _ref215[1];
              var p = s.player, pend = p.crossPending;
              if (!pend) return {};
              var _String$split = String(arg).split(":"), _String$split2 = _slicedToArray(_String$split, 2), key = _String$split2[0], k = _String$split2[1];
              if (key !== pend.board || Number(k) !== pend.results.length) return {};
              pend.results.push(Number(isWin) === 1 ? 1 : 2);
              var need = Math.floor(pend.n / 2) + 1;
              var w = pend.results.filter(function(x) {
                return x === 1;
              }).length, l = pend.results.length - w;
              if (w < need && l < need && pend.results.length < pend.n) {
                store.save();
                return {};
              }
              p.crossPending = null;
              var cfg = BOARDS[pend.board];
              var foe = cfg && foeOf(p, cfg, pend.foeId);
              if (!foe) {
                store.save();
                return {};
              }
              var st = stateOf(p, cfg);
              var r = settleFight(s, cfg, st, foe, pend.results, teamsOf(p, st, cfg, "atk"), false);
              return {
                data: {
                  isWin: r.isWin ? 1 : 0,
                  rank: r.newRank,
                  gold: r.gold,
                  point: r.pt
                }
              };
            }
            function rankOf(s, cfg, level) {
              var p = s.player;
              stateOf(p, cfg);
              var lv2 = cfg.cross ? BANDS.includes(Number(level)) ? Number(level) : bandOf(p.attr.team_lv) : 0;
              var list = listOf(cfg, lv2);
              var ranks = {};
              for (var r = 1; r <= Math.min(50, list.length); r++) {
                var rec = recordOfKey(p, cfg, list[r - 1]);
                if (rec) ranks[r] = rec;
              }
              var mine = list.indexOf("p:" + p.player.id) + 1;
              if (mine > 50) ranks[mine] = myRecord(p, cfg, false);
              return {
                ranks: ranks
              };
            }
            function clearCd(s, cfg) {
              var p = s.player;
              var st = stateOf(p, cfg);
              var cost = Number(Config.globalVar[cfg.cd] || 50);
              if (p.attr.stone < cost) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.stone -= cost;
              st.lastFightTime = 0;
              store.save();
              return {
                data: {},
                pushes: [game.attrPush(p)]
              };
            }
            function receivePoint(s, cfg) {
              var p = s.player;
              var st = accrue(p, cfg);
              var point = st.pointStored;
              if (point > 0) {
                p.attr[cfg.pointAttr] = (p.attr[cfg.pointAttr] || 0) + point;
                st.pointStored = 0;
              }
              store.save();
              return {
                data: {
                  point: point,
                  left_point: 0
                },
                pushes: [game.attrPush(p)]
              };
            }
            function allRankInfo(s, cfg) {
              var p = s.player;
              var st = stateOf(p, cfg);
              sessionMemo(s, cfg);
              var out = {
                my_info: Object.assign({
                  cur_rank: st.rank,
                  lv: st.lv
                }, bandRange(st.lv))
              };
              for (var _i36 = 0, _BANDS = BANDS; _i36 < _BANDS.length; _i36++) {
                var _lv2 = _BANDS[_i36];
                var list = listOf(cfg, _lv2);
                var topId = list[0];
                var top = BOTS[topId] || {
                  icon: 10020,
                  server_id: 1,
                  player_name: p.attr.team_name
                };
                var mineTop = topId === "p:" + p.player.id;
                out["seg_" + _lv2] = Object.assign({
                  lv: _lv2,
                  isCanJoin: _lv2 === st.lv,
                  data: {
                    icon: mineTop ? p.attr.icon : top.icon,
                    server_id: mineTop ? 1 : top.server_id,
                    player_name: mineTop ? p.attr.team_name : top.player_name
                  }
                }, bandRange(_lv2));
              }
              return out;
            }
            var H = {};
            Object.defineProperty(H, "_gmSetRank", {
              enumerable: false,
              value: function value(p, rank) {
                var out = {};
                for (var _i37 = 0, _Object$values2 = Object.values(BOARDS); _i37 < _Object$values2.length; _i37++) {
                  var cfg = _Object$values2[_i37];
                  var st = stateOf(p, cfg), list = listFor(p, cfg), key = "p:" + p.player.id;
                  list.splice(list.indexOf(key), 1);
                  list.splice(Math.max(0, Math.min(list.length, rank - 1)), 0, key);
                  st.rank = list.indexOf(key) + 1;
                  out[cfg.key] = st.rank;
                }
                store.save();
                return out;
              }
            });
            var NO_VIDEO = {
              error: "Tr\u1EADn n\xE0y kh\xF4ng c\xF3 video (b\u1EA3n local ch\u1EC9 t\xEDnh k\u1EBFt qu\u1EA3)"
            };
            function register(prefix, cfg, names) {
              H[names.info] = function(s) {
                return infoOf(s, cfg);
              };
              H[names.match] = function(s) {
                return matchOf(s, cfg);
              };
              H[names.player] = function(s, a) {
                return foeInfoOf(s, cfg, cfg.cross ? a[2] : a[0]);
              };
              H[names.set] = function(s, a) {
                return setLineup(s, cfg, a);
              };
              H[names.fight] = function(s, a) {
                return fight(s, cfg, cfg.cross ? a[1] : a[0], cfg.cross ? a[2] : a[1]);
              };
              H[names.history] = function(s) {
                return {
                  history: stateOf(s.player, cfg).history
                };
              };
              H[names.historyInfo] = function() {
                return NO_VIDEO;
              };
              H[names.rank] = function(s, a) {
                return rankOf(s, cfg, a && a[0]);
              };
              H[names.clear] = function(s) {
                return clearCd(s, cfg);
              };
              if (names.all) H[names.all] = function(s) {
                return allRankInfo(s, cfg);
              };
            }
            register("", BOARDS.shadow, {
              info: "DarkArenaInfo",
              match: "MatcDarkhFighters",
              player: "PlayerDarkArenaInfo",
              set: "SetDarkArenaLineup",
              fight: "DarkArenaFight",
              history: "DarkArenaFightHistory",
              historyInfo: "DarkArenaFightHistoryInfo",
              rank: "DarkArenaRank",
              clear: "ClearDarkArenaFightCD"
            });
            register("", BOARDS.csShadow, {
              info: "CrossDarkArenaInfo",
              match: "CrossMatcDarkhFighters",
              player: "CrossPlayerDarkArenaInfo",
              set: "CrossSetDarkArenaLineup",
              fight: "CrossDarkArenaFight",
              history: "CrossDarkArenaFightHistory",
              historyInfo: "CrossDarkArenaFightHistoryInfo",
              rank: "CrossDarkArenaRank",
              clear: "CrossClearDarkArenaFightCD",
              all: "CrossDarkArenaAllRankInfo"
            });
            register("", BOARDS.csArena, {
              info: "CrossArenaInfo",
              match: "CrossMatchArenaFighters",
              player: "CrossPlayerArenaInfo",
              set: "CrossSetArenaLineup",
              fight: "CrossArenaFight",
              history: "CrossArenaFightHistory",
              historyInfo: "CrossArenaFightHistoryInfo",
              rank: "CrossArenaRank",
              clear: "CrossClearArenaFightCD",
              all: "CrossArenaAllRankInfo"
            });
            H.CrossFightReport = crossReport;
            H.ReceiceDarkArenaRecordPoint = function(s) {
              return receivePoint(s, BOARDS.shadow);
            };
            H.CrossReceiceDarkArenaRecordPoint = function(s) {
              return receivePoint(s, BOARDS[s.lastCross] || BOARDS.csShadow);
            };
            var CANDY_ID = 10210;
            var CANDY_REWARD = 20;
            var CANDY_IN_BAG = false;
            var STARTER_KEYS = 10;
            var ROOMS = {};
            var ROOM_OF = {};
            var nextRaidId = 1;
            var BOT_BASE = 8e5;
            var BOSS_MULT = [0.7, 1, 1.4];
            function raidOf(p) {
              if (!p.raid) p.raid = {
                keys: STARTER_KEYS,
                candy: 0,
                day: dayOf(now())
              };
              var r = p.raid;
              if (r.day !== dayOf(now())) {
                r.day = dayOf(now());
                if (r.keys < 5) r.keys = 5;
              }
              return r;
            }
            function humanOf(id) {
              return store.db.players[id] || null;
            }
            function roomView(room) {
              return {
                state: room.state,
                hostId: room.hostId,
                raidId: room.raidId,
                code: room.code,
                bossId: room.bossId,
                damage: room.damage,
                win: room.win,
                members: room.members.map(function(m) {
                  var hp = m.bot ? null : humanOf(m.playerId);
                  return {
                    playerId: m.playerId,
                    name: m.name,
                    icon: m.icon,
                    level: m.level,
                    heroId: m.heroId,
                    heroQuality: m.heroQuality,
                    hasEntryKey: m.bot ? true : !!(hp && raidOf(hp).keys >= 1)
                  };
                })
              };
            }
            function raidReply(p) {
              var code = ROOM_OF[p.player.id];
              var room = code ? ROOMS[code] : null;
              return {
                room: room ? roomView(room) : null,
                keyCount: raidOf(p).keys,
                serverNow: Date.now()
              };
            }
            function memberOf(p) {
              return {
                playerId: p.player.id,
                name: p.attr.team_name,
                icon: p.attr.icon,
                level: p.attr.team_lv,
                heroId: 0,
                heroQuality: 1,
                hasEntryKey: true
              };
            }
            function newCode() {
              var c;
              do {
                c = String(1e5 + Math.floor(Math.random() * 9e5));
              } while (ROOMS[c]);
              return c;
            }
            function myRoom(p) {
              var code = ROOM_OF[p.player.id];
              return code ? ROOMS[code] : null;
            }
            function dropFromRoom(room, playerId) {
              room.members = room.members.filter(function(m2) {
                return m2.playerId !== playerId;
              });
              delete ROOM_OF[playerId];
              var human = room.members.find(function(m2) {
                return !m2.bot;
              });
              if (!human) {
                var _iterator90 = _createForOfIteratorHelper(room.members), _step90;
                try {
                  for (_iterator90.s(); !(_step90 = _iterator90.n()).done; ) {
                    var m = _step90.value;
                    delete ROOM_OF[m.playerId];
                  }
                } catch (err) {
                  _iterator90.e(err);
                } finally {
                  _iterator90.f();
                }
                delete ROOMS[room.code];
                return;
              }
              if (room.hostId === playerId) room.hostId = human.playerId;
            }
            var H_RAID = {};
            H_RAID.RaidInfo = function(s) {
              return raidReply(s.player);
            };
            H_RAID.RaidCreate = function(s, _ref216) {
              var _ref217 = _slicedToArray(_ref216, 1), bossId = _ref217[0];
              var p = s.player, r = raidOf(p);
              if (myRoom(p)) return {
                error: "B\u1EA1n \u0111ang \u1EDF trong m\u1ED9t ph\xF2ng Raid"
              };
              if (r.keys < 1) return {
                error: "C\u1EA7n \xEDt nh\u1EA5t 1 ch\xECa kho\xE1 s\u1EAFt"
              };
              var b = Math.max(1, Math.min(3, Number(bossId) || 1));
              var room = {
                raidId: nextRaidId++,
                code: newCode(),
                hostId: p.player.id,
                bossId: b,
                state: "waiting",
                damage: 0,
                win: false,
                members: [memberOf(p)]
              };
              var rnd = mulberry32(room.raidId * 7919);
              var pool = heroPool();
              for (var i = 0; i < 2; i++) {
                var hid = pool[Math.floor(rnd() * pool.length)];
                var q = Math.max(1, Math.min(17, Math.round(p.attr.team_lv / 15)));
                room.members.push({
                  bot: true,
                  playerId: BOT_BASE + room.raidId * 10 + i,
                  name: NAME_A[Math.floor(rnd() * NAME_A.length)] + " " + NAME_B[Math.floor(rnd() * NAME_B.length)],
                  icon: hid,
                  level: Math.max(10, p.attr.team_lv - 2 - i),
                  heroId: hid,
                  heroQuality: q,
                  heroLv: Math.max(1, Math.min(Config.maxHeroLevel, p.attr.team_lv * 3)),
                  hasEntryKey: true
                });
              }
              ROOMS[room.code] = room;
              ROOM_OF[p.player.id] = room.code;
              return raidReply(p);
            };
            H_RAID.RaidJoin = function(s, _ref218) {
              var _ref219 = _slicedToArray(_ref218, 1), code = _ref219[0];
              var p = s.player, r = raidOf(p);
              if (myRoom(p)) return {
                error: "B\u1EA1n \u0111ang \u1EDF trong m\u1ED9t ph\xF2ng Raid"
              };
              var room = ROOMS[String(code).trim()];
              if (!room) return {
                error: "Kh\xF4ng c\xF3 ph\xF2ng " + code
              };
              if (room.state !== "waiting") return {
                error: "Ph\xF2ng \u0111\xE3 b\u1EAFt \u0111\u1EA7u"
              };
              if (room.members.length >= 5) return {
                error: "Ph\xF2ng \u0111\xE3 \u0111\u1EE7 5 ng\u01B0\u1EDDi"
              };
              if (r.keys < 1) return {
                error: "C\u1EA7n \xEDt nh\u1EA5t 1 ch\xECa kho\xE1 s\u1EAFt"
              };
              var bot = room.members.find(function(m) {
                return m.bot;
              });
              if (bot && room.members.length >= 5) room.members.splice(room.members.indexOf(bot), 1);
              room.members.push(memberOf(p));
              ROOM_OF[p.player.id] = room.code;
              return raidReply(p);
            };
            H_RAID.RaidSelect = function(s, _ref220) {
              var _ref221 = _slicedToArray(_ref220, 1), heroId = _ref221[0];
              var p = s.player;
              var room = myRoom(p);
              if (!room) return {
                error: "B\u1EA1n ch\u01B0a \u1EDF trong ph\xF2ng"
              };
              if (room.state !== "waiting") return {
                error: "Ph\xF2ng \u0111\xE3 b\u1EAFt \u0111\u1EA7u"
              };
              var h = p.heroes[Number(heroId)];
              if (!h) return {
                error: "B\u1EA1n kh\xF4ng c\xF3 ninja n\xE0y"
              };
              var m = room.members.find(function(x) {
                return x.playerId === p.player.id;
              });
              m.heroId = h.hero_id;
              m.heroQuality = h.quality;
              return raidReply(p);
            };
            function bossHp(room, host) {
              var ref = heroPower({
                hero_id: 10020,
                quality: Math.max(1, Math.min(17, Math.round(host.attr.team_lv / 15))),
                lv: Math.max(1, Math.min(Config.maxHeroLevel, host.attr.team_lv * 3))
              });
              return ref * 3 * room.members.length * BOSS_MULT[room.bossId - 1];
            }
            H_RAID.RaidStart = function(s) {
              var p = s.player;
              var room = myRoom(p);
              if (!room) return {
                error: "B\u1EA1n ch\u01B0a \u1EDF trong ph\xF2ng"
              };
              if (room.hostId !== p.player.id) return {
                error: "Ch\u1EC9 ch\u1EE7 ph\xF2ng \u0111\u01B0\u1EE3c b\u1EAFt \u0111\u1EA7u"
              };
              if (room.state !== "waiting") return {
                error: "Ph\xF2ng \u0111\xE3 b\u1EAFt \u0111\u1EA7u"
              };
              if (room.members.length < 2) return {
                error: "C\u1EA7n \xEDt nh\u1EA5t 2 ng\u01B0\u1EDDi"
              };
              var humans = [];
              var _iterator91 = _createForOfIteratorHelper(room.members), _step91;
              try {
                for (_iterator91.s(); !(_step91 = _iterator91.n()).done; ) {
                  var m = _step91.value;
                  if (!m.heroId) return {
                    error: m.name + " ch\u01B0a ch\u1ECDn ninja"
                  };
                  if (!m.bot) {
                    var _hp = humanOf(m.playerId);
                    if (!_hp || raidOf(_hp).keys < 1) return {
                      error: m.name + " thi\u1EBFu ch\xECa kho\xE1 s\u1EAFt"
                    };
                    humans.push({
                      m: m,
                      hp: _hp
                    });
                  }
                }
              } catch (err) {
                _iterator91.e(err);
              } finally {
                _iterator91.f();
              }
              var dmg = 0;
              var _iterator92 = _createForOfIteratorHelper(room.members), _step92;
              try {
                for (_iterator92.s(); !(_step92 = _iterator92.n()).done; ) {
                  var _m2 = _step92.value;
                  var _hp2 = _m2.bot ? null : humanOf(_m2.playerId);
                  var h = _hp2 ? _hp2.heroes[_m2.heroId] : {
                    hero_id: _m2.heroId,
                    lv: _m2.heroLv,
                    quality: _m2.heroQuality
                  };
                  dmg += Math.round(heroPower(h) * 3 * (0.7 + Math.random() * 0.6));
                }
              } catch (err) {
                _iterator92.e(err);
              } finally {
                _iterator92.f();
              }
              room.damage = dmg;
              room.win = dmg >= bossHp(room, p);
              room.state = "done";
              for (var _i38 = 0, _humans = humans; _i38 < _humans.length; _i38++) {
                var hp = _humans[_i38].hp;
                var r = raidOf(hp);
                r.keys -= 1;
                if (room.win) {
                  r.candy += CANDY_REWARD;
                  if (CANDY_IN_BAG) game.addItem(hp, CANDY_ID, CANDY_REWARD);
                }
              }
              store.save();
              var pushes = [];
              if (room.win && CANDY_IN_BAG) pushes.push(["Item", {
                item: {
                  item_id: CANDY_ID,
                  amount: p.items[CANDY_ID]
                }
              }]);
              return {
                data: raidReply(p),
                pushes: pushes
              };
            };
            H_RAID.RaidLeave = function(s) {
              var p = s.player;
              var room = myRoom(p);
              if (room) dropFromRoom(room, p.player.id);
              return raidReply(p);
            };
            H_RAID.RaidReplay = function() {
              return {
                error: "B\u1EA3n local kh\xF4ng c\xF3 replay Raid"
              };
            };
            var LUCKY_ID = 9001;
            var LUCKY = {
              gold_cost: 2e4,
              stone_cost: 20,
              item_id: 40010,
              item_amount: 1,
              limit: 200,
              disc: 0.9
            };
            var A = {
              ITEM: 1,
              EQUIP: 2,
              GOLD: 3,
              STONE: 4,
              SP: 5,
              PK: 6,
              PK2: 7,
              TEAMEXP: 10
            };
            function soul(hid) {
              return Config.soulItemOfHero[hid];
            }
            function wheelDef() {
              var raw = {
                1: [[A.GOLD, 0, 2e4, 30], [A.GOLD, 0, 5e4, 15], [A.GOLD, 0, 15e4, 4], [A.SP, 0, 10, 14], [A.ITEM, 10010, 1, 8], [A.ITEM, 10090, 1, 8], [A.PK, 0, 20, 8], [A.PK2, 0, 20, 8], [A.TEAMEXP, 0, 500, 8], [A.STONE, 0, 20, 5], [A.ITEM, 40010, 2, 6], [A.EQUIP, 20004, 1, 6]],
                2: [[A.STONE, 0, 30, 25], [A.STONE, 0, 80, 12], [A.STONE, 0, 300, 3], [A.GOLD, 0, 2e5, 15], [A.SP, 0, 30, 12], [A.ITEM, 10100, 1, 8], [A.ITEM, 10130, 1, 8], [A.PK, 0, 60, 8], [A.PK2, 0, 60, 8], [A.ITEM, soul(10540), 5, 6], [A.ITEM, soul(10130), 5, 8], [A.TEAMEXP, 0, 2e3, 6]],
                3: [[A.GOLD, 0, 3e4, 25], [A.STONE, 0, 15, 15], [A.SP, 0, 10, 12], [A.ITEM, 10010, 1, 10], [A.ITEM, 10090, 1, 10], [A.ITEM, 40010, 3, 8], [A.PK, 0, 25, 8], [A.PK2, 0, 25, 8], [A.EQUIP, 20003, 1, 6], [A.ITEM, soul(10370), 3, 6], [A.TEAMEXP, 0, 800, 6], [A.ITEM, 10100, 1, 6]]
              };
              var items = [];
              for (var _i39 = 0, _arr10 = [1, 2, 3]; _i39 < _arr10.length; _i39++) {
                var tab = _arr10[_i39];
                var seq = 0;
                var _iterator93 = _createForOfIteratorHelper(raw[tab]), _step93;
                try {
                  for (_iterator93.s(); !(_step93 = _iterator93.n()).done; ) {
                    var _step93$value = _slicedToArray(_step93.value, 4), t = _step93$value[0], id = _step93$value[1], amount = _step93$value[2], weight = _step93$value[3];
                    if (t === A.ITEM && !Config.item[id]) continue;
                    if (t === A.EQUIP && !Config.equip[id]) continue;
                    items.push({
                      lucky_type: tab,
                      seq: ++seq,
                      item_type: t,
                      item_id: id,
                      item_amount: amount,
                      weight: weight
                    });
                  }
                } catch (err) {
                  _iterator93.e(err);
                } finally {
                  _iterator93.f();
                }
              }
              return items;
            }
            var WHEEL = wheelDef();
            function wheelBasic() {
              return {
                id: LUCKY_ID,
                name: "x;V\xF2ng Quay May M\u1EAFn",
                gold_enable: 1,
                item_enable: 1,
                stone_enable: 1,
                gold_cost: LUCKY.gold_cost,
                stone_cost: LUCKY.stone_cost,
                item_id: LUCKY.item_id,
                item_amount: LUCKY.item_amount,
                descble: "$Quy t\u1EAFc;1. Quay b\u1EB1ng v\xE0ng, kim c\u01B0\u01A1ng ho\u1EB7c v\xE9 c\xE0n qu\xE9t;2. Quay 10 l\u1EA7n \u0111\u01B0\u1EE3c gi\u1EA3m gi\xE1 10%;3. M\u1ED7i lo\u1EA1i t\u1ED1i \u0111a " + LUCKY.limit + " l\u01B0\u1EE3t m\u1ED7i ng\xE0y;4. Ph\u1EA7n th\u01B0\u1EDFng g\u1EEDi th\u1EB3ng v\xE0o t\xFAi \u0111\u1ED3",
                gold_limit: LUCKY.limit,
                item_limit: LUCKY.limit,
                stone_limit: LUCKY.limit
              };
            }
            function luckyOf(p) {
              if (!p.lucky) p.lucky = {
                day: dayOf(now()),
                gold: 0,
                item: 0,
                stone: 0,
                logs: []
              };
              if (p.lucky.day !== dayOf(now())) Object.assign(p.lucky, {
                day: dayOf(now()),
                gold: 0,
                item: 0,
                stone: 0
              });
              return p.lucky;
            }
            var TAB_KEY = {
              1: "gold",
              2: "stone",
              3: "item"
            };
            var TREE_ID = 9002;
            var TREE = {
              stone_cost: 20,
              limit: 200
            };
            function treeItems() {
              var gold = require_dailygift()._gold();
              var day = Math.floor((now() + 25200) / 86400);
              var hs = function hs2(n) {
                return soul(gold[(day * 6151 + n * 104729) % gold.length]);
              };
              var raw = [[A.ITEM, hs(1), 10, 8], [A.ITEM, hs(2), 5, 14], [A.ITEM, 10430, 1, 10], [A.ITEM, 10420, 2, 14], [A.ITEM, 10140, 5, 12], [A.ITEM, 10210, 10, 10], [A.ITEM, 10230, 10, 10], [A.STONE, 0, 50, 12], [A.GOLD, 0, 1e5, 16], [A.SP, 0, 30, 12], [A.ITEM, 40010, 3, 12], [A.TEAMEXP, 0, 1e3, 8]];
              return raw.filter(function(_ref222) {
                var _ref223 = _slicedToArray(_ref222, 2), t = _ref223[0], id = _ref223[1];
                return !(t === A.ITEM && !Config.item[id]);
              }).map(function(_ref224, i) {
                var _ref225 = _slicedToArray(_ref224, 4), t = _ref225[0], id = _ref225[1], amount = _ref225[2], weight = _ref225[3];
                return {
                  lucky_type: 2,
                  seq: i + 1,
                  item_type: t,
                  item_id: id,
                  item_amount: amount,
                  weight: weight
                };
              });
            }
            function treeBasic() {
              return {
                id: TREE_ID,
                name: "x;C\xE2y Th\u1EA7n",
                gold_enable: 0,
                item_enable: 0,
                stone_enable: 1,
                gold_cost: 0,
                stone_cost: TREE.stone_cost,
                item_id: 0,
                item_amount: 0,
                descble: "$Quy t\u1EAFc;1. M\u1ED7i l\u1EA7n l\u1EAFc c\xE2y t\u1ED1n " + TREE.stone_cost + " kim c\u01B0\u01A1ng;2. Ph\u1EA7n th\u01B0\u1EDFng g\u1EEDi th\u1EB3ng v\xE0o t\xFAi \u0111\u1ED3;3. T\u1ED1i \u0111a " + TREE.limit + " l\u1EA7n m\u1ED7i ng\xE0y;4. Hai qu\u1EA3 h\u1ED3n t\u01B0\u1EDBng Ch\xECa Kh\xF3a V\xE0ng \u0111\u1ED5i m\u1ED7i ng\xE0y",
                gold_limit: 0,
                item_limit: 0,
                stone_limit: TREE.limit
              };
            }
            function treeOf(p) {
              if (!p.tree || p.tree.day !== dayOf(now())) p.tree = {
                day: dayOf(now()),
                used: 0,
                logs: p.tree && p.tree.logs || []
              };
              return p.tree;
            }
            var NOEL_ID = 9004;
            var NOEL = {
              stone_cost: 20,
              limit: 200,
              disc: 0.9
            };
            function noelItems() {
              var raw = [[A.STONE, 0, 50, 20], [A.STONE, 0, 200, 4], [A.GOLD, 0, 1e5, 18], [A.GOLD, 0, 3e5, 6], [A.SP, 0, 30, 14], [A.ITEM, 10190, 3, 14], [A.ITEM, 10190, 10, 6], [A.ITEM, 40010, 3, 10], [A.TEAMEXP, 0, 1500, 8], [A.ITEM, 10100, 1, 6], [A.ITEM, 10130, 1, 6], [A.PK, 0, 40, 8]];
              var out = [];
              var seq = 0;
              for (var _i40 = 0, _raw = raw; _i40 < _raw.length; _i40++) {
                var _raw$_i = _slicedToArray(_raw[_i40], 4), t = _raw$_i[0], id = _raw$_i[1], amount = _raw$_i[2], weight = _raw$_i[3];
                if (t === A.ITEM && !Config.item[id]) continue;
                out.push({
                  lucky_type: 4,
                  seq: ++seq,
                  item_type: t,
                  item_id: id,
                  item_amount: amount,
                  weight: weight
                });
              }
              return out;
            }
            function noelBasic() {
              return {
                id: NOEL_ID,
                name: "x;V\xF2ng Quay Gi\xE1ng Sinh",
                noel_enable: 1,
                gold_enable: 0,
                item_enable: 0,
                stone_enable: 1,
                gold_cost: 0,
                stone_cost: NOEL.stone_cost,
                item_id: 0,
                item_amount: 0,
                descble: "$Quy t\u1EAFc;1. M\u1ED7i ng\xE0y c\xF3 1 l\u01B0\u1EE3t quay mi\u1EC5n ph\xED (l\xE0m m\u1EDBi l\xFAc 0h);2. C\xE1c l\u01B0\u1EE3t sau t\u1ED1n " + NOEL.stone_cost + " kim c\u01B0\u01A1ng;3. Quay 10 l\u1EA7n \u0111\u01B0\u1EE3c gi\u1EA3m gi\xE1 10%;4. T\u1ED1i \u0111a " + NOEL.limit + " l\u01B0\u1EE3t m\u1ED7i ng\xE0y;5. Ph\u1EA7n th\u01B0\u1EDFng g\u1EEDi th\u1EB3ng v\xE0o t\xFAi \u0111\u1ED3",
                gold_limit: 0,
                item_limit: 0,
                stone_limit: NOEL.limit
              };
            }
            function noelOf(p) {
              if (!p.noel || p.noel.day !== dayOf(now())) p.noel = {
                day: dayOf(now()),
                used: 0,
                free: 0,
                logs: p.noel && p.noel.logs || []
              };
              return p.noel;
            }
            function noelSpin(s, times) {
              var _n$logs;
              var p = s.player, n = noelOf(p);
              times = Number(times) === 10 ? 10 : 1;
              if (!p.god && n.used + times > NOEL.limit) return {
                error: "H\u1EBFt l\u01B0\u1EE3t quay h\xF4m nay"
              };
              var pushes = [];
              var useFree = times === 1 && !n.free;
              if (!useFree && !p.god) {
                var c = Math.ceil(NOEL.stone_cost * (times === 10 ? 10 * NOEL.disc : 1));
                if (p.attr.stone < c) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= c;
              }
              if (useFree) n.free = 1;
              var rows = noelItems(), logs = [], rewards = [];
              for (var i = 0; i < times; i++) {
                var r = game.pickWeighted(rows);
                rewards.push({
                  type: r.item_type,
                  item_id: r.item_id,
                  amount: r.item_amount
                });
                logs.push({
                  seq: r.seq,
                  item: r.item_id,
                  player_name: p.attr.team_name
                });
              }
              n.used += times;
              (_n$logs = n.logs).push.apply(_n$logs, logs);
              if (n.logs.length > 50) n.logs.splice(0, n.logs.length - 50);
              _callSpread(pushes.push, pushes, _toConsumableArray(game.grantAll(p, rewards)));
              store.save();
              return {
                data: {
                  logs: logs
                },
                pushes: pushes
              };
            }
            H_RAID.LuckyInfo = function() {
              var t = treeItems();
              var r = {
                luckys: _defineProperty(_defineProperty({}, LUCKY_ID, wheelBasic()), TREE_ID, treeBasic()),
                items: _defineProperty(_defineProperty({}, LUCKY_ID, WHEEL.map(function(_a) {
                  var _b = _a, weight = _b.weight, it = __objRest(_b, ["weight"]);
                  return it;
                })), TREE_ID, t.map(function(_c) {
                  var _d = _c, weight = _d.weight, it = __objRest(_d, ["weight"]);
                  return it;
                }))
              };
              if (game.noelOn()) {
                r.luckys[NOEL_ID] = noelBasic();
                r.items[NOEL_ID] = noelItems().map(function(_e) {
                  var _f = _e, weight = _f.weight, it = __objRest(_f, ["weight"]);
                  return it;
                });
              }
              return r;
            };
            H_RAID.PlayerLuckyInfo = function(s, _ref226) {
              var _ref227 = _slicedToArray(_ref226, 1), id = _ref227[0];
              if (Number(id) === NOEL_ID) {
                var n = noelOf(s.player);
                return {
                  gold: 0,
                  item: 0,
                  stone: n.used,
                  free: n.free ? 0 : 1
                };
              }
              if (Number(id) === TREE_ID) return {
                gold: 0,
                item: 0,
                stone: treeOf(s.player).used
              };
              var l = luckyOf(s.player);
              return {
                gold: l.gold,
                item: l.item,
                stone: l.stone
              };
            };
            H_RAID.LuckyLogs = function(s) {
              return {
                logs: luckyOf(s.player).logs.slice(-20)
              };
            };
            function shakeTree(s) {
              var p = s.player, t = treeOf(p);
              if (!p.god && t.used >= TREE.limit) return {
                error: "H\u1EBFt l\u01B0\u1EE3t l\u1EAFc c\xE2y h\xF4m nay"
              };
              if (!p.god) {
                if (p.attr.stone < TREE.stone_cost) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= TREE.stone_cost;
              }
              var r = game.pickWeighted(treeItems());
              t.used += 1;
              var log = {
                seq: r.seq,
                item: r.item_id,
                player_name: p.attr.team_name
              };
              t.logs.push(log);
              if (t.logs.length > 50) t.logs.splice(0, t.logs.length - 50);
              var pushes = game.grantAll(p, [{
                type: r.item_type,
                item_id: r.item_id,
                amount: r.item_amount
              }]);
              store.save();
              return {
                data: {
                  logs: [log]
                },
                pushes: pushes
              };
            }
            H_RAID.Lucky = function(s, _ref228) {
              var _l$logs;
              var _ref229 = _slicedToArray(_ref228, 3), id = _ref229[0], tab = _ref229[1], times = _ref229[2];
              if (Number(id) === TREE_ID) return shakeTree(s);
              if (Number(id) === NOEL_ID) return game.noelOn() ? noelSpin(s, times) : {
                error: "V\xF2ng quay \u0111\xE3 k\u1EBFt th\xFAc"
              };
              var p = s.player, l = luckyOf(p);
              if (Number(id) !== LUCKY_ID) return {
                error: "V\xF2ng quay \u0111\xE3 k\u1EBFt th\xFAc"
              };
              tab = Number(tab);
              times = Number(times) === 10 ? 10 : 1;
              var k = TAB_KEY[tab];
              if (!k) return {
                error: "Tab kh\xF4ng h\u1EE3p l\u1EC7"
              };
              if (l[k] + times > LUCKY.limit) return {
                error: "H\u1EBFt l\u01B0\u1EE3t quay h\xF4m nay"
              };
              var mult = times === 10 ? 10 * LUCKY.disc : 1;
              var pushes = [];
              if (tab === 1) {
                var c = LUCKY.gold_cost * mult;
                if (p.attr.gold < c) return {
                  error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
                };
                p.attr.gold -= c;
              } else if (tab === 2) {
                var _c3 = LUCKY.stone_cost * mult;
                if (p.attr.stone < _c3) return {
                  error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
                };
                p.attr.stone -= _c3;
              } else {
                var _c4 = Math.ceil(LUCKY.item_amount * mult);
                if ((p.items[LUCKY.item_id] || 0) < _c4) return {
                  error: "Kh\xF4ng \u0111\u1EE7 v\u1EADt ph\u1EA9m"
                };
                p.items[LUCKY.item_id] -= _c4;
                if (p.god && p.items[LUCKY.item_id] < 1e3) p.items[LUCKY.item_id] = 9999;
                pushes.push(["Item", {
                  item: {
                    item_id: LUCKY.item_id,
                    amount: p.items[LUCKY.item_id]
                  }
                }]);
              }
              var rows = WHEEL.filter(function(w) {
                return w.lucky_type === tab;
              });
              var logs = [], rewards = [];
              for (var i = 0; i < times; i++) {
                var r = game.pickWeighted(rows);
                rewards.push({
                  type: r.item_type,
                  item_id: r.item_id,
                  amount: r.item_amount
                });
                logs.push({
                  seq: r.seq,
                  item: r.item_id,
                  player_name: p.attr.team_name
                });
              }
              l[k] += times;
              (_l$logs = l.logs).push.apply(_l$logs, logs);
              if (l.logs.length > 50) l.logs.splice(0, l.logs.length - 50);
              _callSpread(pushes.push, pushes, _toConsumableArray(game.grantAll(p, rewards)));
              store.save();
              return {
                data: {
                  logs: logs
                },
                pushes: pushes
              };
            };
            Object.assign(H, H_RAID);
            module22.exports = H;
          }
        });
        var require_shop = __commonJS2({
          "server/features/shop.js": function server_features_shopJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var DAY = 86400;
            var REFRESH_GOODS = {
              1: 4001,
              2: 5001,
              3: 6001,
              4: 7001,
              5: 8001,
              6: 9001,
              7: 13001,
              9: 16001,
              10: 9051
            };
            var SHOP_OF_GOODS = {};
            for (var t in REFRESH_GOODS) SHOP_OF_GOODS[REFRESH_GOODS[t]] = Number(t);
            var REFRESH_HOURS = {
              1: [9, 12, 18, 21]
            };
            var DEFAULT_HOURS = [21];
            var SHOP_PRICE_FIELD = {
              1: "gold",
              2: "stone",
              10: "arena_point",
              11: "ninja_point",
              12: "group_point",
              13: "dark_arena_point",
              14: "cs_dark_arena_point",
              15: "cs_group_point"
            };
            var GOODS2_PRICE_FIELD = {
              1: "gold",
              2: "stone",
              10: "arena_point",
              11: "ninja_point",
              12: "group_point",
              13: "dark_arena_point",
              14: "cs_group_point"
            };
            var PRICE_NAME = {
              gold: "v\xE0ng",
              stone: "kim c\u01B0\u01A1ng",
              arena_point: "\u0111i\u1EC3m \u0111\u1EA5u tr\u01B0\u1EDDng",
              ninja_point: "\u0111i\u1EC3m tranh b\xE1",
              group_point: "\u0111i\u1EC3m bang",
              dark_arena_point: "\u0111i\u1EC3m \u1EA3nh",
              cs_dark_arena_point: "\u0111i\u1EC3m \u1EA3nh li\xEAn server",
              cs_group_point: "\u0111i\u1EC3m bang li\xEAn server"
            };
            var shopsOfType = {};
            var _iterator94 = _createForOfIteratorHelper(Config.raw.shop), _step94;
            try {
              for (_iterator94.s(); !(_step94 = _iterator94.n()).done; ) {
                var s = _step94.value;
                (shopsOfType[s.shop_type] = shopsOfType[s.shop_type] || []).push(s);
              }
            } catch (err) {
              _iterator94.e(err);
            } finally {
              _iterator94.f();
            }
            var dropById = {};
            var _iterator95 = _createForOfIteratorHelper(Config.raw.box_drop), _step95;
            try {
              for (_iterator95.s(); !(_step95 = _iterator95.n()).done; ) {
                var r = _step95.value;
                dropById[r.id] = r;
              }
            } catch (err) {
              _iterator95.e(err);
            } finally {
              _iterator95.f();
            }
            var soulDropOfHero = {};
            var _iterator96 = _createForOfIteratorHelper(Config.raw.box_drop), _step96;
            try {
              for (_iterator96.s(); !(_step96 = _iterator96.n()).done; ) {
                var _r21 = _step96.value;
                if (_r21.type !== 6) continue;
                var it = Config.item[_r21.item_id];
                if (!it || it.item_type !== 2 || !it.merge_id) continue;
                var cur = soulDropOfHero[it.merge_id];
                if (!cur || _r21.amount > cur.amount) soulDropOfHero[it.merge_id] = _r21;
              }
            } catch (err) {
              _iterator96.e(err);
            } finally {
              _iterator96.f();
            }
            var SOUL_HEROES = Object.keys(soulDropOfHero).map(Number).sort(function(a, b) {
              return a - b;
            });
            function dayIndex(ts) {
              return Math.floor((ts + TZ_OFFSET) / DAY);
            }
            function periodStart(shopType, ts) {
              var hours = REFRESH_HOURS[shopType] || DEFAULT_HOURS;
              var dayStart = dayIndex(ts) * DAY - TZ_OFFSET;
              var best = -Infinity;
              var _iterator97 = _createForOfIteratorHelper(hours), _step97;
              try {
                for (_iterator97.s(); !(_step97 = _iterator97.n()).done; ) {
                  var h = _step97.value;
                  var _t2 = dayStart + h * 3600;
                  if (_t2 <= ts && _t2 > best) best = _t2;
                  var y = _t2 - DAY;
                  if (y <= ts && y > best) best = y;
                }
              } catch (err) {
                _iterator97.e(err);
              } finally {
                _iterator97.f();
              }
              return best;
            }
            function shopState(p) {
              if (!p.shop) p.shop = {
                types: {},
                refreshDay: 0,
                boren: null,
                goodsCount: {}
              };
              var s2 = p.shop;
              s2.types = s2.types || {};
              s2.goodsCount = s2.goodsCount || {};
              var today = dayIndex(game.now());
              if (s2.refreshDay !== today) {
                s2.refreshDay = today;
                for (var _t3 in REFRESH_GOODS) delete p.daily["PLAYER_GOODS2_COUNT_ID_" + REFRESH_GOODS[_t3]];
              }
              return s2;
            }
            function pickDiscount(info) {
              if (!info || info === "0") return 1;
              var list = String(info).split(",").map(Number).filter(function(x) {
                return x > 0 && x <= 1;
              });
              if (!list.length) return 1;
              return list[Math.floor(Math.random() * list.length)];
            }
            function rollSlots(shopType) {
              var slots = {};
              var _iterator98 = _createForOfIteratorHelper(shopsOfType[shopType] || []), _step98;
              try {
                for (_iterator98.s(); !(_step98 = _iterator98.n()).done; ) {
                  var sh = _step98.value;
                  var rows = Config.boxDrop[sh.box_id];
                  if (!rows || !rows.length) continue;
                  var drop = game.pickWeighted(rows);
                  slots[sh.id + "_" + drop.id] = {
                    onSell: true,
                    discount: pickDiscount(sh.discount_info)
                  };
                }
              } catch (err) {
                _iterator98.e(err);
              } finally {
                _iterator98.f();
              }
              return slots;
            }
            function shopOf(p, shopType) {
              var s2 = shopState(p);
              var ts = game.now();
              var start = periodStart(shopType, ts);
              var st = s2.types[shopType];
              if (!st || st.period !== start) {
                st = s2.types[shopType] = {
                  period: start,
                  slots: rollSlots(shopType)
                };
                store.save();
              }
              return st;
            }
            function shopInfoData(st) {
              var info = {};
              var discount = {};
              for (var k in st.slots) {
                info[k] = !!st.slots[k].onSell;
                if (st.slots[k].discount < 1) discount[k] = st.slots[k].discount;
              }
              return {
                playerShop: {
                  info: JSON.stringify(info),
                  discount_info: Object.keys(discount).length ? JSON.stringify(discount) : ""
                }
              };
            }
            function pay(p, field, cost) {
              if (!field) return "Lo\u1EA1i ti\u1EC1n kh\xF4ng h\u1EE3p l\u1EC7";
              if ((p.attr[field] || 0) < cost) return "Kh\xF4ng \u0111\u1EE7 " + (PRICE_NAME[field] || field);
              p.attr[field] -= cost;
              return null;
            }
            function grantDrop(p, drop) {
              var t2 = drop.type;
              if (t2 === 2) return game.grant(p, 2, drop.item_id, drop.amount);
              if (t2 === 1 || t2 === 6 || t2 === 7 || t2 === 13) return game.grant(p, 1, drop.item_id, drop.amount);
              if (t2 === 4) return game.grant(p, 3, 0, drop.amount);
              if (t2 === 5) return game.grant(p, 4, 0, drop.amount);
              if (t2 === 8) return game.grant(p, 8, 0, drop.amount);
              if (t2 === 9) return game.grant(p, 6, 0, drop.amount);
              if (t2 === 10) return game.grant(p, 5, 0, drop.amount);
              if (t2 === 11) return game.grant(p, 7, 0, drop.amount);
              return null;
            }
            var H = {};
            H.ShopInfo = function(s2, _ref230) {
              var _ref231 = _slicedToArray(_ref230, 1), shopType = _ref231[0];
              var t2 = Number(shopType);
              if (!shopsOfType[t2]) return {
                playerShop: {
                  info: "{}",
                  discount_info: ""
                }
              };
              return shopInfoData(shopOf(s2.player, t2));
            };
            H.BuyShopGoods = function(s2, _ref232) {
              var _ref233 = _slicedToArray(_ref232, 3), shopId = _ref233[0], shopType = _ref233[1], dropId = _ref233[2];
              var p = s2.player;
              var t2 = Number(shopType);
              var sh = Config.raw.shop.find(function(r2) {
                return r2.id === Number(shopId);
              });
              if (!sh || sh.shop_type !== t2) return {
                error: "Kh\xF4ng c\xF3 \xF4 h\xE0ng " + shopId
              };
              var key = Number(shopId) + "_" + Number(dropId);
              var st = shopOf(p, t2);
              var slot = st.slots[key];
              if (!slot) return {
                error: "H\xE0ng n\xE0y kh\xF4ng c\xF2n trong c\u1EEDa h\xE0ng"
              };
              if (!slot.onSell) return {
                error: "H\xE0ng \u0111\xE3 b\xE1n"
              };
              var drop = dropById[Number(dropId)];
              if (!drop || drop.box_id !== sh.box_id) return {
                error: "H\xE0ng kh\xF4ng h\u1EE3p l\u1EC7"
              };
              var cost = Math.floor(sh.price * slot.discount);
              var err = pay(p, SHOP_PRICE_FIELD[sh.price_type], cost);
              if (err) return {
                error: err
              };
              slot.onSell = false;
              var pushes = [];
              var push = grantDrop(p, drop);
              if (push) pushes.push(push);
              pushes.push(game.attrPush(p));
              if (sh.shop_type === 1 || sh.shop_type === 2) require_economy().bump(p, "daily_2");
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            H.BuyGoods2 = function(s2, _ref234) {
              var _ref235 = _slicedToArray(_ref234, 1), goodsId = _ref235[0];
              var id = Number(goodsId);
              var shopType = SHOP_OF_GOODS[id];
              if (!shopType) return game.buyGoods2(s2.player, id);
              var p = s2.player;
              shopState(p);
              var tiers = Config.goods2[id] || [];
              require_economy().dailyReset(p);
              var key = "PLAYER_GOODS2_COUNT_ID_" + id;
              var count = p.daily[key] || 0;
              var tier = tiers.find(function(r2) {
                return r2.buy_count === count + 1;
              });
              if (!tier) return {
                error: "H\u1EBFt l\u01B0\u1EE3t l\xE0m m\u1EDBi h\xF4m nay"
              };
              if (p.attr.vip_lv < tier.need_vip_lv) return {
                error: "C\u1EA7n VIP " + tier.need_vip_lv
              };
              var err = pay(p, GOODS2_PRICE_FIELD[tier.price_type], tier.price);
              if (err) return {
                error: err
              };
              p.daily[key] = count + 1;
              var st = shopOf(p, shopType);
              st.slots = rollSlots(shopType);
              store.save();
              return {
                data: {},
                pushes: [game.attrPush(p)]
              };
            };
            H.DailyGet = function(s2, _ref236) {
              var _ref237 = _slicedToArray(_ref236, 1), key = _ref237[0];
              shopState(s2.player);
              return {
                key: key,
                value: s2.player.daily[key] || 0
              };
            };
            function borenOf(p) {
              var s2 = shopState(p);
              var today = dayIndex(game.now());
              if (!s2.boren || s2.boren.day !== today) {
                var pool = SOUL_HEROES.slice();
                var heroIds = [];
                while (heroIds.length < 3 && pool.length) heroIds.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
                s2.boren = {
                  day: today,
                  heroIds: heroIds,
                  bought: []
                };
                store.save();
              }
              return s2.boren;
            }
            function borenData(b) {
              var unbought = b.heroIds.filter(function(h) {
                return !b.bought.includes(h);
              });
              var boxIds = {};
              unbought.forEach(function(h, i) {
                boxIds[String(i + 1)] = soulDropOfHero[h].id;
              });
              return {
                heroIds: unbought,
                buyedHeroIds: b.bought.slice(),
                boxIds: boxIds
              };
            }
            H.GetSoulShopInfo = function(s2) {
              return borenData(borenOf(s2.player));
            };
            H.BuySoulShopItem = function(s2, _ref238) {
              var _ref239 = _slicedToArray(_ref238, 2), heroId = _ref239[0], index = _ref239[1];
              var p = s2.player;
              var b = borenOf(p);
              var h = Number(heroId);
              if (!b.heroIds.includes(h)) return {
                error: "T\u01B0\u1EDBng kh\xF4ng c\xF3 trong c\u1EEDa h\xE0ng h\xF4m nay"
              };
              if (b.bought.includes(h)) return {
                error: "\u0110\xE3 \u0111\u1ED5i h\xF4m nay"
              };
              var drop = soulDropOfHero[h];
              if (!drop) return {
                error: "Kh\xF4ng c\xF3 h\u1ED3n c\u1EE7a t\u01B0\u1EDBng n\xE0y"
              };
              b.bought.push(h);
              var pushes = [];
              var push = grantDrop(p, drop);
              if (push) pushes.push(push);
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {
                  extraItems: [],
                  index: Number(index) || 0
                },
                pushes: pushes
              };
            };
            function sellOne(p, id, num, isEquip) {
              id = Number(id);
              num = Math.max(1, Number(num) || 1);
              var bag = isEquip ? p.equips : p.items;
              var cfg = isEquip ? Config.equip[id] : Config.item[id];
              if (!cfg) return {
                error: "Kh\xF4ng c\xF3 v\u1EADt ph\u1EA9m " + id
              };
              if ((bag[id] || 0) < num) return {
                error: "Kh\xF4ng \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3ng"
              };
              bag[id] -= num;
              if (bag[id] <= 0) delete bag[id];
              p.attr.gold += (cfg.sell_price || 0) * num;
              return isEquip ? ["Equip", {
                equip: {
                  equip_id: id,
                  amount: bag[id] || 0
                }
              }] : ["Item", {
                item: {
                  item_id: id,
                  amount: bag[id] || 0
                }
              }];
            }
            H.SellItem = function(s2, _ref240) {
              var _ref241 = _slicedToArray(_ref240, 2), id = _ref241[0], num = _ref241[1];
              var r2 = sellOne(s2.player, id, num, false);
              if (r2.error) return r2;
              store.save();
              return {
                data: {},
                pushes: [r2, game.attrPush(s2.player)]
              };
            };
            H.SellEquip = function(s2, _ref242) {
              var _ref243 = _slicedToArray(_ref242, 2), id = _ref243[0], num = _ref243[1];
              var r2 = sellOne(s2.player, id, num, true);
              if (r2.error) return r2;
              store.save();
              return {
                data: {},
                pushes: [r2, game.attrPush(s2.player)]
              };
            };
            H.SellManyItems = function(s2, _ref244) {
              var _ref245 = _slicedToArray(_ref244, 1), str = _ref245[0];
              var p = s2.player;
              var pushes = [];
              var _iterator99 = _createForOfIteratorHelper(String(str || "").split(",")), _step99;
              try {
                for (_iterator99.s(); !(_step99 = _iterator99.n()).done; ) {
                  var idStr = _step99.value;
                  var id = Number(idStr);
                  if (!id || !p.items[id]) continue;
                  var r2 = sellOne(p, id, p.items[id], false);
                  if (!r2.error) pushes.push(r2);
                }
              } catch (err) {
                _iterator99.e(err);
              } finally {
                _iterator99.f();
              }
              pushes.push(game.attrPush(p));
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            H.GoodsInfo = function(s2, _ref246) {
              var _ref247 = _slicedToArray(_ref246, 1), ids = _ref247[0];
              var list = String(ids || "").split(";").filter(Boolean);
              var cnt = shopState(s2.player).goodsCount;
              return {
                goodsId: list.join(";"),
                buyCount: list.map(function(id) {
                  return cnt[id] || 0;
                }).join(",")
              };
            };
            H.CreateOrder = function(s2, _ref248) {
              var _ref249 = _slicedToArray(_ref248, 1), goodsId = _ref249[0];
              var cnt = shopState(s2.player).goodsCount;
              var r2 = game.recharge(s2.player, Number(goodsId), !cnt[goodsId]);
              if (!r2.error) cnt[goodsId] = (cnt[goodsId] || 0) + 1;
              return r2;
            };
            module22.exports = H;
          }
        });
        var require_solo = __commonJS2({
          "server/solo.js": function server_soloJs(exports3, module22) {
            init_define_process_env();
            var store = require_store();
            var game = require_game();
            var Config = require_config();
            var gear = require_gear();
            var TEAM_MAX = 5;
            var EXP_SCROLLS = [30104, 30105, 30106, 30107];
            var TOOL_TYPES = [1, 2, 3, 5];
            var FORMS = ["f23", "f32", "f122", "f212"];
            function soloOf(p) {
              if (!p.solo) p.solo = {
                teams: [{
                  name: "\u0110\u1ED9i A",
                  heroes: []
                }, {
                  name: "\u0110\u1ED9i B",
                  heroes: []
                }]
              };
              return p.solo;
            }
            function cleanBuild(b) {
              var out = {
                s: {},
                g: {},
                t: {}
              };
              if (!b || _typeof(b) !== "object") return out;
              for (var _i41 = 0, _arr11 = [1, 2, 3, 4, 5, 6]; _i41 < _arr11.length; _i41++) {
                var pos = _arr11[_i41];
                var e = Config.equip[Number((b.s || {})[pos])];
                if (e && e.type === 2 && !EXP_SCROLLS.includes(e.id) && String(e.skill_pos).split("/").includes(String(pos))) out.s[pos] = e.id;
              }
              for (var _i42 = 0, _arr12 = [1, 2, 3]; _i42 < _arr12.length; _i42++) {
                var _pos2 = _arr12[_i42];
                var _e3 = Config.equip[Number((b.g || {})[_pos2])];
                if (_e3 && _e3.type === 3 && String(_e3.skill_pos) === String(_pos2)) out.g[_pos2] = _e3.id;
              }
              var _iterator100 = _createForOfIteratorHelper(TOOL_TYPES), _step100;
              try {
                for (_iterator100.s(); !(_step100 = _iterator100.n()).done; ) {
                  var type = _step100.value;
                  var t = Config.ninja_tool && Config.ninja_tool[Number((b.t || {})[type])];
                  if (t && t.type === type) out.t[type] = t.id;
                }
              } catch (err) {
                _iterator100.e(err);
              } finally {
                _iterator100.f();
              }
              return out;
            }
            function defaultBuild() {
              var pl = gear.bestPlan();
              var b = {
                s: {},
                g: {},
                t: {}
              };
              for (var pos in pl.secretByPos) b.s[pos] = pl.secretByPos[pos].id;
              for (var _pos3 in pl.gemByPos) b.g[_pos3] = pl.gemByPos[_pos3].id;
              for (var type in pl.tools) b.t[type] = pl.tools[type].id;
              return b;
            }
            function ownBuild(h) {
              var b = {
                s: {},
                g: {},
                t: {},
                lv: {}
              };
              var sec = h.secrets || {};
              for (var k in sec) {
                var r = sec[k];
                if (!r) continue;
                var pos = Number(k);
                if (pos >= 1 && pos <= 6) {
                  b.s[pos] = r.equip_id;
                  b.lv[pos] = r.lv;
                } else if (pos > 100 && pos <= 103) b.g[pos - 100] = r.equip_id;
              }
              (h.gems || []).forEach(function(id) {
                var e = Config.equip[id];
                if (e && !b.g[e.skill_pos]) b.g[e.skill_pos] = id;
              });
              var _iterator101 = _createForOfIteratorHelper(TOOL_TYPES), _step101;
              try {
                for (_iterator101.s(); !(_step101 = _iterator101.n()).done; ) {
                  var type = _step101.value;
                  if ((h.tools || {})[type]) b.t[type] = h.tools[type];
                }
              } catch (err) {
                _iterator101.e(err);
              } finally {
                _iterator101.f();
              }
              return b;
            }
            function heroWithBuild(h, build) {
              var def = ownBuild(h);
              var b = build || {
                s: {},
                g: {},
                t: {}
              };
              var h2 = Object.assign({}, h);
              h2.secrets = {};
              for (var _i43 = 0, _arr13 = [1, 2, 3, 4, 5, 6]; _i43 < _arr13.length; _i43++) {
                var pos = _arr13[_i43];
                var eid = (b.s || {})[pos] || def.s[pos];
                if (!eid) continue;
                var lv = eid === def.s[pos] && def.lv[pos] ? def.lv[pos] : gear.secretMaxLv(Config.equip[eid]);
                h2.secrets[pos] = {
                  id: -(h.hero_id * 10 + Number(pos)),
                  equip_id: eid,
                  lv: lv,
                  pos: Number(pos)
                };
              }
              h2.gems = [];
              for (var _i44 = 0, _arr14 = [1, 2, 3]; _i44 < _arr14.length; _i44++) {
                var _pos4 = _arr14[_i44];
                var g = (b.g || {})[_pos4] || def.g[_pos4];
                if (g) h2.gems.push(g);
              }
              h2.tools = {};
              var _iterator102 = _createForOfIteratorHelper(TOOL_TYPES), _step102;
              try {
                for (_iterator102.s(); !(_step102 = _iterator102.n()).done; ) {
                  var type = _step102.value;
                  var t = (b.t || {})[type] || def.t[type];
                  if (t) h2.tools[type] = t;
                }
              } catch (err) {
                _iterator102.e(err);
              } finally {
                _iterator102.f();
              }
              return h2;
            }
            function cleanTeams(p, teams) {
              var out = [];
              var _loop7 = function _loop72() {
                var t = (teams || [])[i] || {};
                var seen = /* @__PURE__ */ new Set();
                var heroes = [];
                var _iterator103 = _createForOfIteratorHelper(t.heroes || []), _step103;
                try {
                  for (_iterator103.s(); !(_step103 = _iterator103.n()).done; ) {
                    var _id1 = _step103.value;
                    var n = Number(_id1);
                    if (p.heroes[n] && !seen.has(n) && heroes.length < TEAM_MAX) {
                      seen.add(n);
                      heroes.push(n);
                    }
                  }
                } catch (err) {
                  _iterator103.e(err);
                } finally {
                  _iterator103.f();
                }
                var builds = {};
                for (var _i45 = 0, _heroes2 = heroes; _i45 < _heroes2.length; _i45++) {
                  var id = _heroes2[_i45];
                  builds[id] = cleanBuild((t.builds || {})[id]);
                }
                var slots = [];
                var used = /* @__PURE__ */ new Set();
                heroes.forEach(function(id2, k2) {
                  var want = Number((t.slots || [])[k2]);
                  if (Number.isInteger(want) && want >= 0 && want < TEAM_MAX && !used.has(want)) {
                    slots.push(want);
                    used.add(want);
                  } else slots.push(-1);
                });
                for (var k = 0; k < slots.length; k++) if (slots[k] < 0) {
                  var q = 0;
                  while (used.has(q)) q++;
                  slots[k] = q;
                  used.add(q);
                }
                out.push({
                  name: String(t.name || (i ? "\u0110\u1ED9i B" : "\u0110\u1ED9i A")).slice(0, 24),
                  heroes: heroes,
                  slots: slots,
                  builds: builds,
                  form: FORMS.includes(t.form) ? t.form : "f23"
                });
              };
              for (var i = 0; i < 2; i++) {
                _loop7();
              }
              return out;
            }
            function state(p) {
              var solo = soloOf(p);
              var pool = Object.values(p.heroes).map(function(h) {
                return {
                  id: h.hero_id,
                  name: (Config.hero[h.hero_id] || {}).name || String(h.hero_id),
                  lv: h.lv,
                  quality: h.quality,
                  awake: h.has_awake ? 1 : 0
                };
              }).sort(function(a, b) {
                return a.name.localeCompare(b.name);
              });
              var defaults = {};
              for (var id in p.heroes) {
                var o = ownBuild(p.heroes[id]);
                defaults[id] = {
                  s: o.s,
                  g: o.g,
                  t: o.t
                };
              }
              return {
                account: p.attr.team_name,
                teams: solo.teams,
                classic: !!solo.classic,
                pool: pool,
                defaultBuild: defaultBuild(),
                defaults: defaults
              };
            }
            function teamJson(p, team) {
              return JSON.stringify(team.heroes.map(function(id) {
                return game.heroRecord(heroWithBuild(p.heroes[id], (team.builds || {})[id]));
              }));
            }
            function lvOf(p, team) {
              var hs = team.heroes.map(function(id) {
                return p.heroes[id];
              });
              return Math.round(hs.reduce(function(s, h) {
                return s + h.lv;
              }, 0) / Math.max(1, hs.length)) || 1;
            }
            function payload(p) {
              var _soloOf$teams = _slicedToArray(soloOf(p).teams, 2), a = _soloOf$teams[0], b = _soloOf$teams[1];
              if (!a.heroes.length || !b.heroes.length) return null;
              return {
                solo: 1,
                pk_classic: soloOf(p).classic ? 1 : 0,
                seed: Math.floor(Math.random() * 2e9),
                atk_heros: teamJson(p, a),
                def_heros: teamJson(p, b),
                atk_name: a.name,
                atk_lv: lvOf(p, a),
                def_name: b.name,
                def_lv: lvOf(p, b),
                atk_form: a.form || "f23",
                def_form: b.form || "f23",
                atk_slots: a.slots,
                def_slots: b.slots
              };
            }
            function start(p, sessions) {
              var data = payload(p);
              if (!data) return {
                ok: false,
                msg: "M\u1ED7i \u0111\u1ED9i c\u1EA7n \xEDt nh\u1EA5t 1 t\u01B0\u1EDBng"
              };
              var n = 0;
              var _iterator104 = _createForOfIteratorHelper(sessions), _step104;
              try {
                for (_iterator104.s(); !(_step104 = _iterator104.n()).done; ) {
                  var s = _step104.value;
                  if (s.player === p) {
                    s.push("SoloStart", data);
                    n++;
                  }
                }
              } catch (err) {
                _iterator104.e(err);
              } finally {
                _iterator104.f();
              }
              return n ? {
                ok: true,
                msg: "\u0110\xE3 g\u1EEDi l\u1EC7nh v\xE0o game, m\u1EDF game \u0111\u1EC3 xem tr\u1EADn"
              } : {
                ok: false,
                msg: "Ch\u01B0a th\u1EA5y game n\xE0o \u0111ang n\u1ED1i v\u1EDBi t\xE0i kho\u1EA3n n\xE0y. M\u1EDF game tr\u01B0\u1EDBc r\u1ED3i b\u1EA5m l\u1EA1i"
              };
            }
            var PAGE = "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Solo hai \u0111\u1ED9i</title>\n<style>\n:root{--bg:#10141c;--card:#1a2130;--line:#2b3548;--tx:#e8ecf3;--mu:#8e9ab0;--ac:#f0b84a;--a:#4aa3f0;--b:#f06a5a}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:15px/1.4 -apple-system,system-ui,sans-serif;padding:16px;max-width:900px;margin:auto}\nh1{font-size:20px;margin:0 0 12px}.row{display:flex;gap:12px;flex-wrap:wrap}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;flex:1;min-width:260px}\n.card.sel{outline:2px solid var(--ac)}input[type=text]{width:100%;padding:10px;border-radius:8px;border:1px solid var(--line);background:#0e1219;color:var(--tx);font-size:16px}\n.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;min-height:38px}.chip{background:#0e1219;border:1px solid var(--line);border-radius:999px;padding:6px 10px;font-size:14px}\n.chip button{background:none;border:0;color:var(--mu);margin-left:6px;font-size:14px}\n.pool{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:10px;max-height:46vh;overflow:auto}\n.hero{background:#0e1219;border:1px solid var(--line);border-radius:8px;padding:8px;color:var(--tx);text-align:left;font-size:13px}.hero small{color:var(--mu);display:block}\nbutton.btn{background:var(--ac);color:#111;border:0;border-radius:10px;padding:12px 16px;font-weight:600;font-size:15px}button.ghost{background:#0e1219;color:var(--tx);border:1px solid var(--line)}\n.tabs{display:flex;gap:8px;margin:12px 0}.tabs button{flex:1}.msg{margin-top:10px;color:var(--ac);min-height:20px}.ta{color:var(--a)}.tb{color:var(--b)}\n</style></head><body>\n<h1>Solo hai \u0111\u1ED9i</h1>\n<div class=\"tabs\"><button class=\"btn ghost\" id=\"pk\">New PK</button></div>\n<div class=\"row\"><div class=\"card\" id=\"c0\"><b class=\"ta\">\u0110\u1ED9i A</b><input type=\"text\" id=\"n0\" placeholder=\"T\xEAn \u0111\u1ED9i A\"><div class=\"chips\" id=\"h0\"></div></div>\n<div class=\"card\" id=\"c1\"><b class=\"tb\">\u0110\u1ED9i B</b><input type=\"text\" id=\"n1\" placeholder=\"T\xEAn \u0111\u1ED9i B\"><div class=\"chips\" id=\"h1\"></div></div></div>\n<div class=\"tabs\"><button class=\"btn ghost\" id=\"t0\">Th\xEAm t\u01B0\u1EDBng v\xE0o \u0111\u1ED9i A</button><button class=\"btn ghost\" id=\"t1\">Th\xEAm t\u01B0\u1EDBng v\xE0o \u0111\u1ED9i B</button></div>\n<input type=\"text\" id=\"q\" placeholder=\"T\xECm t\u01B0\u1EDBng trong t\xE0i kho\u1EA3n\">\n<div class=\"pool\" id=\"pool\"></div>\n<div class=\"tabs\"><button class=\"btn ghost\" id=\"rnd\">Ch\u1ECDn ng\u1EABu nhi\xEAn 5 + 5</button><button class=\"btn ghost\" id=\"save\">L\u01B0u</button><button class=\"btn\" id=\"go\">L\u01B0u v\xE0 b\u1EAFt \u0111\u1EA7u</button></div>\n<div class=\"msg\" id=\"msg\"></div>\n<script>\nconst acc=new URLSearchParams(location.search).get('account')||'';\nlet st=null,cur=0;\nconst $=id=>document.getElementById(id);\nasync function load(){const r=await fetch('/gm/solo/state?account='+encodeURIComponent(acc));st=await r.json();if(st.err_msg){$('msg').textContent=st.err_msg;return}\n pkTxt();$('n0').value=st.teams[0].name;$('n1').value=st.teams[1].name;draw()}\nfunction nm(id){const h=st.pool.find(x=>x.id===id);return h?h.name+' Lv'+h.lv:id}\nfunction draw(){for(const i of[0,1]){$('h'+i).innerHTML='';st.teams[i].heroes.forEach(id=>{const s=document.createElement('span');s.className='chip';s.textContent=nm(id);const b=document.createElement('button');b.textContent='\u2715';b.onclick=()=>{st.teams[i].heroes=st.teams[i].heroes.filter(x=>x!==id);draw()};s.append(b);$('h'+i).append(s)});$('c'+i).classList.toggle('sel',cur===i);}\n const q=$('q').value.trim().toLowerCase();$('pool').innerHTML='';\n st.pool.filter(h=>!q||h.name.toLowerCase().includes(q)).forEach(h=>{const b=document.createElement('button');b.className='hero';b.innerHTML=h.name+'<small>Lv '+h.lv+' \xB7 ph\u1EA9m '+h.quality+(h.awake?' \xB7 th\u1EE9c t\u1EC9nh':'')+'</small>';b.onclick=()=>{const t=st.teams[cur].heroes;if(t.length>=5){$('msg').textContent='M\u1ED7i \u0111\u1ED9i t\u1ED1i \u0111a 5 t\u01B0\u1EDBng';return}if(!t.includes(h.id)){t.push(h.id);draw()}};$('pool').append(b)})}\n$('t0').onclick=()=>{cur=0;draw()};$('t1').onclick=()=>{cur=1;draw()};$('q').oninput=draw;\n$('rnd').onclick=()=>{for(const i of[0,1]){const ids=st.pool.map(h=>h.id).sort(()=>Math.random()-.5).slice(0,5);st.teams[i].heroes=ids}draw()};\nasync function save(){st.teams[0].name=$('n0').value;st.teams[1].name=$('n1').value;const r=await fetch('/gm/solo/save?account='+encodeURIComponent(acc),{method:'POST',body:JSON.stringify({teams:st.teams,classic:st.classic})});st.teams=(await r.json()).teams;$('msg').textContent='\u0110\xE3 l\u01B0u';draw()}\nfunction pkTxt(){$('pk').textContent=st.classic?'Original PK':'New PK'}\n$('pk').onclick=()=>{st.classic=!st.classic;pkTxt();save()};\n$('save').onclick=save;$('go').onclick=async()=>{await save();const r=await fetch('/gm/solo/start?account='+encodeURIComponent(acc));const j=await r.json();$('msg').textContent=j.msg||''};\nload();\n</script></body></html>";
            function route(u, req, res, send, sessions) {
              if (u.pathname === "/solo") {
                res.writeHead(200, {
                  "Content-Type": "text/html; charset=utf-8"
                });
                res.end(PAGE);
                return true;
              }
              if (!u.pathname.startsWith("/gm/solo/")) return false;
              var acc = store.findAccount(u.query.account);
              var p = acc && store.playerOfUser(acc.userId);
              if (!p) {
                send(404, {
                  err_code: 1,
                  err_msg: "Kh\xF4ng th\u1EA5y nh\xE2n v\u1EADt. Th\xEAm ?account=T\xCAN v\xE0o \u0111\u1ECBa ch\u1EC9, v\xE0 v\xE0o game \xEDt nh\u1EA5t m\u1ED9t l\u1EA7n"
                });
                return true;
              }
              if (u.pathname === "/gm/solo/state") {
                send(200, state(p));
                return true;
              }
              if (u.pathname === "/gm/solo/start") {
                send(200, start(p, sessions));
                return true;
              }
              if (u.pathname === "/gm/solo/save") {
                var body = "";
                req.on("data", function(c) {
                  body += c;
                });
                req.on("end", function() {
                  var j = {};
                  try {
                    j = JSON.parse(body);
                  } catch (e) {
                  }
                  soloOf(p).teams = cleanTeams(p, j.teams);
                  if (j.classic !== void 0) soloOf(p).classic = !!j.classic;
                  store.save();
                  send(200, {
                    teams: soloOf(p).teams,
                    classic: !!soloOf(p).classic
                  });
                });
                return true;
              }
              return false;
            }
            module22.exports = {
              route: route,
              soloOf: soloOf,
              cleanTeams: cleanTeams,
              payload: payload,
              defaultBuild: defaultBuild,
              heroWithBuild: heroWithBuild,
              state: state
            };
          }
        });
        var require_solo_cmds = __commonJS2({
          "server/features/solo_cmds.js": function server_features_solo_cmdsJs(exports3, module22) {
            init_define_process_env();
            var store = require_store();
            var solo = require_solo();
            var H = {};
            H.SoloInfo = function(s) {
              return {
                teams: solo.soloOf(s.player).teams
              };
            };
            H.SoloSave = function(s, _ref250) {
              var _ref251 = _slicedToArray(_ref250, 1), json = _ref251[0];
              var j = {};
              try {
                j = JSON.parse(json);
              } catch (e) {
              }
              solo.soloOf(s.player).teams = solo.cleanTeams(s.player, j.teams);
              store.save();
              return {
                teams: solo.soloOf(s.player).teams
              };
            };
            H.SoloFight = function(s) {
              return solo.payload(s.player) || {
                error: "M\u1ED7i \u0111\u1ED9i c\u1EA7n \xEDt nh\u1EA5t 1 t\u01B0\u1EDBng"
              };
            };
            var Config = require_config();
            var game = require_game();
            var gear = require_gear();
            var BOSSES = [{
              id: 10370,
              name: "Raid Th\u01B0\u1EDDng",
              hp: 0.03,
              atk: 0.3
            }, {
              id: 10370,
              name: "Raid Tinh Anh",
              hp: 0.06,
              atk: 0.5
            }, {
              id: 10100,
              name: "Raid Huy\u1EC1n Tho\u1EA1i",
              hp: 0.1,
              atk: 0.8
            }];
            var CANDY = 20;
            function raidSolo(p) {
              if (!p.raid) p.raid = {
                keys: 10,
                candy: 0,
                day: 0
              };
              if (!p.raid.team) p.raid.team = [];
              return p.raid;
            }
            function bossRecord(b) {
              var h = {
                hero_id: b.id,
                lv: Config.maxHeroLevel,
                exp: 0,
                quality: 17,
                has_awake: 0,
                skills: [1, 1, 1, 1, 1]
              };
              game.maxSkills(h);
              gear.maxBot(h);
              h.quality = Math.min(17, h.quality);
              var r = game.heroRecord(h);
              r.hp = Math.round(r.hp * b.hp);
              for (var _i46 = 0, _arr15 = ["atk", "mp"]; _i46 < _arr15.length; _i46++) {
                var k = _arr15[_i46];
                r[k] = Math.round(r[k] * b.atk);
              }
              return r;
            }
            H.RaidSoloInfo = function(s) {
              var r = raidSolo(s.player);
              r.team = r.team.filter(function(id) {
                return s.player.heroes[id];
              });
              return {
                team: r.team,
                form: r.form || "f23",
                candy: r.candy,
                bosses: BOSSES.map(function(b) {
                  return {
                    id: b.id,
                    name: b.name
                  };
                })
              };
            };
            H.RaidSoloSave = function(s, _ref252) {
              var _ref253 = _slicedToArray(_ref252, 1), json = _ref253[0];
              var r = raidSolo(s.player);
              var ids = [], form = r.form || "f23";
              try {
                var j = JSON.parse(json);
                if (Array.isArray(j)) ids = j;
                else {
                  ids = j.ids || [];
                  if (["f23", "f32", "f122", "f212"].includes(j.form)) form = j.form;
                }
              } catch (e) {
              }
              r.form = form;
              var seen = /* @__PURE__ */ new Set();
              r.team = (Array.isArray(ids) ? ids : []).map(Number).filter(function(id) {
                return s.player.heroes[id] && !seen.has(id) && seen.add(id);
              }).slice(0, 5);
              store.save();
              return {
                team: r.team,
                form: r.form
              };
            };
            H.RaidSoloFight = function(s, _ref254) {
              var _ref255 = _slicedToArray(_ref254, 1), bossIdx = _ref255[0];
              var p = s.player, r = raidSolo(p);
              var idx = Math.max(0, Math.min(BOSSES.length - 1, Number(bossIdx) || 0));
              if (!r.team.length) return {
                error: "Ch\u1ECDn \xEDt nh\u1EA5t 1 t\u01B0\u1EDBng cho \u0111\u1ED9i Raid"
              };
              var seed = Math.floor(Math.random() * 2e9);
              r.pending = {
                idx: idx,
                seed: seed
              };
              var b = BOSSES[idx];
              return {
                solo: 1,
                seed: seed,
                report: {
                  cmd: "RaidSoloReport",
                  arg: idx
                },
                atk_heros: JSON.stringify(r.team.map(function(id) {
                  return game.heroRecord(p.heroes[id]);
                })),
                def_heros: JSON.stringify([bossRecord(b)]),
                atk_name: p.attr.team_name,
                atk_lv: p.attr.team_lv,
                def_name: b.name,
                def_lv: Config.maxHeroLevel,
                atk_form: r.form || "f23",
                def_form: "f23"
              };
            };
            H.RaidSoloReport = function(s, _ref256) {
              var _ref257 = _slicedToArray(_ref256, 2), idx = _ref257[0], isWin = _ref257[1];
              var p = s.player, r = raidSolo(p);
              if (!r.pending || r.pending.idx !== Number(idx)) return {};
              r.pending = null;
              var win = Number(isWin) === 1;
              if (win) r.candy += CANDY;
              var pushes = win ? game.grantAll(p, [{
                type: 3,
                item_id: 0,
                amount: 5e4 * (Number(idx) + 1)
              }]) : [];
              store.save();
              return {
                data: {
                  win: win ? 1 : 0,
                  candy: r.candy
                },
                pushes: pushes
              };
            };
            module22.exports = H;
          }
        });
        var require_tower = __commonJS2({
          "server/features/tower.js": function server_features_towerJs(exports3, module22) {
            init_define_process_env();
            var __dirname = "/nr/server/features";
            var path = require_path_browserify();
            var ROOT = path.basename(__dirname) === "_wip" ? "../.." : "..";
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var TOWER_MAX_LAYER = 35;
            var NOEND_MAX_LAYER = 100;
            var NOEND_START_ID = {
              10: 85e3,
              11: 9e4,
              12: 95e3,
              13: 1e5,
              14: 105e3
            };
            var NOEND_REFRESH_GOODS = {
              10: 17001,
              11: 19001,
              12: 19002,
              13: 19003,
              14: 19004
            };
            var BOT_ID_BASE = 8e5;
            var HISTORY_MAX = 30;
            var MINING_STATUS = 2;
            var FIND_GOLD = 200;
            var HOLD_CUN = 1;
            var HOLD_GANG = 2;
            var HOLD_LIN = 3;
            var ITEM_GANG = 10020;
            var ITEM_LIN = 60010;
            var ITEM_SWEEP = 40010;
            function gv(key, def) {
              var v = Number(Config.globalVar[key]);
              return isNaN(v) ? def : v;
            }
            function dayOf(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            }
            function weekOf(ts) {
              return Math.floor((dayOf(ts) - 4) / 7);
            }
            function weekEnd(ts) {
              return ((weekOf(ts) + 1) * 7 + 4) * 86400 - TZ_OFFSET;
            }
            function mulberry32(seed) {
              return function() {
                seed |= 0;
                seed = seed + 1831565813 | 0;
                var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
                t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
                return ((t ^ t >>> 14) >>> 0) / 4294967296;
              };
            }
            var NAME_A = ["Shadow", "Kage", "H\u1EAFc", "B\u1EA1ch", "Phong", "H\u1ECFa", "L\xF4i", "B\u0103ng", "D\u1EA1", "Huy\u1EBFt", "Thi\xEAn", "Long", "T\u1EED", "\u1EA2nh", "S\xE1t", "V\xF4", "Akatsuki", "Uchiha", "Senju", "Hyuga", "Uzumaki", "Hatake", "Nara", "Sarutobi", "Yamanaka", "Inuzuka"];
            var NAME_B = ["Ninja", "Ki\u1EBFm", "Lang", "H\u1ED5", "\u01AFng", "X\xE0", "Qu\u1EF7", "Th\u1EA7n", "Ma", "H\u1ED3n", "V\u0169", "Tinh", "V\xE2n", "Nguy\u1EC7t", "Ryu", "Kenji", "Hayate", "Shinobu", "Kaito", "Takeshi", "Sora", "Rin", "Yuki", "Hana", "Akira", "Raiden"];
            var NAME_C = ["", "", "", " Jr", " X", " 99", " VN", " Pro", " Sama", " Kun", " San"];
            var HERO_POOL = null;
            function heroPool() {
              if (HERO_POOL) return HERO_POOL;
              HERO_POOL = [];
              for (var id in Config.hero) {
                var ok = Config.headOk.has(Number(id));
                for (var q = 1; q <= 17 && ok; q++) if (!(Config.heroQuality[q] || {})[id]) ok = false;
                if (ok) HERO_POOL.push(Number(id));
              }
              HERO_POOL.sort(function(a, b) {
                return a - b;
              });
              return HERO_POOL;
            }
            function heroPower(h) {
              var s = game.heroStats(h.hero_id, h.quality, h.lv);
              return Math.round(s.hp * 0.1 + s.atk * 0.6 + s.def * 0.3 + s.mp * 0.6 + s.mp_def * 0.3 + (s.cri + s.mp_cri) * 25);
            }
            function teamPower(list) {
              return list.reduce(function(s, h) {
                return s + heroPower(h);
              }, 0);
            }
            function heroesJson(list) {
              return JSON.stringify(list.map(function(h) {
                return game.heroRecord(h);
              }));
            }
            function makeBot(seed, t, botId) {
              t = t * require_botscale().factor();
              var rnd = mulberry32(seed);
              var pool = heroPool();
              var lv = Math.max(5, Math.min(Config.maxHeroLevel, Math.round(8 + (Config.maxHeroLevel - 8) * t + (rnd() - 0.5) * 6)));
              var quality = Math.max(1, Math.min(17, Math.round(1 + 16 * t + (rnd() - 0.5) * 2)));
              var heroes = [];
              var used = /* @__PURE__ */ new Set();
              while (heroes.length < 5) {
                var hid = pool[Math.floor(rnd() * pool.length)];
                if (used.has(hid)) continue;
                used.add(hid);
                var hl = Math.max(1, Math.min(Config.maxHeroLevel, lv + Math.round((rnd() - 0.5) * 4)));
                var sk = Math.max(1, Math.min(hl, 100));
                heroes.push({
                  hero_id: hid,
                  lv: hl,
                  exp: 0,
                  quality: quality,
                  has_awake: quality >= 9 ? 1 : 0,
                  skills: [sk, sk, sk, sk, sk]
                });
              }
              var name = NAME_A[Math.floor(rnd() * NAME_A.length)] + " " + NAME_B[Math.floor(rnd() * NAME_B.length)] + NAME_C[Math.floor(rnd() * NAME_C.length)];
              return {
                player_id: botId,
                player_name: name,
                player_icon: heroes[0].hero_id,
                player_lv: Math.max(10, Math.min(Config.maxTeamLevel, Math.round(10 + (Config.maxTeamLevel - 10) * t))),
                heroes: heroes,
                fight_value: teamPower(heroes)
              };
            }
            function rollWin(myFv, foeFv) {
              var ratio = myFv / Math.max(1, foeFv);
              var prob = Math.max(0.05, Math.min(0.95, 1 / (1 + Math.exp(-(ratio - 1) * 6))));
              return Math.random() < prob;
            }
            function dropToReward(r, mul) {
              var amount = r.amount * (mul || 1);
              switch (r.type) {
                case 1:
                case 6:
                case 7:
                  return {
                    type: 1,
                    item_id: r.item_id,
                    amount: amount
                  };
                // vật phẩm / hồn / mảnh
                case 2:
                  return {
                    type: 2,
                    item_id: r.item_id,
                    amount: amount
                  };
                // nhẫn thuật (equip)
                case 4:
                  return {
                    type: 3,
                    item_id: 0,
                    amount: amount
                  };
                // vàng
                case 5:
                  return {
                    type: 4,
                    item_id: 0,
                    amount: amount
                  };
                // kim cương
                case 9:
                  return {
                    type: 6,
                    item_id: 0,
                    amount: amount
                  };
                // điểm đấu trường
                case 10:
                  return {
                    type: 5,
                    item_id: 0,
                    amount: amount
                  };
                // thể lực
                default:
                  return null;
              }
            }
            var BOX_DROP_BY_ID = null;
            function boxDropRow(id) {
              if (!BOX_DROP_BY_ID) {
                BOX_DROP_BY_ID = {};
                var _iterator105 = _createForOfIteratorHelper(Config.raw.box_drop), _step105;
                try {
                  for (_iterator105.s(); !(_step105 = _iterator105.n()).done; ) {
                    var r = _step105.value;
                    BOX_DROP_BY_ID[r.id] = r;
                  }
                } catch (err) {
                  _iterator105.e(err);
                } finally {
                  _iterator105.f();
                }
              }
              return BOX_DROP_BY_ID[id];
            }
            function parseIds(str) {
              return String(str || "").split(",").map(Number).filter(function(x) {
                return x > 0;
              });
            }
            function heroPush(p, hid) {
              var h = p.heroes[hid];
              if (!h) return null;
              return ["Hero", {
                hero: Object.assign(game.heroRecord(h), {
                  status: (p.heroStatus || {})[hid] || 0
                })
              }];
            }
            function towerOf(p) {
              var w = weekOf(game.now());
              if (!p.tower || p.tower.week !== w) {
                p.tower = {
                  week: w,
                  curLayer: 1,
                  layers: {},
                  heros: ""
                };
              }
              return p.tower;
            }
            function towerLayerState(p, n) {
              var t = towerOf(p);
              if (!t.layers[n]) {
                var row = Config.raw.tower[n - 1];
                var boxes = [];
                for (var i = 1; i <= 4; i++) {
                  var rows = Config.boxDrop[row["box_id_" + i]] || [];
                  boxes.push(rows.length ? game.pickWeighted(rows).id : 0);
                }
                t.layers[n] = {
                  has_pass: 0,
                  boxes: boxes
                };
              }
              return t.layers[n];
            }
            function towerLayerRecord(p, n) {
              var t = towerOf(p);
              var st = towerLayerState(p, n);
              var bot = makeBot(t.week * 1e3 + n * 7 + 13, (n - 1) / (TOWER_MAX_LAYER - 1), BOT_ID_BASE + 100 + n);
              return {
                layer: n,
                has_pass: st.has_pass,
                player_id: bot.player_id,
                player_icon: bot.player_icon,
                player_lv: bot.player_lv,
                player_name: bot.player_name,
                fight_value: bot.fight_value,
                heros: heroesJson(bot.heroes),
                box_1_id: st.boxes[0],
                box_2_id: st.boxes[1],
                box_3_id: st.boxes[2],
                box_4_id: st.boxes[3]
              };
            }
            function towerInfo(p) {
              var t = towerOf(p);
              return {
                tower: {
                  cur_layer: t.curLayer,
                  heros: t.heros || ""
                },
                layer: towerLayerRecord(p, t.curLayer),
                max: TOWER_MAX_LAYER,
                // "hôm nay mở đến tầng" (bản local mở hết)
                refreshTime: Math.max(0, weekEnd(game.now()) - game.now())
              };
            }
            var H = {};
            H.PlayerTowerInfo = function(s) {
              var d = towerInfo(s.player);
              store.save();
              return d;
            };
            H.GetTowerLayer = function(s, _ref258) {
              var _ref259 = _slicedToArray(_ref258, 1), layer = _ref259[0];
              var n = Number(layer);
              if (!(n >= 1 && n <= TOWER_MAX_LAYER)) return {
                error: "Kh\xF4ng c\xF3 t\u1EA7ng " + layer
              };
              var d = {
                layer: towerLayerRecord(s.player, n)
              };
              store.save();
              return d;
            };
            H.CheckTowerTime = function(s) {
              var t = towerOf(s.player);
              if (s.player.attr.team_lv < gv("TOWER_OPEN_LV", 60)) return {
                error: "C\u1EA7n \u0111\u1ED9i c\u1EA5p " + gv("TOWER_OPEN_LV", 60)
              };
              if (towerLayerState(s.player, t.curLayer).has_pass) return {
                error: "\u0110\xE3 qua h\u1EBFt t\u1EA7ng, ch\u1EDD tu\u1EA7n sau \u0111\u1EB7t l\u1EA1i"
              };
              return {};
            };
            H.BeforeTowerFight = function(s, _ref260) {
              var _ref261 = _slicedToArray(_ref260, 1), heroids = _ref261[0];
              var p = s.player;
              var t = towerOf(p);
              var st = towerLayerState(p, t.curLayer);
              if (st.has_pass) return {
                error: "T\u1EA7ng n\xE0y \u0111\xE3 qua"
              };
              var heroIds = parseIds(heroids).filter(function(id) {
                return p.heroes[id];
              });
              if (!heroIds.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              var sign = store.randomKey(16);
              s.fights[sign] = {
                kind: "tower",
                layer: t.curLayer,
                heroIds: heroIds,
                started: game.now()
              };
              return {
                sign: sign,
                items: []
              };
            };
            H.AfterTowerFight = function(s, _ref262) {
              var _ref263 = _slicedToArray(_ref262, 2), sign = _ref263[0], heroObj = _ref263[1];
              var p = s.player;
              var f = s.fights[sign];
              if (!f || f.kind !== "tower") return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete s.fights[sign];
              var t = towerOf(p);
              var st = towerLayerState(p, f.layer);
              st.has_pass = 1;
              if (f.layer === t.curLayer && t.curLayer < TOWER_MAX_LAYER) t.curLayer += 1;
              t.heros = typeof heroObj === "string" ? heroObj : heroObj ? JSON.stringify(heroObj) : "";
              var gold = 5e3 + 1e3 * f.layer;
              var pushes = game.grantAll(p, [{
                type: 3,
                item_id: 0,
                amount: gold
              }]);
              return {
                data: {
                  gold: gold,
                  layer: f.layer,
                  cur_layer: t.curLayer,
                  items: []
                },
                pushes: pushes
              };
            };
            H.OpenTowerBox = function(s, _ref264) {
              var _ref265 = _slicedToArray(_ref264, 1), layer = _ref265[0];
              var p = s.player;
              var n = Number(layer);
              if (!(n >= 1 && n <= TOWER_MAX_LAYER)) return {
                error: "Kh\xF4ng c\xF3 t\u1EA7ng " + layer
              };
              var st = towerLayerState(p, n);
              if (!st.has_pass) return {
                error: "Ch\u01B0a qua t\u1EA7ng n\xE0y"
              };
              var remain = st.boxes.map(function(b, i) {
                return b ? i : -1;
              }).filter(function(i) {
                return i >= 0;
              });
              if (!remain.length) return {
                error: "T\u1EA7ng n\xE0y \u0111\xE3 nh\u1EADn h\u1EBFt th\u01B0\u1EDFng"
              };
              var opened = 4 - remain.length;
              var cost = gv("TOWER_BOX_" + (opened + 1) + "_STONE", 0);
              if (p.attr.stone < cost) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.stone -= cost;
              var idx = remain[Math.floor(Math.random() * remain.length)];
              var row = boxDropRow(st.boxes[idx]);
              st.boxes[idx] = 0;
              var reward = row ? dropToReward(row, 2) : null;
              var pushes = game.grantAll(p, reward ? [reward] : []);
              var item = row ? {
                type: row.type,
                item_id: row.item_id,
                amount: row.amount * 2
              } : null;
              return {
                data: {
                  item: item,
                  layer: towerLayerRecord(p, n)
                },
                pushes: pushes
              };
            };
            function noendOf(p, difficult) {
              var d = Number(difficult);
              if (!NOEND_START_ID[d]) return null;
              if (!p.noend) p.noend = {};
              if (!p.noend[d]) p.noend[d] = {
                layer: 0,
                maxLayer: 0,
                status: 0,
                refreshSeen: 0
              };
              var n = p.noend[d];
              var bought = p.daily["PLAYER_GOODS2_COUNT_ID_" + NOEND_REFRESH_GOODS[d]] || 0;
              if (bought > n.refreshSeen) {
                n.refreshSeen = bought;
                n.layer = 0;
                n.status = 0;
              }
              return n;
            }
            function noendInfo(n) {
              return {
                layer: n.layer,
                max_layer: n.maxLayer,
                status: n.status
              };
            }
            H.NoEndTowerInfo = function(s, _ref266) {
              var _ref267 = _slicedToArray(_ref266, 1), difficult = _ref267[0];
              var n = noendOf(s.player, difficult);
              if (!n) return {
                error: "Kh\xF4ng c\xF3 \u0111\u1ED9 kh\xF3 " + difficult
              };
              store.save();
              return noendInfo(n);
            };
            H.BeforeNoEndTowerFight = function(s, _ref268) {
              var _ref269 = _slicedToArray(_ref268, 2), heroids = _ref269[0], difficult = _ref269[1];
              var p = s.player;
              var d = Number(difficult);
              var n = noendOf(p, d);
              if (!n) return {
                error: "Kh\xF4ng c\xF3 \u0111\u1ED9 kh\xF3 " + difficult
              };
              if (n.status !== 0) return {
                error: "H\xE3y m\u1EDF h\xF2m t\u1EA7ng n\xE0y tr\u01B0\u1EDBc"
              };
              if (n.layer >= NOEND_MAX_LAYER) return {
                error: "\u0110\xE3 l\xEAn \u0111\u1EBFn \u0111\u1EC9nh th\xE1p"
              };
              var chapterId = NOEND_START_ID[d] + n.layer + 1;
              if (!Config.chapter[chapterId] || !(Config.chapterNpc[chapterId] || {})[d]) return {
                error: "Kh\xF4ng c\xF3 \u1EA3i " + chapterId
              };
              var heroIds = parseIds(heroids).filter(function(id) {
                return p.heroes[id];
              });
              if (!heroIds.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              var sign = store.randomKey(16);
              s.fights[sign] = {
                kind: "noend",
                difficult: d,
                layer: n.layer + 1,
                chapterId: chapterId,
                heroIds: heroIds,
                started: game.now()
              };
              return {
                sign: sign,
                seed: Math.floor(Math.random() * 1e9),
                items: []
              };
            };
            H.AfterNoEndTowerFight = function(s, _ref270) {
              var _ref271 = _slicedToArray(_ref270, 2), sign = _ref271[0], isWin = _ref271[1];
              var p = s.player;
              var f = s.fights[sign];
              if (!f || f.kind !== "noend") return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete s.fights[sign];
              var n = noendOf(p, f.difficult);
              var win = Number(isWin) === 1 || isWin === true;
              if (win && n.layer === f.layer - 1) {
                n.layer = f.layer;
                n.status = 1;
                if (n.layer > n.maxLayer) n.maxLayer = n.layer;
              }
              store.save();
              return Object.assign({
                is_win: win ? 1 : 0,
                exp: 0,
                gold: 0,
                items: []
              }, noendInfo(n));
            };
            function towerBonus() {
              return [];
            }
            H.OpenNoEndTowerBox = function(s, _ref272) {
              var _ref273 = _slicedToArray(_ref272, 1), difficult = _ref273[0];
              var p = s.player;
              var d = Number(difficult);
              var n = noendOf(p, d);
              if (!n) return {
                error: "Kh\xF4ng c\xF3 \u0111\u1ED9 kh\xF3 " + difficult
              };
              if (n.status !== 1) return {
                error: "Kh\xF4ng c\xF3 h\xF2m \u0111\u1EC3 m\u1EDF"
              };
              var chapterId = NOEND_START_ID[d] + n.layer;
              var boxes = Config.raw.chapter_box.filter(function(r2) {
                return r2.chapter_id === chapterId && r2.box_id;
              });
              var rewards = [];
              var grants = [];
              var _iterator106 = _createForOfIteratorHelper(boxes), _step106;
              try {
                for (_iterator106.s(); !(_step106 = _iterator106.n()).done; ) {
                  var b = _step106.value;
                  var _iterator108 = _createForOfIteratorHelper(Config.boxDrop[b.box_id] || []), _step108;
                  try {
                    for (_iterator108.s(); !(_step108 = _iterator108.n()).done; ) {
                      var r = _step108.value;
                      rewards.push({
                        type: r.type,
                        item_id: r.item_id,
                        amount: r.amount
                      });
                      var _g3 = dropToReward(r, 1);
                      if (_g3) grants.push(_g3);
                    }
                  } catch (err) {
                    _iterator108.e(err);
                  } finally {
                    _iterator108.f();
                  }
                }
              } catch (err) {
                _iterator106.e(err);
              } finally {
                _iterator106.f();
              }
              if (d === 14) {
                var _iterator107 = _createForOfIteratorHelper(towerBonus(n)), _step107;
                try {
                  for (_iterator107.s(); !(_step107 = _iterator107.n()).done; ) {
                    var g = _step107.value;
                    rewards.push({
                      type: g.type,
                      item_id: g.item_id,
                      amount: g.amount
                    });
                    grants.push(g);
                  }
                } catch (err) {
                  _iterator107.e(err);
                } finally {
                  _iterator107.f();
                }
              }
              n.status = 0;
              var pushes = game.grantAll(p, grants);
              return {
                data: Object.assign({
                  rewards: rewards
                }, noendInfo(n)),
                pushes: pushes
              };
            };
            H.NoEndSkipLayer = function(s, _ref274) {
              var _ref275 = _slicedToArray(_ref274, 1), difficult = _ref275[0];
              var p = s.player;
              var n = noendOf(p, difficult);
              if (!n) return {
                error: "Kh\xF4ng c\xF3 \u0111\u1ED9 kh\xF3 " + difficult
              };
              if (n.status !== 0) return {
                error: "H\xE3y m\u1EDF h\xF2m t\u1EA7ng n\xE0y tr\u01B0\u1EDBc"
              };
              if (n.layer >= n.maxLayer) return {
                error: "Ch\u1EC9 b\u1ECF qua \u0111\u01B0\u1EE3c t\u1EA7ng \u0111\xE3 t\u1EEBng v\u01B0\u1EE3t"
              };
              var cost = gv("NOEND_TOWER_SKIP_COST_COIN", 300);
              if (p.attr.stone < cost) return {
                error: "Kh\xF4ng \u0111\u1EE7 kim c\u01B0\u01A1ng"
              };
              p.attr.stone -= cost;
              n.layer += 1;
              n.status = 1;
              store.save();
              return {
                data: noendInfo(n),
                pushes: [game.attrPush(p)]
              };
            };
            H.NoEndTowerRank = function(s, _ref276) {
              var _ref277 = _slicedToArray(_ref276, 1), difficult = _ref277[0];
              var p = s.player;
              var d = Number(difficult);
              var n = noendOf(p, d);
              if (!n) return {
                error: "Kh\xF4ng c\xF3 \u0111\u1ED9 kh\xF3 " + difficult
              };
              var ranks = [];
              for (var i = 0; i < 50; i++) {
                var bot = makeBot(d * 1e5 + i * 31 + 7, 1 - i / 60, BOT_ID_BASE + 1e3 + d * 100 + i);
                var rnd = mulberry32(d * 7919 + i);
                var layer = Math.max(1, Math.min(NOEND_MAX_LAYER, Math.round(NOEND_MAX_LAYER - i * 1.8 - rnd() * 3)));
                ranks.push({
                  player_id: bot.player_id,
                  icon: bot.player_icon,
                  player_name: bot.player_name,
                  player_lv: bot.player_lv,
                  group_name: "",
                  layer: layer
                });
              }
              if (n.maxLayer > 0) ranks.push({
                player_id: p.player.id,
                icon: p.attr.icon,
                player_name: p.attr.team_name,
                player_lv: p.attr.team_lv,
                group_name: "",
                layer: n.maxLayer
              });
              ranks.sort(function(a, b) {
                return b.layer - a.layer || (a.player_id === p.player.id ? -1 : 1);
              });
              return {
                ranks: ranks.slice(0, 50)
              };
            };
            function treasureOf(p) {
              if (!p.treasure) p.treasure = {
                holds: [],
                nextId: 1,
                found: null,
                day: 0,
                history: [],
                nextHistoryId: 1
              };
              var t = p.treasure;
              var today = dayOf(game.now());
              if (t.day !== today) {
                t.day = today;
                delete p.daily.DUG_COUNT;
                delete p.daily.PLUNDER_COUNT;
              }
              if (!p.heroStatus) p.heroStatus = {};
              return t;
            }
            function fullSeconds() {
              return 3600 * gv("TREASURE_FULL_HORE", 4);
            }
            function holdMax(p) {
              return 2 + Math.floor(p.attr.vip_lv / 6);
            }
            function holdMaxToday(p) {
              return 6 + Math.floor(p.attr.vip_lv / 3);
            }
            function plunderMax(p) {
              return 2 + p.attr.vip_lv + 5 * (p.daily.PLAYER_GOODS2_COUNT_ID_10001 || 0) + (p.god ? 999 : 0);
            }
            function cunRes(lv) {
              return 3e3 + Math.min(lv, 40) * 100;
            }
            function gangRes(lv) {
              return 1 + Math.floor(Math.min(lv, 40) / 10);
            }
            function linRes(lv) {
              return gangRes(lv);
            }
            function holdHeroes(p, hold) {
              return hold.hero_ids.filter(function(id) {
                return p.heroes[id];
              }).map(function(id) {
                return p.heroes[id];
              });
            }
            function holdCanPick(hold) {
              return hold.status === 2 || game.now() - hold.create_time >= fullSeconds() ? 1 : 0;
            }
            function holdRecord(p, hold) {
              var heroes = holdHeroes(p, hold);
              return {
                id: hold.id,
                status: hold.status,
                types: hold.types,
                can_pick: holdCanPick(hold),
                has_pick: 0,
                hero_ids: hold.hero_ids.join(","),
                player_id: p.player.id,
                player_lv: p.attr.team_lv,
                player_name: p.attr.team_name,
                player_icon: p.attr.icon,
                fight_value: teamPower(heroes),
                create_time: hold.create_time,
                plunder_time: hold.plunder_time || 0,
                heros: heroesJson(heroes)
              };
            }
            function foundRecord(f) {
              return {
                id: f.id,
                status: 1,
                types: f.types,
                can_pick: 0,
                has_pick: 0,
                hero_ids: f.heroes.map(function(h) {
                  return h.hero_id;
                }).join(","),
                player_id: f.player_id,
                player_lv: f.player_lv,
                player_name: f.player_name,
                player_icon: f.player_icon,
                fight_value: f.fight_value,
                create_time: f.create_time,
                plunder_time: 0,
                heros: heroesJson(f.heroes)
              };
            }
            function harvestRewards(p, hold) {
              var allTime = hold.plunder_time > 0 ? hold.plunder_time - hold.create_time : fullSeconds();
              var times = Math.floor(allTime / 180);
              if (hold.status === 2) times = times / 2;
              var lv = p.attr.team_lv;
              var rewards = [];
              if (hold.types === HOLD_CUN) rewards.push({
                type: 3,
                item_id: 0,
                amount: 5 * Math.floor(times * cunRes(lv) / 20)
              });
              else if (hold.types === HOLD_GANG) rewards.push({
                type: 1,
                item_id: ITEM_GANG,
                amount: 5 * Math.floor(times * gangRes(lv) / 20)
              });
              else rewards.push({
                type: 1,
                item_id: ITEM_LIN,
                amount: 5 * Math.floor(times * linRes(lv) / 20)
              });
              rewards.push({
                type: 4,
                item_id: 0,
                amount: 5 * Math.floor(times * 3 / 20)
              });
              if (hold.status !== 2) rewards.push({
                type: 1,
                item_id: ITEM_SWEEP,
                amount: 5 * Math.floor(times / 20)
              });
              return rewards.filter(function(r) {
                return r.amount > 0;
              });
            }
            function addHistory(p, atk, hold, atkWin, defHeroes) {
              var t = treasureOf(p);
              var rec = {
                id: t.nextHistoryId++,
                types: hold.types,
                treasure_id: hold.id,
                create_time: game.now(),
                is_win: atkWin ? 1 : 0,
                atk_id: atk.player_id,
                atk_lv: atk.player_lv,
                atk_icon: atk.player_icon,
                atk_name: atk.player_name,
                def_id: p.player.id,
                def_lv: p.attr.team_lv,
                def_icon: p.attr.icon,
                def_name: p.attr.team_name,
                atk_heros: heroesJson(atk.heroes),
                def_heros: heroesJson(defHeroes)
              };
              t.history.unshift(rec);
              if (t.history.length > HISTORY_MAX) t.history.length = HISTORY_MAX;
              return rec;
            }
            function simulateRaids(p) {
              var t = treasureOf(p);
              var now = game.now();
              var protect = 3600 * gv("TREASURE_PORTECT_HOUR", 2);
              var changed = false;
              var _iterator109 = _createForOfIteratorHelper(t.holds), _step109;
              try {
                for (_iterator109.s(); !(_step109 = _iterator109.n()).done; ) {
                  var hold = _step109.value;
                  if (hold.status !== 1 || hold.raided) continue;
                  if (now - hold.create_time < protect || now - hold.create_time >= fullSeconds()) continue;
                  if (now - (hold.lastRaidCheck || hold.create_time) < 1200) continue;
                  hold.lastRaidCheck = now;
                  if (Math.random() >= 0.2) continue;
                  var defHeroes = holdHeroes(p, hold);
                  var bot = makeBot(now ^ hold.id * 2654435761, Math.min(1, Math.max(0.05, p.attr.team_lv / Config.maxTeamLevel)), BOT_ID_BASE + 500 + hold.id % 400);
                  var atkWin = rollWin(bot.fight_value, teamPower(defHeroes));
                  hold.raided = 1;
                  if (atkWin) {
                    hold.status = 2;
                    hold.plunder_time = now;
                  }
                  addHistory(p, bot, hold, atkWin, defHeroes);
                  changed = true;
                }
              } catch (err) {
                _iterator109.e(err);
              } finally {
                _iterator109.f();
              }
              if (changed) store.save();
            }
            function releaseHeroes(p, ids) {
              var pushes = [];
              var _iterator110 = _createForOfIteratorHelper(ids), _step110;
              try {
                for (_iterator110.s(); !(_step110 = _iterator110.n()).done; ) {
                  var id = _step110.value;
                  delete p.heroStatus[id];
                  var push = heroPush(p, id);
                  if (push) pushes.push(push);
                }
              } catch (err) {
                _iterator110.e(err);
              } finally {
                _iterator110.f();
              }
              return pushes;
            }
            H.GetTreasureDropMulti = function() {
              return {
                mulit: 0
              };
            };
            H.PlayerTreasure = function(s) {
              var p = s.player;
              var t = treasureOf(p);
              simulateRaids(p);
              if (t.found && t.found.heroes.some(function(h) {
                return !Config.headOk.has(Number(h.hero_id));
              })) t.found = null;
              var treasures = t.holds.map(function(h) {
                return holdRecord(p, h);
              });
              if (t.found) treasures.push(foundRecord(t.found));
              return {
                treasures: treasures
              };
            };
            H.TreasureInfo = function(s, _ref278) {
              var _ref279 = _slicedToArray(_ref278, 2), playerId = _ref279[0], id = _ref279[1];
              var p = s.player;
              var t = treasureOf(p);
              var tid = Number(id);
              if (Number(playerId) === p.player.id) {
                var hold = t.holds.find(function(h) {
                  return h.id === tid;
                });
                if (!hold) return {
                  error: "Kh\xF4ng c\xF3 c\u1EE9 \u0111i\u1EC3m " + id
                };
                return {
                  treasure: holdRecord(p, hold)
                };
              }
              if (t.found && t.found.id === tid) return {
                treasure: foundRecord(t.found),
                group_name: ""
              };
              return {
                error: "C\u1EE9 \u0111i\u1EC3m kh\xF4ng c\xF2n"
              };
            };
            H.SearchTreasure = function(s) {
              var p = s.player;
              var t = treasureOf(p);
              if (p.attr.gold < FIND_GOLD) return {
                error: "Kh\xF4ng \u0111\u1EE7 v\xE0ng"
              };
              p.attr.gold -= FIND_GOLD;
              var now = game.now();
              var seed = now * 31 + p.player.id * 7 + Math.floor(Math.random() * 1e5);
              var strength = Math.min(1, Math.max(0.05, p.attr.team_lv / Config.maxTeamLevel + (Math.random() - 0.5) * 0.2));
              var bot = makeBot(seed, strength, BOT_ID_BASE + 1 + Math.floor(Math.random() * 400));
              var elapsed = 600 + Math.floor(Math.random() * (fullSeconds() - 1200));
              t.found = Object.assign(bot, {
                id: 5e5 + t.nextId++,
                types: 1 + Math.floor(Math.random() * 3),
                create_time: now - elapsed
              });
              store.save();
              return {
                data: {
                  treasure: foundRecord(t.found),
                  group_name: ""
                },
                pushes: [game.attrPush(p)]
              };
            };
            H.DugTreasure = function(s, _ref280) {
              var _ref281 = _slicedToArray(_ref280, 2), hold = _ref281[0], idsStr = _ref281[1];
              var p = s.player;
              var t = treasureOf(p);
              var types = Number(hold);
              if (![HOLD_CUN, HOLD_GANG, HOLD_LIN].includes(types)) return {
                error: "Lo\u1EA1i c\u1EE9 \u0111i\u1EC3m kh\xF4ng h\u1EE3p l\u1EC7"
              };
              if (p.attr.team_lv < gv("TREASURE_OPEN_LV", 30)) return {
                error: "C\u1EA7n \u0111\u1ED9i c\u1EA5p " + gv("TREASURE_OPEN_LV", 30)
              };
              if (t.holds.length >= holdMax(p)) return {
                error: "\u0110\xE3 chi\u1EBFm t\u1ED1i \u0111a " + holdMax(p) + " c\u1EE9 \u0111i\u1EC3m"
              };
              if ((p.daily.DUG_COUNT || 0) >= holdMaxToday(p)) return {
                error: "H\xF4m nay h\u1EBFt l\u01B0\u1EE3t chi\u1EBFm"
              };
              var ids = _toConsumableArray(new Set(parseIds(idsStr))).filter(function(id2) {
                return p.heroes[id2];
              });
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              if (ids.length > 5) return {
                error: "T\u1ED1i \u0111a 5 t\u01B0\u1EDBng"
              };
              var _iterator111 = _createForOfIteratorHelper(ids), _step111;
              try {
                for (_iterator111.s(); !(_step111 = _iterator111.n()).done; ) {
                  var id = _step111.value;
                  if (p.heroStatus[id] === MINING_STATUS) return {
                    error: "T\u01B0\u1EDBng \u0111ang gi\u1EEF c\u1EE9 \u0111i\u1EC3m kh\xE1c"
                  };
                  else if (p.heroStatus[id] === 1) return {
                    error: "T\u01B0\u1EDBng \u0111ang canh doanh tr\u1EA1i"
                  };
                }
              } catch (err) {
                _iterator111.e(err);
              } finally {
                _iterator111.f();
              }
              var h = {
                id: t.nextId++,
                types: types,
                hero_ids: ids,
                create_time: game.now(),
                plunder_time: 0,
                status: 1
              };
              t.holds.push(h);
              p.daily.DUG_COUNT = (p.daily.DUG_COUNT || 0) + 1;
              require_economy().bump(p, "daily_16");
              var pushes = [];
              var _iterator112 = _createForOfIteratorHelper(ids), _step112;
              try {
                for (_iterator112.s(); !(_step112 = _iterator112.n()).done; ) {
                  var _id10 = _step112.value;
                  p.heroStatus[_id10] = MINING_STATUS;
                  pushes.push(heroPush(p, _id10));
                }
              } catch (err) {
                _iterator112.e(err);
              } finally {
                _iterator112.f();
              }
              store.save();
              return {
                data: {
                  treasure: holdRecord(p, h)
                },
                pushes: pushes
              };
            };
            H.ReviceTreasure = function(s, _ref282) {
              var _ref283 = _slicedToArray(_ref282, 1), id = _ref283[0];
              var p = s.player;
              var t = treasureOf(p);
              var i = t.holds.findIndex(function(h) {
                return h.id === Number(id);
              });
              if (i < 0) return {
                error: "Kh\xF4ng c\xF3 c\u1EE9 \u0111i\u1EC3m " + id
              };
              var hold = t.holds[i];
              if (!holdCanPick(hold)) return {
                error: "Ch\u01B0a \u0111\u1EBFn gi\u1EDD thu ho\u1EA1ch"
              };
              var rewards = harvestRewards(p, hold);
              t.holds.splice(i, 1);
              var pushes = releaseHeroes(p, hold.hero_ids).concat(game.grantAll(p, rewards));
              return {
                data: {
                  rewards: rewards
                },
                pushes: pushes
              };
            };
            H.HeroRecall = function(s, _ref284) {
              var _ref285 = _slicedToArray(_ref284, 2), treasureId = _ref285[0], heroId = _ref285[1];
              var p = s.player;
              var t = treasureOf(p);
              var hold = t.holds.find(function(h) {
                return h.id === Number(treasureId);
              });
              var hid = Number(heroId);
              if (!hold || !hold.hero_ids.includes(hid)) return {
                error: "T\u01B0\u1EDBng kh\xF4ng \u1EDF c\u1EE9 \u0111i\u1EC3m n\xE0y"
              };
              hold.hero_ids = hold.hero_ids.filter(function(x) {
                return x !== hid;
              });
              var pushes = releaseHeroes(p, [hid]);
              store.save();
              return {
                data: {},
                pushes: pushes
              };
            };
            H.ResetTreasureLinneup = function(s, _ref286) {
              var _ref287 = _slicedToArray(_ref286, 2), id = _ref287[0], idsStr = _ref287[1];
              var p = s.player;
              var t = treasureOf(p);
              var hold = t.holds.find(function(h) {
                return h.id === Number(id);
              });
              if (!hold) return {
                error: "Kh\xF4ng c\xF3 c\u1EE9 \u0111i\u1EC3m " + id
              };
              var ids = _toConsumableArray(new Set(parseIds(idsStr))).filter(function(x2) {
                return p.heroes[x2];
              });
              if (!ids.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              if (ids.length > 5) return {
                error: "T\u1ED1i \u0111a 5 t\u01B0\u1EDBng"
              };
              var _iterator113 = _createForOfIteratorHelper(ids), _step113;
              try {
                for (_iterator113.s(); !(_step113 = _iterator113.n()).done; ) {
                  var x = _step113.value;
                  if (p.heroStatus[x] === MINING_STATUS && !hold.hero_ids.includes(x)) return {
                    error: "T\u01B0\u1EDBng \u0111ang gi\u1EEF c\u1EE9 \u0111i\u1EC3m kh\xE1c"
                  };
                }
              } catch (err) {
                _iterator113.e(err);
              } finally {
                _iterator113.f();
              }
              var pushes = releaseHeroes(p, hold.hero_ids.filter(function(x2) {
                return !ids.includes(x2);
              }));
              hold.hero_ids = ids;
              var _iterator114 = _createForOfIteratorHelper(ids), _step114;
              try {
                for (_iterator114.s(); !(_step114 = _iterator114.n()).done; ) {
                  var _x2 = _step114.value;
                  p.heroStatus[_x2] = MINING_STATUS;
                  pushes.push(heroPush(p, _x2));
                }
              } catch (err) {
                _iterator114.e(err);
              } finally {
                _iterator114.f();
              }
              store.save();
              return {
                data: {
                  treasure: holdRecord(p, hold)
                },
                pushes: pushes
              };
            };
            H.PlunderHistorys = function(s) {
              simulateRaids(s.player);
              return {
                historys: treasureOf(s.player).history
              };
            };
            H.PlunderHistoryInfo = function(s, _ref288) {
              var _ref289 = _slicedToArray(_ref288, 1), treasureId = _ref289[0];
              var h = treasureOf(s.player).history.find(function(x) {
                return x.treasure_id === Number(treasureId);
              });
              return h ? {
                history: h
              } : {
                error: "Kh\xF4ng c\xF3 ghi ch\xE9p"
              };
            };
            H.BeforePlunderTreasure = function(s, _ref290) {
              var _ref291 = _slicedToArray(_ref290, 3), playerId = _ref291[0], treasureId = _ref291[1], heroids = _ref291[2];
              var p = s.player;
              var t = treasureOf(p);
              if (!t.found || t.found.id !== Number(treasureId) || t.found.player_id !== Number(playerId)) return {
                error: "C\u1EE9 \u0111i\u1EC3m kh\xF4ng c\xF2n, h\xE3y t\xECm l\u1EA1i"
              };
              if ((p.daily.PLUNDER_COUNT || 0) >= plunderMax(p)) return {
                error: "H\xF4m nay h\u1EBFt l\u01B0\u1EE3t c\u01B0\u1EDBp"
              };
              var heroIds = parseIds(heroids).filter(function(id) {
                return p.heroes[id];
              });
              if (!heroIds.length) return {
                error: "\u0110\u1ED9i h\xECnh tr\u1ED1ng"
              };
              var sign = store.randomKey(16);
              s.fights[sign] = {
                kind: "plunder",
                foundId: t.found.id,
                heroIds: heroIds,
                started: game.now()
              };
              return {
                sign: sign,
                seed: Math.floor(Math.random() * 1e9),
                items: []
              };
            };
            H.AfterPlunderTreasure = function(s, _ref292) {
              var _ref293 = _slicedToArray(_ref292, 2), sign = _ref293[0], isWin = _ref293[1];
              var p = s.player;
              var t = treasureOf(p);
              var f = s.fights[sign];
              if (!f || f.kind !== "plunder") return {
                error: "M\xE3 tr\u1EADn kh\xF4ng h\u1EE3p l\u1EC7"
              };
              delete s.fights[sign];
              p.daily.PLUNDER_COUNT = (p.daily.PLUNDER_COUNT || 0) + 1;
              var found = t.found && t.found.id === f.foundId ? t.found : null;
              t.found = null;
              var win = Number(isWin) === 1 || isWin === true;
              if (!win || !found) {
                store.save();
                return {
                  data: {
                    gold: 0,
                    items: [],
                    tg_num: 0
                  },
                  pushes: [game.attrPush(p)]
                };
              }
              var times = Math.floor(Math.floor((game.now() - found.create_time) / 180) / 2);
              var lv = found.player_lv;
              var gold = 0;
              var items = [];
              if (found.types === HOLD_CUN) gold = 5 * Math.floor(times * cunRes(lv) / 20);
              else if (found.types === HOLD_GANG) items.push({
                type: 1,
                item_id: ITEM_GANG,
                amount: 5 * Math.floor(times * gangRes(lv) / 20)
              });
              else items.push({
                type: 1,
                item_id: ITEM_LIN,
                amount: 5 * Math.floor(times * linRes(lv) / 20)
              });
              var stone = 5 * Math.floor(times * 3 / 20);
              var tgNum = 5 * Math.floor(times / 20);
              var rewards = items.filter(function(it) {
                return it.amount > 0;
              }).map(function(it) {
                return {
                  type: 1,
                  item_id: it.item_id,
                  amount: it.amount
                };
              });
              if (gold) rewards.push({
                type: 3,
                item_id: 0,
                amount: gold
              });
              if (stone) rewards.push({
                type: 4,
                item_id: 0,
                amount: stone
              });
              if (tgNum) rewards.push({
                type: 1,
                item_id: ITEM_SWEEP,
                amount: tgNum
              });
              var pushes = game.grantAll(p, rewards);
              return {
                data: {
                  gold: gold,
                  items: items.filter(function(it) {
                    return it.amount > 0;
                  }),
                  tg_num: tgNum,
                  stone: stone
                },
                pushes: pushes
              };
            };
            function pushesOf(r) {
              return r && r.pushes ? r.pushes : [];
            }
            function dataOf(r) {
              return r && r.data !== void 0 ? r.data : r;
            }
            function bestHeroes(p, skipMining) {
              return Object.values(p.heroes).filter(function(h) {
                return !(skipMining && p.heroStatus[h.hero_id]);
              }).sort(function(a, b) {
                return heroPower(b) - heroPower(a);
              }).slice(0, 5);
            }
            H.NRAutoHold = function(s) {
              var p = s.player;
              var t = treasureOf(p);
              simulateRaids(p);
              var pushes = [];
              var sum = {
                harvested: 0,
                dug: 0,
                gold: 0,
                stone: 0,
                items: 0,
                why: ""
              };
              var _iterator115 = _createForOfIteratorHelper(t.holds.slice()), _step115;
              try {
                for (_iterator115.s(); !(_step115 = _iterator115.n()).done; ) {
                  var h = _step115.value;
                  if (!holdCanPick(h)) continue;
                  var _r22 = H.ReviceTreasure(s, [h.id]);
                  if (_r22.error) continue;
                  sum.harvested++;
                  _callSpread(pushes.push, pushes, _toConsumableArray(pushesOf(_r22)));
                  var _iterator116 = _createForOfIteratorHelper(dataOf(_r22).rewards || []), _step116;
                  try {
                    for (_iterator116.s(); !(_step116 = _iterator116.n()).done; ) {
                      var x = _step116.value;
                      if (x.type === 3) sum.gold += x.amount;
                      else if (x.type === 4) sum.stone += x.amount;
                      else sum.items += 1;
                    }
                  } catch (err) {
                    _iterator116.e(err);
                  } finally {
                    _iterator116.f();
                  }
                }
              } catch (err) {
                _iterator115.e(err);
              } finally {
                _iterator115.f();
              }
              var kind = 0;
              for (; ; ) {
                var heroes = bestHeroes(p, true);
                if (!heroes.length) {
                  sum.why = "h\u1EBFt t\u01B0\u1EDBng r\u1EA3nh";
                  break;
                }
                var r = H.DugTreasure(s, [1 + kind++ % 3, heroes.map(function(h2) {
                  return h2.hero_id;
                }).join(",")]);
                if (r.error) {
                  sum.why = r.error;
                  break;
                }
                sum.dug++;
                _callSpread(pushes.push, pushes, _toConsumableArray(pushesOf(r)));
              }
              store.save();
              return {
                data: Object.assign(sum, {
                  holds: t.holds.length
                }),
                pushes: pushes
              };
            };
            H.NRAutoPlunder = function(s) {
              var p = s.player;
              var t = treasureOf(p);
              var pushes = [];
              var sum = {
                fights: 0,
                wins: 0,
                gold: 0,
                stone: 0,
                items: 0,
                why: ""
              };
              for (var i = 0; i < 60; i++) {
                var found = H.SearchTreasure(s, []);
                if (found.error) {
                  sum.why = found.error;
                  break;
                }
                _callSpread(pushes.push, pushes, _toConsumableArray(pushesOf(found)));
                var heroes = bestHeroes(p, false);
                if (!heroes.length) {
                  sum.why = "ch\u01B0a c\xF3 t\u01B0\u1EDBng";
                  break;
                }
                var tf = t.found;
                var b = H.BeforePlunderTreasure(s, [tf.player_id, tf.id, heroes.map(function(h) {
                  return h.hero_id;
                }).join(",")]);
                if (b.error) {
                  sum.why = b.error;
                  break;
                }
                var win = rollWin(teamPower(heroes), tf.fight_value);
                var a = H.AfterPlunderTreasure(s, [b.sign, win ? 1 : 0]);
                _callSpread(pushes.push, pushes, _toConsumableArray(pushesOf(a)));
                var d = dataOf(a) || {};
                sum.fights++;
                if (win) {
                  sum.wins++;
                  sum.gold += d.gold || 0;
                  sum.stone += d.stone || 0;
                  sum.items += (d.items || []).length + (d.tg_num ? 1 : 0);
                }
              }
              store.save();
              return {
                data: sum,
                pushes: pushes
              };
            };
            module22.exports = H;
          }
        });
        var require_xmas_boss = __commonJS2({
          "server/features/xmas_boss.js": function server_features_xmas_bossJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var H = {};
            var MAX_TURNS = 2;
            var TURN_SECS = 300;
            var MAX_MEMBERS = 3;
            var MAX_NINJA = 2;
            var SNOW_ITEM = 10220;
            var DIFFS = [{
              chapterId: 55093,
              mult: 1,
              snow: [5, 10]
            }, {
              chapterId: 55095,
              mult: 1,
              snow: [10, 20]
            }, {
              chapterId: 55096,
              mult: 2.5,
              snow: [20, 40]
            }, {
              chapterId: 55097,
              mult: 3.6,
              snow: [40, 80]
            }];
            var now = function now2() {
              return game.now();
            };
            var ROOMS = /* @__PURE__ */ new Map();
            var INVITES = /* @__PURE__ */ new Map();
            var roomSeq = 1;
            function stateOf(p) {
              if (!p.xmasBoss) p.xmasBoss = {
                turns: {
                  count: MAX_TURNS,
                  nextAt: 0
                },
                lastBattle: null,
                ver: 0
              };
              var t = p.xmasBoss.turns;
              while (t.count < MAX_TURNS && t.nextAt && now() >= t.nextAt) {
                t.count++;
                t.nextAt = t.count < MAX_TURNS ? t.nextAt + TURN_SECS : 0;
              }
              if (t.count >= MAX_TURNS) {
                t.count = MAX_TURNS;
                t.nextAt = 0;
              }
              return p.xmasBoss;
            }
            function useTurn(p) {
              var st = stateOf(p), t = st.turns;
              if (p.god) return true;
              if (t.count < 1) return false;
              if (t.count === MAX_TURNS) t.nextAt = now() + TURN_SECS;
              t.count--;
              return true;
            }
            var uidOf = function uidOf2(p) {
              return p.player.id;
            };
            var playerByUid = function playerByUid2(uid) {
              return store.db.players[uid] || null;
            };
            function nextVer(p) {
              var st = stateOf(p);
              st.ver = Math.max((st.ver || 0) + 1, Date.now());
              return st.ver;
            }
            function roomOf(uid) {
              var _iterator117 = _createForOfIteratorHelper(ROOMS.values()), _step117;
              try {
                for (_iterator117.s(); !(_step117 = _iterator117.n()).done; ) {
                  var r = _step117.value;
                  if (r.members.some(function(m) {
                    return m.uid === uid;
                  })) return r;
                }
              } catch (err) {
                _iterator117.e(err);
              } finally {
                _iterator117.f();
              }
              return null;
            }
            function purge() {
              var _iterator118 = _createForOfIteratorHelper(ROOMS), _step118;
              try {
                for (_iterator118.s(); !(_step118 = _iterator118.n()).done; ) {
                  var _step118$value = _slicedToArray(_step118.value, 2), id = _step118$value[0], r = _step118$value[1];
                  if (now() - r.touched > 3600 || !r.members.length) ROOMS.delete(id);
                }
              } catch (err) {
                _iterator118.e(err);
              } finally {
                _iterator118.f();
              }
            }
            function memberHeroes(m) {
              var p = playerByUid(m.uid);
              return p ? m.heroIds.filter(function(id) {
                return p.heroes[id];
              }).map(function(id) {
                return game.heroRecord(p.heroes[id]);
              }) : [];
            }
            function battleActive(r) {
              return !!(r.battle && !r.battle.result);
            }
            function roomView(r, uid) {
              return {
                id: r.id,
                leader: r.leader,
                difficulty: r.difficulty,
                readyVersion: r.readyVersion,
                boss: {
                  snowMin: DIFFS[r.difficulty].snow[0],
                  snowMax: DIFFS[r.difficulty].snow[1],
                  chapterId: DIFFS[r.difficulty].chapterId
                },
                members: r.members.map(function(m) {
                  var p = playerByUid(m.uid), heroes = memberHeroes(m);
                  return {
                    uid: m.uid,
                    name: p ? p.attr.team_name : "?",
                    heroes: heroes,
                    ready: m.uid === r.leader ? true : !!m.ready,
                    canReady: heroes.length > 0 && !battleActive(r)
                  };
                }),
                battle: r.battle || null
              };
            }
            function snapshot(p) {
              var uid = uidOf(p), st = stateOf(p), r = roomOf(uid);
              var invites = [];
              var mine = INVITES.get(uid);
              if (mine) {
                var _iterator119 = _createForOfIteratorHelper(mine), _step119;
                try {
                  for (_iterator119.s(); !(_step119 = _iterator119.n()).done; ) {
                    var _step119$value = _slicedToArray(_step119.value, 1), rid = _step119$value[0];
                    var rr = ROOMS.get(rid);
                    if (!rr || rr.members.length >= MAX_MEMBERS || rr.members.some(function(m) {
                      return m.uid === uid;
                    })) {
                      mine.delete(rid);
                      continue;
                    }
                    var inviter = playerByUid(rr.leader);
                    invites.push({
                      roomId: rid,
                      name: inviter ? inviter.attr.team_name : "?",
                      icon: inviter ? inviter.attr.icon : 10020,
                      inviterId: rr.leader,
                      difficulty: rr.difficulty,
                      memberCount: rr.members.length
                    });
                  }
                } catch (err) {
                  _iterator119.e(err);
                } finally {
                  _iterator119.f();
                }
              }
              return {
                uid: uid,
                serverTime: now(),
                snapshotVersion: nextVer(p),
                turns: {
                  count: st.turns.count,
                  nextAt: st.turns.nextAt
                },
                room: r ? roomView(r, uid) : null,
                invitations: invites,
                lastBattle: st.lastBattle || null
              };
            }
            var reply = function reply2(p, extra) {
              var s = snapshot(p);
              if (extra) Object.assign(s, extra);
              return s;
            };
            function newRoom(p, difficulty) {
              var uid = uidOf(p);
              var r = {
                id: "xb" + roomSeq++ + "-" + uid,
                leader: uid,
                difficulty: Math.min(3, Math.max(0, difficulty | 0)),
                readyVersion: 1,
                touched: now(),
                battle: null,
                startRequest: null,
                members: [{
                  uid: uid,
                  heroIds: [],
                  ready: true
                }]
              };
              ROOMS.set(r.id, r);
              return r;
            }
            function removeMember(r, uid) {
              var i = r.members.findIndex(function(m) {
                return m.uid === uid;
              });
              if (i < 0) return;
              r.members.splice(i, 1);
              r.readyVersion++;
              r.touched = now();
              if (r.battle && !r.battle.result) (r.battle.left = r.battle.left || []).push(uid);
              if (!r.members.length) {
                ROOMS.delete(r.id);
                return;
              }
              if (r.leader === uid) {
                r.leader = r.members[0].uid;
                r.members[0].ready = true;
              }
            }
            function leaveAll(uid) {
              var r = roomOf(uid);
              if (r) removeMember(r, uid);
            }
            H.XmasBossInfo = function(s) {
              purge();
              return reply(s.player);
            };
            H.XmasBossCreate = function(s) {
              var p = s.player, uid = uidOf(p);
              var cur = roomOf(uid);
              if (cur) return reply(p);
              stateOf(p).lastBattle = null;
              newRoom(p, 1);
              store.save();
              return reply(p);
            };
            H.XmasBossJoin = function(s, _ref294) {
              var _ref295 = _slicedToArray(_ref294, 1), roomId = _ref295[0];
              var p = s.player, uid = uidOf(p), r = ROOMS.get(String(roomId));
              if (!r) return {
                error: "Ph\xF2ng kh\xF4ng c\xF2n t\u1ED3n t\u1EA1i"
              };
              if (r.members.some(function(m) {
                return m.uid === uid;
              })) return reply(p);
              if (r.members.length >= MAX_MEMBERS) return {
                error: "Ph\xF2ng \u0111\xE3 \u0111\u1EA7y"
              };
              if (battleActive(r)) return {
                error: "Ph\xF2ng \u0111ang trong tr\u1EADn"
              };
              leaveAll(uid);
              r.members.push({
                uid: uid,
                heroIds: [],
                ready: false
              });
              r.readyVersion++;
              r.touched = now();
              var mine = INVITES.get(uid);
              if (mine) mine.delete(r.id);
              stateOf(p).lastBattle = null;
              store.save();
              return reply(p);
            };
            H.XmasBossInvite = function(s, _ref296) {
              var _ref297 = _slicedToArray(_ref296, 1), target = _ref297[0];
              var p = s.player, uid = uidOf(p), r = roomOf(uid);
              if (!r) return {
                error: "H\xE3y t\u1EA1o ph\xF2ng tr\u01B0\u1EDBc"
              };
              var tid = Number(target), t = playerByUid(tid);
              if (!t) return {
                error: "Kh\xF4ng t\xECm th\u1EA5y ng\u01B0\u1EDDi ch\u01A1i n\xE0y"
              };
              if (tid === uid) return {
                error: "Kh\xF4ng th\u1EC3 t\u1EF1 m\u1EDDi ch\xEDnh m\xECnh"
              };
              if (r.members.length >= MAX_MEMBERS) return {
                error: "Ph\xF2ng \u0111\xE3 \u0111\u1EA7y"
              };
              if (r.members.some(function(m) {
                return m.uid === tid;
              })) return {
                error: "Ng\u01B0\u1EDDi n\xE0y \u0111\xE3 \u1EDF trong ph\xF2ng"
              };
              if (!INVITES.has(tid)) INVITES.set(tid, /* @__PURE__ */ new Map());
              INVITES.get(tid).set(r.id, {
                roomId: r.id,
                at: now()
              });
              r.touched = now();
              return reply(p);
            };
            H.XmasBossDecline = function(s, _ref298) {
              var _ref299 = _slicedToArray(_ref298, 1), roomId = _ref299[0];
              var p = s.player, mine = INVITES.get(uidOf(p));
              if (mine) mine.delete(String(roomId));
              return reply(p);
            };
            H.XmasBossLeave = function(s) {
              var p = s.player;
              leaveAll(uidOf(p));
              store.save();
              return reply(p);
            };
            H.XmasBossReady = function(s, _ref300) {
              var _ref301 = _slicedToArray(_ref300, 1), ready = _ref301[0];
              var p = s.player, uid = uidOf(p), r = roomOf(uid);
              if (!r) return {
                error: "B\u1EA1n ch\u01B0a \u1EDF trong ph\xF2ng"
              };
              var m = r.members.find(function(x) {
                return x.uid === uid;
              });
              if (uid === r.leader) return reply(p);
              if (ready && (battleActive(r) || !m.heroIds.length)) return {
                error: "H\xE3y k\u1EBFt th\xFAc tr\u1EADn tr\u01B0\u1EDBc v\xE0 ch\u1ECDn Ninja."
              };
              m.ready = !!ready;
              r.readyVersion++;
              r.touched = now();
              return reply(p);
            };
            H.XmasBossSelect = function(s, _ref302) {
              var _ref303 = _slicedToArray(_ref302, 1), ids = _ref303[0];
              var p = s.player, uid = uidOf(p), r = roomOf(uid);
              if (!r) return {
                error: "B\u1EA1n ch\u01B0a \u1EDF trong ph\xF2ng"
              };
              if (battleActive(r)) return {
                error: "Ph\xF2ng \u0111ang trong tr\u1EADn"
              };
              var list = (Array.isArray(ids) ? ids : String(ids || "").split(",")).map(Number).filter(Boolean);
              if (new Set(list).size !== list.length) return {
                error: "Tr\xF9ng Ninja"
              };
              if (list.length > MAX_NINJA) return {
                error: "M\u1ED7i ng\u01B0\u1EDDi ch\u1EC9 \u0111\u01B0\u1EE3c ch\u1ECDn t\u1ED1i \u0111a 2 Ninja."
              };
              var _iterator120 = _createForOfIteratorHelper(list), _step120;
              try {
                for (_iterator120.s(); !(_step120 = _iterator120.n()).done; ) {
                  var id = _step120.value;
                  if (!p.heroes[id]) return {
                    error: "B\u1EA1n ch\u01B0a c\xF3 Ninja n\xE0y"
                  };
                }
              } catch (err) {
                _iterator120.e(err);
              } finally {
                _iterator120.f();
              }
              var _iterator121 = _createForOfIteratorHelper(r.members), _step121;
              try {
                for (_iterator121.s(); !(_step121 = _iterator121.n()).done; ) {
                  var o = _step121.value;
                  if (o.uid !== uid && o.heroIds.some(function(id2) {
                    return list.includes(id2);
                  })) return {
                    error: "Ninja n\xE0y \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\u1ED3ng \u0111\u1ED9i ch\u1ECDn. H\xE3y ch\u1ECDn Ninja kh\xE1c."
                  };
                }
              } catch (err) {
                _iterator121.e(err);
              } finally {
                _iterator121.f();
              }
              var m = r.members.find(function(x) {
                return x.uid === uid;
              });
              m.heroIds = list;
              if (uid !== r.leader) m.ready = false;
              r.readyVersion++;
              r.touched = now();
              store.save();
              return reply(p);
            };
            H.XmasBossDifficulty = function(s, _ref304) {
              var _ref305 = _slicedToArray(_ref304, 1), d = _ref305[0];
              var p = s.player, uid = uidOf(p), r = roomOf(uid);
              if (!r) return {
                error: "B\u1EA1n ch\u01B0a \u1EDF trong ph\xF2ng"
              };
              if (uid !== r.leader) return {
                error: "Ch\u1EC9 ch\u1EE7 ph\xF2ng \u0111\u01B0\u1EE3c \u0111\u1ED5i \u0111\u1ED9 kh\xF3."
              };
              if (battleActive(r)) return {
                error: "Ph\xF2ng \u0111ang trong tr\u1EADn"
              };
              d = Number(d);
              if (!(d >= 0 && d <= 3)) return {
                error: "\u0110\u1ED9 kh\xF3 kh\xF4ng h\u1EE3p l\u1EC7"
              };
              r.difficulty = d;
              r.readyVersion++;
              r.touched = now();
              return reply(p);
            };
            function bossTicket(r, uid, requestId) {
              var dif = DIFFS[r.difficulty];
              var npc = (Config.raw.chapter_npc || []).find(function(x) {
                return x.chapter_id === dif.chapterId;
              }) || {
                hero_id: 16501,
                hero_quality: 9,
                hero_level: 100,
                isboss: 1
              };
              var attackers = [];
              var _iterator122 = _createForOfIteratorHelper(r.members), _step122;
              try {
                for (_iterator122.s(); !(_step122 = _iterator122.n()).done; ) {
                  var m = _step122.value;
                  var pl = playerByUid(m.uid);
                  var _iterator123 = _createForOfIteratorHelper(memberHeroes(m)), _step123;
                  try {
                    for (_iterator123.s(); !(_step123 = _iterator123.n()).done; ) {
                      var hero = _step123.value;
                      attackers.push({
                        uid: m.uid,
                        name: pl ? pl.attr.team_name : "?",
                        hero: hero
                      });
                    }
                  } catch (err) {
                    _iterator123.e(err);
                  } finally {
                    _iterator123.f();
                  }
                }
              } catch (err) {
                _iterator122.e(err);
              } finally {
                _iterator122.f();
              }
              return {
                sign: "xb-" + store.randomKey(16),
                seed: Math.floor(Math.random() * 2e9),
                requestId: requestId,
                startedAt: now(),
                participants: r.members.map(function(m2) {
                  return m2.uid;
                }),
                left: [],
                result: null,
                attackers: attackers,
                boss: {
                  model: String(npc.hero_id),
                  chapterId: dif.chapterId,
                  statMultiplier: dif.mult,
                  snowMin: dif.snow[0],
                  snowMax: dif.snow[1],
                  npc: {
                    hero_id: npc.hero_id,
                    hero_quality: npc.hero_quality,
                    hero_level: npc.hero_level,
                    isboss: npc.isboss
                  }
                }
              };
            }
            H.XmasBossStart = function(s, _ref306) {
              var _ref307 = _slicedToArray(_ref306, 1), requestId = _ref307[0];
              var p = s.player, uid = uidOf(p), r = roomOf(uid);
              if (!r) return {
                error: "B\u1EA1n ch\u01B0a \u1EDF trong ph\xF2ng"
              };
              if (uid !== r.leader) return {
                error: "Ch\u1EC9 ch\u1EE7 ph\xF2ng \u0111\u01B0\u1EE3c b\u1EAFt \u0111\u1EA7u."
              };
              if (r.battle && !r.battle.result && requestId && r.battle.requestId === String(requestId)) return reply(p);
              if (battleActive(r)) return {
                error: "Tr\u1EADn \u0111ang di\u1EC5n ra"
              };
              var lead = r.members.find(function(m2) {
                return m2.uid === uid;
              });
              if (!memberHeroes(lead).length) return {
                error: "H\xE3y ch\u1ECDn 1 ho\u1EB7c 2 Ninja."
              };
              var _iterator124 = _createForOfIteratorHelper(r.members), _step124;
              try {
                for (_iterator124.s(); !(_step124 = _iterator124.n()).done; ) {
                  var m = _step124.value;
                  if (m.uid !== uid) {
                    if (!m.ready) return {
                      error: "\u0110\u1ED3ng \u0111\u1ED9i ch\u01B0a s\u1EB5n s\xE0ng."
                    };
                    if (!memberHeroes(m).length) return {
                      error: "\u0110\u1ED3ng \u0111\u1ED9i ch\u01B0a ch\u1ECDn Ninja."
                    };
                  }
                }
              } catch (err) {
                _iterator124.e(err);
              } finally {
                _iterator124.f();
              }
              var _iterator125 = _createForOfIteratorHelper(r.members), _step125;
              try {
                for (_iterator125.s(); !(_step125 = _iterator125.n()).done; ) {
                  var _m3 = _step125.value;
                  var pl = playerByUid(_m3.uid);
                  if (stateOf(pl).turns.count < 1 && !pl.god) return {
                    error: (pl ? pl.attr.team_name : "Ng\u01B0\u1EDDi ch\u01A1i") + " h\u1EBFt l\u01B0\u1EE3t Boss XMAS."
                  };
                }
              } catch (err) {
                _iterator125.e(err);
              } finally {
                _iterator125.f();
              }
              var _iterator126 = _createForOfIteratorHelper(r.members), _step126;
              try {
                for (_iterator126.s(); !(_step126 = _iterator126.n()).done; ) {
                  var _m4 = _step126.value;
                  useTurn(playerByUid(_m4.uid));
                }
              } catch (err) {
                _iterator126.e(err);
              } finally {
                _iterator126.f();
              }
              r.battle = bossTicket(r, uid, requestId ? String(requestId) : "");
              r.touched = now();
              store.save();
              return reply(p);
            };
            H.XmasBossReport = function(s, _ref308) {
              var _ref309 = _slicedToArray(_ref308, 2), sign = _ref309[0], won = _ref309[1];
              var p = s.player, uid = uidOf(p);
              var room = null;
              var _iterator127 = _createForOfIteratorHelper(ROOMS.values()), _step127;
              try {
                for (_iterator127.s(); !(_step127 = _iterator127.n()).done; ) {
                  var r = _step127.value;
                  if (r.battle && r.battle.sign === String(sign)) room = r;
                }
              } catch (err) {
                _iterator127.e(err);
              } finally {
                _iterator127.f();
              }
              if (!room) {
                var lb = stateOf(p).lastBattle;
                if (lb && lb.sign === String(sign)) return reply(p, {
                  battleReceipt: lb
                });
                return {
                  error: "Kh\xF4ng t\xECm th\u1EA5y tr\u1EADn"
                };
              }
              var b = room.battle;
              if (!b.participants.includes(uid)) return {
                error: "B\u1EA1n kh\xF4ng tham gia tr\u1EADn n\xE0y"
              };
              var pushes = [];
              if (!b.result) {
                var isWon = won === true || won === 1 || won === "true";
                var amount = isWon ? b.boss.snowMin + Math.floor(Math.random() * (b.boss.snowMax - b.boss.snowMin + 1)) : 0;
                var recipients = b.participants.filter(function(u2) {
                  return !(b.left || []).includes(u2);
                });
                b.result = {
                  sign: b.sign,
                  won: isWon,
                  amount: amount,
                  recipients: recipients,
                  at: now(),
                  granted: [],
                  pushPending: []
                };
                var _iterator128 = _createForOfIteratorHelper(b.participants), _step128;
                try {
                  for (_iterator128.s(); !(_step128 = _iterator128.n()).done; ) {
                    var _u = _step128.value;
                    var _pl = playerByUid(_u);
                    if (_pl) stateOf(_pl).lastBattle = b.result;
                  }
                } catch (err) {
                  _iterator128.e(err);
                } finally {
                  _iterator128.f();
                }
                if (isWon && amount > 0) {
                  var _iterator129 = _createForOfIteratorHelper(recipients), _step129;
                  try {
                    for (_iterator129.s(); !(_step129 = _iterator129.n()).done; ) {
                      var u = _step129.value;
                      var pl = playerByUid(u);
                      if (!pl) continue;
                      if (u === uid) _callSpread(pushes.push, pushes, _toConsumableArray(game.grantAll(pl, [{
                        type: 1,
                        item_id: SNOW_ITEM,
                        amount: amount
                      }])));
                      else {
                        game.addItem(pl, SNOW_ITEM, amount, "item");
                        b.result.pushPending.push(u);
                      }
                      b.result.granted.push(u);
                    }
                  } catch (err) {
                    _iterator129.e(err);
                  } finally {
                    _iterator129.f();
                  }
                }
                var _iterator130 = _createForOfIteratorHelper(room.members), _step130;
                try {
                  for (_iterator130.s(); !(_step130 = _iterator130.n()).done; ) {
                    var m = _step130.value;
                    if (m.uid !== room.leader) m.ready = false;
                  }
                } catch (err) {
                  _iterator130.e(err);
                } finally {
                  _iterator130.f();
                }
                room.readyVersion++;
                room.touched = now();
              } else if (b.result.pushPending.includes(uid)) {
                b.result.pushPending.splice(b.result.pushPending.indexOf(uid), 1);
                pushes.push(["Item", {
                  item: {
                    item_id: SNOW_ITEM,
                    amount: p.items[SNOW_ITEM] || 0
                  }
                }], game.attrPush(p));
              }
              store.save();
              var out = reply(p, {
                battleReceipt: b.result
              });
              return pushes.length ? {
                data: out,
                pushes: pushes
              } : out;
            };
            H.XmasBossExit = function(s) {
              var p = s.player, uid = uidOf(p);
              leaveAll(uid);
              store.save();
              return reply(p);
            };
            module22.exports = H;
          }
        });
        var require_xmas_gacha = __commonJS2({
          "server/features/xmas_gacha.js": function server_features_xmas_gachaJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var TICKET = 11991;
            var SNOW = 11992;
            var KEY_ITEM = 10430;
            var POOL = [{
              key: "stamina",
              type: 5,
              item_id: 0,
              amount: 250,
              weight: 3200
            }, {
              key: "scroll",
              type: 1,
              item_id: 10130,
              amount: 5,
              weight: 3e3
            }, {
              key: "pumpkin",
              type: 1,
              item_id: 10140,
              amount: 10,
              weight: 1400
            }, {
              key: "candy",
              type: 1,
              item_id: 10210,
              amount: 16,
              weight: 1300
            }, {
              key: "silver_key",
              type: 1,
              item_id: 10420,
              amount: 16,
              weight: 1100
            }];
            var EXCHANGE = {
              costAmount: 10,
              rewardAmount: 1
            };
            var STARTER = {
              tickets: 30,
              snowflakes: 100
            };
            var MILESTONES = [{
              n: 10,
              rewards: [{
                type: 5,
                item_id: 0,
                amount: 100,
                name: "Th\u1EC3 l\u1EF1c",
                icon: "reward-stamina"
              }, {
                type: 1,
                item_id: 10210,
                amount: 20,
                name: "K\u1EB9o",
                icon: "reward-candy"
              }]
            }, {
              n: 30,
              rewards: [{
                type: 1,
                item_id: 10140,
                amount: 30,
                name: "B\xED ng\xF4",
                icon: "reward-pumpkin"
              }, {
                type: 1,
                item_id: 10420,
                amount: 20,
                name: "Ch\xECa kh\xF3a b\u1EA1c",
                icon: "reward-silver-key"
              }]
            }, {
              n: 60,
              rewards: [{
                type: 1,
                item_id: 10130,
                amount: 20,
                name: "Tr\u1EE5c 1.000 EXP",
                icon: "reward-scroll"
              }, {
                type: 4,
                item_id: 0,
                amount: 100,
                name: "Kim c\u01B0\u01A1ng",
                icon: "diamond"
              }]
            }, {
              n: 100,
              rewards: [{
                type: 1,
                item_id: KEY_ITEM,
                amount: 10,
                name: "Ch\xECa kh\xF3a v\xE0ng",
                icon: "reward-gold-key"
              }, {
                type: 4,
                item_id: 0,
                amount: 200,
                name: "Kim c\u01B0\u01A1ng",
                icon: "diamond"
              }]
            }, {
              n: 200,
              rewards: [{
                type: 1,
                item_id: KEY_ITEM,
                amount: 25,
                name: "Ch\xECa kh\xF3a v\xE0ng",
                icon: "reward-gold-key"
              }, {
                type: 1,
                item_id: SNOW,
                amount: 50,
                name: "B\xF4ng Tuy\u1EBFt",
                icon: "crystal"
              }]
            }, {
              n: 500,
              rewards: [{
                type: 1,
                item_id: KEY_ITEM,
                amount: 60,
                name: "Ch\xECa kh\xF3a v\xE0ng",
                icon: "reward-gold-key"
              }, {
                type: 4,
                item_id: 0,
                amount: 1e3,
                name: "Kim c\u01B0\u01A1ng",
                icon: "diamond"
              }]
            }];
            var RANK_REWARDS = [{
              rank: 1,
              goldKeys: 250,
              amount: 1
            }, {
              rank: 2,
              goldKeys: 200,
              amount: 1
            }, {
              rank: 3,
              goldKeys: 150,
              amount: 1
            }, {
              rank: 4,
              goldKeys: 100,
              amount: 1
            }, {
              rank: 5,
              goldKeys: 50,
              amount: 1
            }];
            var OTHER_REWARDS = [{
              rankStart: 6,
              rankEnd: 50,
              goldKeys: 50
            }];
            var BOTS = ["Naruto Noel", "Kakashi Tuy\u1EBFt", "Sakura Hoa Tuy\u1EBFt", "Itachi \u0110\xEAm \u0110\xF4ng", "Hinata B\xF4ng Tuy\u1EBFt", "Minato Gi\xE1ng Sinh", "Obito \xD4ng Gi\xE0 Noel", "Gaara Tu\u1EA7n L\u1ED9c", "Temari C\xE2y Th\xF4ng", "Shikamaru K\u1EB9o G\u1EADy", "Rock Lee T\u1EA5t \u0110\u1ECF", "Neji B\u0103ng Gi\xE1"];
            var now = function now2() {
              return game.now();
            };
            var dayOf = function dayOf2(ts) {
              return Math.floor((ts + TZ_OFFSET) / 86400);
            };
            var periodStart = function periodStart2(ts) {
              var d = dayOf(ts);
              return (Math.floor((d - 4) / 7) * 7 + 4) * 86400 - TZ_OFFSET;
            };
            var periodOf = function periodOf2(ts) {
              var start = periodStart(ts);
              return {
                start: start,
                end: start + 7 * 86400,
                key: start
              };
            };
            function xm(p) {
              if (!p.xmas) p.xmas = {
                total: 0,
                claimed: [],
                seq: 1,
                exSeq: 1,
                receipts: {},
                last: null,
                starter: 0,
                period: 0,
                pSpins: 0,
                pAt: 0,
                hist: {},
                settled: 0,
                skins: {}
              };
              var x = p.xmas, per = periodOf(now()).key;
              if (x.period !== per) {
                if (x.period && x.pSpins) x.hist[x.period] = {
                  spins: x.pSpins,
                  at: x.pAt
                };
                x.period = per;
                x.pSpins = 0;
                x.pAt = 0;
              }
              return x;
            }
            var count = function count2(p, id) {
              return p.items[id] || 0;
            };
            function itemPush(p, id) {
              return ["Item", {
                item: {
                  item_id: id,
                  amount: p.items[id] || 0
                }
              }];
            }
            function addItem(p, id, n) {
              p.items[id] = (p.items[id] || 0) + n;
              return itemPush(p, id);
            }
            function info(p, extra) {
              var x = xm(p);
              var out = {
                tickets: count(p, TICKET),
                snowflakes: count(p, SNOW),
                nextSequence: x.seq,
                nextExchangeSequence: x.exSeq,
                totalSpins: x.total,
                exchange: {
                  costAmount: EXCHANGE.costAmount,
                  rewardAmount: EXCHANGE.rewardAmount
                },
                milestones: MILESTONES.map(function(m) {
                  return {
                    n: m.n,
                    rewards: m.rewards.map(function(r) {
                      return {
                        name: r.name,
                        icon: r.icon,
                        amount: r.amount
                      };
                    })
                  };
                }),
                claimedMilestones: x.claimed.slice()
              };
              if (x.last) out.lastResult = x.last;
              return Object.assign(out, extra || {});
            }
            function godTop(p) {
              if (!p.god) return;
              if (count(p, TICKET) < 1e3) p.items[TICKET] = 9999;
              if (count(p, SNOW) < 1e3) p.items[SNOW] = 9999;
            }
            function starter(p) {
              var x = xm(p), pushes = [];
              if (!x.starter) {
                x.starter = 1;
                pushes.push(addItem(p, TICKET, STARTER.tickets), addItem(p, SNOW, STARTER.snowflakes));
              }
              godTop(p);
              return pushes;
            }
            var H = {};
            Object.defineProperty(H, "_addTickets", {
              enumerable: false,
              value: function value(p, n) {
                xm(p);
                var push = addItem(p, TICKET, n);
                store.save();
                return push;
              }
            });
            Object.defineProperty(H, "_addSnowflakes", {
              enumerable: false,
              value: function value(p, n) {
                xm(p);
                var push = addItem(p, SNOW, n);
                store.save();
                return push;
              }
            });
            H.XmasGachaInfo = function(s) {
              var p = s.player;
              var pushes = starter(p);
              settle(p);
              store.save();
              return {
                data: info(p),
                pushes: pushes
              };
            };
            H.XmasGachaSpin = function(s, _ref310) {
              var _ref311 = _slicedToArray(_ref310, 3), times = _ref311[0], sequence = _ref311[1], requestId = _ref311[2];
              var p = s.player, x = xm(p);
              times = Number(times) === 10 ? 10 : 1;
              var rid = String(requestId || "");
              if (rid && x.receipts[rid]) return {
                data: x.receipts[rid],
                pushes: []
              };
              if (!p.god && count(p, TICKET) < times) return {
                error: "Kh\xF4ng \u0111\u1EE7 v\xE9 XMAS"
              };
              var pushes = [];
              if (!p.god) {
                p.items[TICKET] -= times;
                pushes.push(itemPush(p, TICKET));
              }
              var results = [], grants = [];
              for (var i = 0; i < times; i++) {
                var r = game.pickWeighted(POOL);
                results.push({
                  key: r.key,
                  amount: r.amount
                });
                grants.push({
                  type: r.type,
                  item_id: r.item_id,
                  amount: r.amount
                });
              }
              x.total += times;
              x.pSpins += times;
              x.pAt = now();
              x.seq += 1;
              _callSpread(pushes.push, pushes, _toConsumableArray(game.grantAll(p, grants)));
              godTop(p);
              x.last = {
                rewards: results
              };
              var data = info(p, {
                rewards: results
              });
              if (rid) {
                x.receipts[rid] = data;
                var keys = Object.keys(x.receipts);
                if (keys.length > 30) delete x.receipts[keys[0]];
              }
              store.save();
              return {
                data: data,
                pushes: pushes
              };
            };
            H.XmasGachaClaim = function(s, _ref312) {
              var _ref313 = _slicedToArray(_ref312, 1), n = _ref313[0];
              var p = s.player, x = xm(p);
              n = Number(n);
              var m = MILESTONES.find(function(q) {
                return q.n === n;
              });
              if (!m) return {
                error: "M\u1ED1c kh\xF4ng h\u1EE3p l\u1EC7"
              };
              if (x.claimed.includes(n)) return {
                data: info(p, {
                  alreadyClaimed: true
                }),
                pushes: []
              };
              if (x.total < n) return {
                error: "Ch\u01B0a \u0111\u1EA1t m\u1ED1c " + n + " l\u01B0\u1EE3t"
              };
              x.claimed.push(n);
              var pushes = game.grantAll(p, m.rewards.map(function(r) {
                return {
                  type: r.type,
                  item_id: r.item_id,
                  amount: r.amount
                };
              }));
              godTop(p);
              store.save();
              return {
                data: info(p),
                pushes: pushes
              };
            };
            H.XmasGachaExchange = function(s, _ref314) {
              var _ref315 = _slicedToArray(_ref314, 2), sequence = _ref315[0], requestId = _ref315[1];
              var p = s.player, x = xm(p);
              var rid = String(requestId || "");
              if (rid && x.receipts[rid]) return {
                data: x.receipts[rid],
                pushes: []
              };
              if (!p.god && count(p, SNOW) < EXCHANGE.costAmount) return {
                error: "Kh\xF4ng \u0111\u1EE7 B\xF4ng Tuy\u1EBFt"
              };
              var pushes = [];
              if (!p.god) {
                p.items[SNOW] -= EXCHANGE.costAmount;
                pushes.push(itemPush(p, SNOW));
              }
              pushes.push(addItem(p, TICKET, EXCHANGE.rewardAmount));
              x.exSeq += 1;
              godTop(p);
              var data = info(p, {
                exchangeReceipt: {
                  costAmount: EXCHANGE.costAmount,
                  rewardAmount: EXCHANGE.rewardAmount
                }
              });
              if (rid) {
                x.receipts[rid] = data;
                var keys = Object.keys(x.receipts);
                if (keys.length > 30) delete x.receipts[keys[0]];
              }
              store.save();
              return {
                data: data,
                pushes: pushes
              };
            };
            function botSpins(periodKey, i) {
              var h = (periodKey / 86400 * 2654435761 + (i + 1) * 40503) % 1e3;
              return 40 + Math.floor(h * 0.9) + (11 - i) * 9;
            }
            function boardFor(periodKey) {
              var rows = BOTS.map(function(name, i) {
                return {
                  player_id: 900500 + i,
                  player_name: name,
                  spins: botSpins(periodKey, i),
                  at: periodKey + 3600 * (i + 1),
                  bot: true
                };
              });
              for (var id in store.db.players) {
                var q = store.db.players[id], x = q.xmas;
                if (!x) continue;
                var cur = periodOf(now()).key;
                var v = x.period === periodKey ? {
                  spins: x.pSpins,
                  at: x.pAt
                } : x.hist && x.hist[periodKey];
                if (!v || !v.spins) continue;
                rows.push({
                  player_id: q.player.id,
                  player_name: q.attr.team_name,
                  spins: v.spins,
                  at: v.at || 0,
                  bot: false
                });
              }
              rows.sort(function(a, b) {
                return b.spins - a.spins || a.at - b.at;
              });
              return rows.map(function(r, i) {
                return Object.assign(r, {
                  rank: i + 1
                });
              });
            }
            H.XmasGachaRanking = function(s) {
              var p = s.player, x = xm(p), per = periodOf(now());
              settle(p);
              var board = boardFor(per.key);
              var me = board.find(function(r) {
                return !r.bot && r.player_id === p.player.id;
              });
              return {
                pushes: [],
                data: {
                  status: "active",
                  serverTime: now(),
                  period: {
                    start: per.start,
                    end: per.end
                  },
                  entries: board.slice(0, 50).map(function(r) {
                    return {
                      rank: r.rank,
                      player_name: r.player_name,
                      spins: r.spins
                    };
                  }),
                  self: me ? {
                    rank: me.rank,
                    spins: me.spins
                  } : null,
                  rewards: RANK_REWARDS,
                  otherRewards: OTHER_REWARDS
                }
              };
            };
            function settle(p) {
              var x = xm(p), cur = periodOf(now()).key;
              var prev = cur - 7 * 86400;
              if (x.settled >= prev || x.settled === -1) return;
              x.settled = prev;
              var v = x.hist[prev];
              if (!v || !v.spins) return;
              var me = boardFor(prev).find(function(r) {
                return !r.bot && r.player_id === p.player.id;
              });
              if (!me || me.rank > 50) return;
              var items = [];
              if (me.rank <= 5) {
                items.push({
                  type: 1001,
                  skinKey: "rin_christmas",
                  amount: 1
                });
                x.skins.rin_christmas = 1;
                items.push({
                  type: 1,
                  item_id: KEY_ITEM,
                  amount: RANK_REWARDS[me.rank - 1].goldKeys
                });
              } else items.push({
                type: 1,
                item_id: KEY_ITEM,
                amount: OTHER_REWARDS[0].goldKeys
              });
              p.mails = p.mails || [];
              if (!p.nextMailId) p.nextMailId = 1;
              p.mails.push({
                id: p.nextMailId++,
                box_id: 0,
                has_read: 0,
                message_type: 3,
                send_name: "-1",
                create_time: now(),
                params: JSON.stringify({
                  intro: "Th\u01B0\u1EDFng BXH l\u01B0\u1EE3t quay Gacha XMAS, h\u1EA1ng " + me.rank,
                  items: items
                })
              });
            }
            module22.exports = H;
          }
        });
        var require_zz_hun = __commonJS2({
          "server/features/zz_hun.js": function server_features_zz_hunJs(exports3, module22) {
            init_define_process_env();
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var eco = require_economy();
            var arena = require_arena();
            var limited = require_limited();
            var misc = require_misc();
            var TZ_OFFSET = 25200;
            var ELEMENT_COST = 50;
            var ELEMENT_NAME = {
              1: "Th\u1ED5",
              2: "Phong",
              3: "H\u1ECFa",
              4: "Th\u1EE7y",
              5: "L\xF4i",
              6: "Th\u1EC3"
            };
            var H = {};
            function heroPush(h) {
              return ["Hero", {
                hero: game.heroRecord(h)
              }];
            }
            function opts(heroId) {
              var c = Config.hero[heroId] || {};
              return String(c.element_opts || "").split(",").map(Number).filter(function(n) {
                return n > 0;
              });
            }
            H.ChangeElement = function(s, _ref316) {
              var _ref317 = _slicedToArray(_ref316, 2), heroId = _ref317[0], element = _ref317[1];
              var p = s.player;
              var h = p.heroes[Number(heroId)];
              var el = Number(element);
              if (!h) return {
                error: "Ch\u01B0a c\xF3 t\u01B0\u1EDBng"
              };
              if (!h.has_awake) return {
                error: "Th\u1EE9c t\u1EC9nh \u0111\u1EC3 \u0111\u1ED5i h\u1EC7"
              };
              var list = opts(h.hero_id);
              if (list.length < 2) return {
                error: "Ninja n\xE0y kh\xF4ng \u0111\u1ED5i \u0111\u01B0\u1EE3c h\u1EC7"
              };
              if (list.indexOf(el) < 0) return {
                error: "Ninja n\xE0y kh\xF4ng ch\u1ECDn \u0111\u01B0\u1EE3c h\u1EC7 " + (ELEMENT_NAME[el] || el)
              };
              var cur = h.element || (Config.hero[h.hero_id] || {}).hero_type;
              if (el === cur) return {
                error: "Ninja \u0111ang \u1EDF h\u1EC7 n\xE0y"
              };
              var pushes = [];
              if ((h.elementChanges || 0) > 0 && !p.god) {
                var paid = eco.pay(p, {
                  stone: ELEMENT_COST
                });
                if (paid.error) return paid;
                _callSpread(pushes.push, pushes, _toConsumableArray(paid.pushes));
              }
              h.element = el;
              h.elementChanges = (h.elementChanges || 0) + 1;
              store.save();
              pushes.push(heroPush(h));
              return {
                data: {
                  heroId: h.hero_id,
                  element: el
                },
                pushes: pushes
              };
            };
            function counters(p) {
              p.events = p.events || {};
              return p.events.counters = p.events.counters || {};
            }
            function countPk(s, r) {
              if (r && !r.error) {
                var c = counters(s.player);
                c.pk_times = (c.pk_times || 0) + 1;
              }
              return r;
            }
            H.ArenaFight = function(s, params) {
              return countPk(s, arena.ArenaFight(s, params));
            };
            H.LimitedArenaFight = function(s, params) {
              return countPk(s, limited.LimitedArenaFight(s, params));
            };
            var BRONZE_CD = 600;
            var dayNo = function dayNo2() {
              return Math.floor((game.now() + TZ_OFFSET) / 86400);
            };
            function boxState(p) {
              var st = p.hunBox || (p.hunBox = {
                day: 0,
                bronze: 0,
                bronzeLast: 0,
                goldDay: 0
              });
              if (st.day !== dayNo()) {
                st.day = dayNo();
                st.bronze = 0;
              }
              return st;
            }
            function bronzeMax() {
              return Number(Config.globalVar.BRONZE_FREE_COUNT) || 5;
            }
            H.BuyBox = function(s, _ref318) {
              var _ref319 = _slicedToArray(_ref318, 2), tag = _ref319[0], count = _ref319[1];
              var p = s.player;
              tag = Number(tag);
              count = Number(count) === 10 ? 10 : 1;
              var st = boxState(p);
              var free = false;
              if (count === 1 && tag === 1 && st.bronze < bronzeMax() && game.now() - st.bronzeLast >= BRONZE_CD) free = true;
              if (count === 1 && tag === 2 && st.goldDay !== dayNo()) free = true;
              var r;
              if (free) {
                var boxId = {
                  1: 50012,
                  2: 50022
                }[tag];
                var out = game.rollBox(p, boxId, 1);
                eco.bump(p, "daily_2", 1);
                if (tag === 1) {
                  st.bronze += 1;
                  st.bronzeLast = game.now();
                } else st.goldDay = dayNo();
                store.save();
                r = {
                  data: {
                    items: out.items
                  },
                  pushes: out.pushes
                };
              } else r = game.buyBox(p, tag, count);
              if (!r.error && count === 10) {
                var c = counters(p);
                c.box_ten = (c.box_ten || 0) + 1;
              }
              return r;
            };
            function boxDaily(p) {
              var st = boxState(p);
              return {
                BRONZE_BOX_TODAY_BUT_COUNT: st.bronze,
                BRONZE_BOX_LAST_BUT_TIME: st.bronzeLast
              };
            }
            function goldNext(p) {
              var st = boxState(p);
              return st.goldDay === dayNo() ? (dayNo() + 1) * 86400 - TZ_OFFSET : 0;
            }
            var quest = require_quest();
            H.DailyInfo = function(s) {
              var r = quest.DailyInfo(s);
              Object.assign(r.dailyCount, boxDaily(s.player));
              return r;
            };
            H.ServerInfo = function(s) {
              var r = quest.ServerInfo(s);
              r.playerInfo.GOLD_BOX_NEXT_FREE_TIME = goldNext(s.player);
              return r;
            };
            var ninja = require_ninja();
            function slotOf(h, skillId) {
              var cfg = Config.hero[h.hero_id] || {};
              var awkRev = {
                21086: 21084,
                31086: 31084,
                21087: 21081,
                31087: 31081
              };
              var sid = awkRev[Number(skillId)] || Number(skillId);
              for (var i = 1; i <= 12; i++) if (cfg["skill_id_" + i] === sid) return i;
              return 0;
            }
            H.UpgradeSkill = function(s, params) {
              var h = s.player.heroes[Number(params[0])];
              var i = h ? slotOf(h, params[1]) : 0;
              if (h && !s.player.god && i >= 1 && i <= 5 && (h.quality || 1) < game.SKILL_OPEN_QUALITY[i - 1]) return {
                error: "K\u1EF9 n\u0103ng ch\u01B0a m\u1EDF: c\u1EA7n l\xEAn ph\u1EA9m"
              };
              return ninja.UpgradeSkill(s, params);
            };
            H.UpgradeTfSkill = function(s, params) {
              var h = s.player.heroes[Number(params[0])];
              var sk = Config.skill[Number(params[1])] || {};
              if (h && !s.player.god && (h.quality || 1) < (sk.quality || 0)) return {
                error: "Thi\xEAn ph\xFA m\u1EDF khi t\u01B0\u1EDBng \u0111\u1EA1t ph\u1EA9m " + sk.quality
              };
              return ninja.UpgradeTfSkill(s, params);
            };
            var it = function it2(id, n) {
              return {
                type: 1,
                item_id: id,
                amount: n
              };
            };
            var KC = function KC2(n) {
              return {
                type: 4,
                item_id: 0,
                amount: n
              };
            };
            var GOLD = function GOLD2(n) {
              return {
                type: 3,
                item_id: 0,
                amount: n
              };
            };
            var CANDY = 10210;
            var MEDAL = 10050;
            var DOLL = 10220;
            var STAMP = 10230;
            var BONE_L = 60030;
            var LOGIN7 = [
              [KC(100), GOLD(1e5), it(STAMP, 20)],
              [KC(100), GOLD(15e4), it(DOLL, 20)],
              [KC(150), GOLD(2e5), it(MEDAL, 50)],
              [KC(200), GOLD(3e5), it(STAMP, 40), it(MEDAL, 50)],
              [it(CANDY, 10), it(BONE_L, 10)],
              [it(CANDY, 20), it(BONE_L, 15)],
              [it(CANDY, 30), it(MEDAL, 100), it(BONE_L, 20)]
              // HUN ngày 7 (thiếu 25 Thâm Ý: game này không có vật phẩm đó)
            ];
            function login7(p) {
              var today = Math.floor((game.now() + TZ_OFFSET) / 86400);
              var st = p.hunLogin7 || (p.hunLogin7 = {
                day: 0,
                n: 0
              });
              if (st.day === today) return;
              st.day = today;
              st.n = st.n % 7 + 1;
              p.mails = p.mails || [];
              if (!p.nextMailId) p.nextMailId = 1;
              p.mails.push({
                id: p.nextMailId++,
                box_id: 0,
                has_read: 0,
                message_type: 3,
                send_name: "-1",
                create_time: game.now(),
                params: JSON.stringify({
                  intro: "Qu\xE0 \u0111\u0103ng nh\u1EADp 7 ng\xE0y: ng\xE0y " + st.n,
                  items: LOGIN7[st.n - 1]
                })
              });
              store.save();
            }
            var basePlayerInfo = function basePlayerInfo2(s) {
              return game.playerInfo(s.player);
            };
            H.PlayerInfo = function(s) {
              try {
                login7(s.player);
              } catch (e) {
              }
              return basePlayerInfo(s);
            };
            H.UseGiftBagCode = function(s, params) {
              var r = misc.UseGiftBagCode(s, params);
              var key = String(params && params[0] || "").trim().toUpperCase();
              if (r.error || key !== "GOD") return r;
              var p = s.player;
              var pushes = (r.pushes || []).slice();
              for (var id in p.heroes) pushes.push(heroPush(p.heroes[id]));
              var _iterator131 = _createForOfIteratorHelper(Config.raw.item), _step131;
              try {
                for (_iterator131.s(); !(_step131 = _iterator131.n()).done; ) {
                  var it2 = _step131.value;
                  if (it2.item_type === 2 && p.items[it2.id]) pushes.push(eco.itemPush(p, it2.id));
                }
              } catch (err) {
                _iterator131.e(err);
              } finally {
                _iterator131.f();
              }
              if ((p.secrets || []).length) pushes.push(["Secrets", {
                secrets: p.secrets
              }]);
              return Object.assign({}, r, {
                pushes: pushes
              });
            };
            module22.exports = H;
          }
        });
        var require_handlers = __commonJS2({
          "server/handlers.js": function server_handlersJs(exports3, module22) {
            init_define_process_env();
            var __dirname = "/nr/server";
            var Config = require_config();
            var store = require_store();
            var game = require_game();
            var TZ_OFFSET = 25200;
            var H = {};
            H.Login = function(s, _ref320) {
              var _ref321 = _slicedToArray(_ref320, 2), userId = _ref321[0], sessionKey = _ref321[1];
              var acc = null;
              for (var a in store.db.accounts) if (store.db.accounts[a].userId === Number(userId)) acc = store.db.accounts[a];
              if (!acc || acc.sessionKey !== sessionKey && require_store().derivedKey(acc) !== sessionKey) return {
                error: "Phi\xEAn \u0111\u0103ng nh\u1EADp kh\xF4ng h\u1EE3p l\u1EC7"
              };
              s.userId = acc.userId;
              s.player = store.playerOfUser(acc.userId);
              if (!s.player) {
                s.player = game.newPlayer(acc.userId, acc.account);
                if ((store.db.autoMax || []).includes(acc.account)) {
                  game.maxOut(s.player);
                  require_ninja().fillBag(s.player);
                }
              }
              if (define_process_env_default.NR_ALL_GOD && !s.player.god) {
                game.maxOut(s.player);
                require_ninja().fillBag(s.player);
              }
              var gear = require_gear();
              gear.relink(s.player);
              if (s.player.god && (s.player.gearVer || 0) < 2) {
                for (var id in s.player.heroes) gear.maxPlayerHero(s.player, s.player.heroes[id]);
                s.player.gearVer = 2;
                require_ninja().fillBag(s.player);
              }
              if (s.player.god && (s.player.gearVer || 0) < 3) {
                for (var _id11 in s.player.heroes) if (s.player.heroes[_id11].tools) delete s.player.heroes[_id11].tools[5];
                s.player.gearVer = 3;
              }
              s.player.player.last_signin_time = game.now();
              return {};
            };
            H.CreateRole = function(s, _ref322) {
              var _ref323 = _slicedToArray(_ref322, 1), name = _ref323[0];
              if (!s.player) return {
                error: "Ch\u01B0a \u0111\u0103ng nh\u1EADp"
              };
              s.player.player.user_name = name;
              s.player.attr.team_name = name;
              store.save();
              return {};
            };
            H.Time = function() {
              return {
                time: game.now(),
                offset: TZ_OFFSET
              };
            };
            H.GetLastGuide = function(s) {
              return {
                lastGuideId: s.player.guideStep
              };
            };
            H.SetLastGuide = function(s, _ref324) {
              var _ref325 = _slicedToArray(_ref324, 1), step = _ref325[0];
              s.player.guideStep = Number(step) || 12;
              store.save();
              return {};
            };
            H.PlayerInfo = function(s) {
              return game.playerInfo(s.player);
            };
            H.BagInfo = function(s) {
              return game.bagInfo(s.player);
            };
            H.GetSecrets = function() {
              return {
                secrets: []
              };
            };
            H.ChapterInfo = function(s) {
              return game.chapterInfo(s.player);
            };
            H.GetHeros = function(s) {
              return game.herosInfo(s.player);
            };
            H.BeastInfo = function() {
              return {
                Beasts: {}
              };
            };
            H.SpInfo = function(s) {
              return {
                sp: s.player.attr.sp,
                spTime: 0
              };
            };
            H.SignInInfo = function() {
              return {
                days: []
              };
            };
            H.SignIn = function() {
              return {};
            };
            H.MessageInfo = function() {
              return {
                messages: []
              };
            };
            H.DailyGet = function(s, _ref326) {
              var _ref327 = _slicedToArray(_ref326, 1), key = _ref327[0];
              require_economy().dailyReset(s.player);
              return {
                key: key,
                value: s.player.daily[key] || 0
              };
            };
            H.ChatMessage = function() {
              return {
                chats: []
              };
            };
            H.GetLvRewardInfo = function() {
              return [];
            };
            H.LanternInfo = function() {
              return {
                lanterns: []
              };
            };
            H.PlayerGroupInfo = function() {
              return {
                playerGroup: null
              };
            };
            H.BlackList = function() {
              return {
                blacks: []
              };
            };
            H.GetAllEvents = function() {
              return {
                events: {},
                process_list: []
              };
            };
            H.GetAllEventsProcess = function() {
              return {
                process_list: []
              };
            };
            H.ChangeIcon = function(s, _ref328) {
              var _ref329 = _slicedToArray(_ref328, 1), icon = _ref329[0];
              s.player.attr.icon = Number(icon);
              store.save();
              return {};
            };
            H.ChangeFrame = function() {
              return {};
            };
            H.ServerInfo = function() {
              return {
                playerInfo: {},
                serverInfo: {}
              };
            };
            H.DailyInfo = function(s) {
              require_economy().dailyReset(s.player);
              return {
                dailyCount: s.player.daily
              };
            };
            H.ChapterCountInfo = function() {
              return {
                resetCount: 0,
                todayCount: 0
              };
            };
            H.GetChapterPerDayCountMulti = function() {
              return {
                multi: 1
              };
            };
            H.GetLastDialog = function(s) {
              return {
                lastDialogId: s.player.lastDialogId
              };
            };
            H.SetLastDialog = function(s, _ref330) {
              var _ref331 = _slicedToArray(_ref330, 1), id = _ref331[0];
              s.player.lastDialogId = Number(id) || 0;
              store.save();
              return {};
            };
            H.GetGroupHires = function() {
              return {
                hires: []
              };
            };
            function parseHeroIds(str) {
              return String(str || "").split(",").map(function(x) {
                return Number(x);
              }).filter(function(x) {
                return x > 0;
              });
            }
            H.BeforeFight = function(s, _ref332) {
              var _ref333 = _slicedToArray(_ref332, 3), chapterId = _ref333[0], difficult = _ref333[1], heroids = _ref333[2];
              return game.beforeFight(s.player, s, Number(chapterId), Number(difficult), parseHeroIds(heroids));
            };
            H.BeforeSpecialFight = H.BeforeFight;
            H.AfterFight = function(s, _ref334) {
              var _ref335 = _slicedToArray(_ref334, 3), sign = _ref335[0], isWin = _ref335[1], star = _ref335[2];
              return game.afterFight(s.player, s, sign, !!isWin, Number(star) || 0);
            };
            H.BuyGoods2 = function(s, _ref336) {
              var _ref337 = _slicedToArray(_ref336, 1), goodsId = _ref337[0];
              return game.buyGoods2(s.player, Number(goodsId));
            };
            H.Goods2Crit = function() {
              return {};
            };
            H.BuyBox = function(s, _ref338) {
              var _ref339 = _slicedToArray(_ref338, 2), tag = _ref339[0], count = _ref339[1];
              return game.buyBox(s.player, Number(tag), Number(count));
            };
            H.Hero2Soul = function() {
              return {};
            };
            H.CreateOrder = function(s, _ref340) {
              var _ref341 = _slicedToArray(_ref340, 1), goodsId = _ref341[0];
              return game.recharge(s.player, Number(goodsId));
            };
            H.GoodsInfo = function() {
              return {
                goods: []
              };
            };
            H.Get = function(s, _ref342) {
              var _ref343 = _slicedToArray(_ref342, 1), key = _ref343[0];
              return {
                key: key,
                value: (s.player.kv || {})[key] || 0
              };
            };
            H.Set = function(s, _ref344) {
              var _ref345 = _slicedToArray(_ref344, 2), key = _ref345[0], value = _ref345[1];
              (s.player.kv = s.player.kv || {})[key] = value;
              store.save();
              return {};
            };
            H.GetFaceBookUrl = function() {
              return {
                url: ""
              };
            };
            H.SkillUpgradeInfo = function() {
              return {
                lastTime: game.now(),
                leftCount: 99
              };
            };
            H.SetArenaLineup = function() {
              return {};
            };
            H.SetGroupFightLineupEx = function() {
              return {};
            };
            H.SetGroupFightLineup = function() {
              return {};
            };
            H.RaidInfo = function() {
              return {
                room: null,
                keyCount: 0,
                serverNow: Date.now()
              };
            };
            H.BattlePassInfo = function() {
              return {
                season: 1,
                level: 0,
                xp: 0,
                premium: false,
                tiers: [],
                claims: [],
                missions: [],
                entitlements: {
                  xp_uses: 0,
                  premium_uses: 0
                }
              };
            };
            H.ClientError = function(s, _ref346) {
              var _ref347 = _slicedToArray(_ref346, 3), tag = _ref347[0], msg = _ref347[1], stack = _ref347[2];
              var line = "[".concat((/* @__PURE__ */ new Date()).toISOString(), "] ").concat(tag, ": ").concat(msg, "\n").concat(stack || "", "\n");
              console.log("[client-error]", tag, msg);
              try {
                require_fs().appendFileSync(require_path_browserify().join(__dirname, "..", "data", "client_errors.log"), line);
              } catch (e) {
              }
              return {};
            };
            H.GMMax = function(s) {
              game.maxOut(s.player);
              return {
                data: {},
                pushes: [game.attrPush(s.player)]
              };
            };
            var fs = require_fs();
            var path = require_path_browserify();
            (function() {
              var mod = require_arena();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_battlepass();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_chapter();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_chat();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_costume();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_dailygift();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_events();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_guild();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_limited();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_misc();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_ninja();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_quest();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_raid();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_shop();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_solo_cmds();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_tower();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_xmas_boss();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_xmas_gacha();
              for (var k in mod) H[k] = mod[k];
            })();
            (function() {
              var mod = require_zz_hun();
              for (var k in mod) H[k] = mod[k];
            })();
            module22.exports = H;
          }
        });
        var require_hun_track = __commonJS2({
          "server/hun_track.js": function server_hun_trackJs(exports3, module22) {
            init_define_process_env();
            var KEYS = {
              stone: "stone_cost",
              gold: "gold_cost"
            };
            function counters(p) {
              p.events = p.events || {};
              p.events.counters = p.events.counters || {};
              return p.events.counters;
            }
            function track(p) {
              var a = p && p.attr;
              if (!a || a.__nrTracked) return;
              Object.defineProperty(a, "__nrTracked", {
                value: true,
                enumerable: false
              });
              var _loop8 = function _loop82(k2) {
                var v = Number(a[k2]) || 0;
                Object.defineProperty(a, k2, {
                  enumerable: true,
                  configurable: true,
                  get: function get() {
                    return v;
                  },
                  set: function set(n) {
                    n = Number(n) || 0;
                    if (n < v) {
                      var c = counters(p);
                      c[KEYS[k2]] = (c[KEYS[k2]] || 0) + (v - n);
                    }
                    v = n;
                  }
                });
              };
              for (var k in KEYS) {
                _loop8(k);
              }
            }
            module22.exports = {
              track: track
            };
          }
        });
        var require_entry = __commonJS2({
          "offline/entry.js": function offline_entryJs(exports3, module22) {
            init_define_process_env();
            var store = require_store();
            var handlers = require_handlers();
            var hunTrack = require_hun_track();
            store.load();
            (function() {
              for (var id in store.db.players) {
                var p = store.db.players[id];
                if (!p || p.god || !p.equips) continue;
                for (var _i47 = 0, _arr16 = [20410, 20810]; _i47 < _arr16.length; _i47++) {
                  var sid = _arr16[_i47];
                  if (p.equips[sid] > 0) {
                    p.items[sid] = (p.items[sid] || 0) + p.equips[sid];
                    delete p.equips[sid];
                  }
                }
              }
            })();
            var HOST = "127.0.0.1";
            var PORT = 8080;
            var auth = {
              signin: function signin(_ref348) {
                var _ref349 = _slicedToArray(_ref348, 2), account = _ref349[0], password = _ref349[1];
                var acc = store.findAccount(account);
                if (!acc || acc.password !== password) return {
                  err_code: 1,
                  err_msg: "Sai t\xE0i kho\u1EA3n ho\u1EB7c m\u1EADt kh\u1EA9u"
                };
                return [acc.userId, store.newSession(acc)];
              },
              signup: function signup(_ref350) {
                var _ref351 = _slicedToArray(_ref350, 2), account = _ref351[0], password = _ref351[1];
                if (!account || !password) return {
                  err_code: 2,
                  err_msg: "Thi\u1EBFu t\xE0i kho\u1EA3n ho\u1EB7c m\u1EADt kh\u1EA9u"
                };
                if (store.findAccount(account)) return {
                  err_code: 3,
                  err_msg: "T\xE0i kho\u1EA3n \u0111\xE3 c\xF3"
                };
                var acc = store.createAccount(account, password);
                return [acc.userId, acc.sessionKey];
              },
              check_guest_user: function check_guest_user(_ref352) {
                var _ref353 = _slicedToArray(_ref352, 2), gid = _ref353[0], gpwd = _ref353[1];
                var acc = gid ? store.findAccount(gid) : null;
                if (!acc || acc.password !== gpwd) acc = store.createAccount("guest_" + store.randomKey(8), store.randomKey(10));
                return [acc.account, acc.password, acc.userId, store.newSession(acc)];
              },
              get_server_list: function get_server_list() {
                return {
                  servers: [{
                    id: 1,
                    name: "Offline",
                    host: HOST,
                    port: PORT,
                    status: 0,
                    newer: 1,
                    hot: 0,
                    remark: ""
                  }]
                };
              },
              get_notifications: function get_notifications() {
                return [];
              },
              check_ip: function check_ip() {
                return {};
              },
              change_password: function change_password(_ref354) {
                var _ref355 = _slicedToArray(_ref354, 3), account = _ref355[0], oldPwd = _ref355[1], newPwd = _ref355[2];
                var acc = store.findAccount(account);
                if (!acc || acc.password !== oldPwd) return {
                  err_code: 1,
                  err_msg: "Sai m\u1EADt kh\u1EA9u"
                };
                acc.password = newPwd;
                store.save();
                return [acc.userId, store.newSession(acc)];
              }
            };
            var clientConfig = {
              language_list: ["vn", "en"],
              package_sdk: {
                default: "ufo"
              },
              show_all_server: {},
              version: "1.0.0.11"
            };
            function doAuth(api, params) {
              var fn = auth[api];
              if (!fn) return {
                err_code: 404,
                err_msg: "Kh\xF4ng c\xF3 api " + api
              };
              try {
                return fn(Array.isArray(params) ? params : []);
              } catch (e) {
                console.log("[auth] l\u1ED7i", api, e && e.stack);
                return {
                  err_code: 500,
                  err_msg: "L\u1ED7i server"
                };
              }
            }
            var sessions = /* @__PURE__ */ new Set();
            var DAILY_OF_CMD = {
              AfterNinjaFight: 11,
              SweepNinja: 11,
              ArenaFight: 8,
              SetHire: 15,
              AfterNoEndTowerFight: 20
            };
            var economy = require_economy();
            var dailygift = require_dailygift();
            var guild = require_guild();
            function connect(onMessage) {
              var session = {
                ws: null,
                userId: null,
                player: null,
                fights: {},
                ip: "local"
              };
              var out = function out2(obj) {
                return onMessage(JSON.stringify(obj));
              };
              var push = function push2(cmd, data) {
                return out({
                  func_name: cmd,
                  data: data
                });
              };
              session.push = push;
              sessions.add(session);
              return {
                send: function send(msg) {
                  var pkg;
                  try {
                    pkg = JSON.parse(String(msg));
                  } catch (e) {
                    return;
                  }
                  if (!pkg || _typeof(pkg) !== "object") return;
                  var cmd = pkg.func_name;
                  var params = Array.isArray(pkg.params) ? pkg.params : [];
                  var fn = handlers[cmd];
                  if (!fn) return out({
                    func_name: cmd,
                    error: {
                      code: 404,
                      msg: "RPC ch\u01B0a \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3: " + cmd
                    }
                  });
                  if (cmd !== "Login" && !session.player) return out({
                    func_name: cmd,
                    error: {
                      code: -2,
                      msg: "Ch\u01B0a \u0111\u0103ng nh\u1EADp"
                    }
                  });
                  if (session.player) hunTrack.track(session.player);
                  var res;
                  try {
                    res = fn(session, params) || {};
                  } catch (e) {
                    console.log("[rpc] l\u1ED7i x\u1EED l\xFD", cmd, e && e.stack);
                    return out({
                      func_name: cmd,
                      error: {
                        code: -1,
                        msg: String(e && e.message)
                      }
                    });
                  }
                  if (res && res.error) return out({
                    func_name: cmd,
                    error: {
                      code: 1,
                      msg: res.error
                    }
                  });
                  if (DAILY_OF_CMD[cmd] && session.player) {
                    try {
                      economy.bump(session.player, "daily_" + DAILY_OF_CMD[cmd]);
                    } catch (e) {
                    }
                  }
                  if (session.player) {
                    try {
                      dailygift._tick(session.player);
                      guild._dailyTick(session.player);
                    } catch (e) {
                    }
                  }
                  var data = res && res.pushes ? res.data : res;
                  if (res && res.pushes) {
                    var _iterator132 = _createForOfIteratorHelper(res.pushes), _step132;
                    try {
                      for (_iterator132.s(); !(_step132 = _iterator132.n()).done; ) {
                        var _step132$value = _slicedToArray(_step132.value, 2), c = _step132$value[0], d = _step132$value[1];
                        push(c, d);
                      }
                    } catch (err) {
                      _iterator132.e(err);
                    } finally {
                      _iterator132.f();
                    }
                  }
                  push(cmd, data);
                },
                close: function close() {
                  sessions.delete(session);
                }
              };
            }
            var fs = require_fs();
            function flush() {
              try {
                fs.writeFileSync("/nr/data/save.json", JSON.stringify(store.db, null, 1));
              } catch (e) {
                console.log("[l\u01B0u] l\u1ED7i", e && e.message);
              }
            }
            module22.exports = {
              auth: doAuth,
              connect: connect,
              clientConfig: clientConfig,
              sessions: sessions,
              flush: flush
            };
          }
        });
        module2.exports = require_entry();
        return module2.exports;
      }();
    }
  });
  return require_tmp_wrap();
})();

    NrServer = __nrs;
  }
  return NrServer;
}

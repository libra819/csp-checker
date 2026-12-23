var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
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

// node_modules/csp_evaluator/dist/finding.js
var require_finding = __commonJS({
  "node_modules/csp_evaluator/dist/finding.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Type = exports.Severity = exports.Finding = void 0;
    var Finding = class _Finding {
      constructor(type, description, severity, directive, value) {
        this.type = type;
        this.description = description;
        this.severity = severity;
        this.directive = directive;
        this.value = value;
      }
      static getHighestSeverity(findings) {
        if (findings.length === 0) {
          return Severity2.NONE;
        }
        const severities = findings.map((finding) => finding.severity);
        const min = (prev, cur) => prev < cur ? prev : cur;
        return severities.reduce(min, Severity2.NONE);
      }
      equals(obj) {
        if (!(obj instanceof _Finding)) {
          return false;
        }
        return obj.type === this.type && obj.description === this.description && obj.severity === this.severity && obj.directive === this.directive && obj.value === this.value;
      }
    };
    exports.Finding = Finding;
    var Severity2;
    (function(Severity3) {
      Severity3[Severity3["HIGH"] = 10] = "HIGH";
      Severity3[Severity3["SYNTAX"] = 20] = "SYNTAX";
      Severity3[Severity3["MEDIUM"] = 30] = "MEDIUM";
      Severity3[Severity3["HIGH_MAYBE"] = 40] = "HIGH_MAYBE";
      Severity3[Severity3["STRICT_CSP"] = 45] = "STRICT_CSP";
      Severity3[Severity3["MEDIUM_MAYBE"] = 50] = "MEDIUM_MAYBE";
      Severity3[Severity3["INFO"] = 60] = "INFO";
      Severity3[Severity3["NONE"] = 100] = "NONE";
    })(Severity2 = exports.Severity || (exports.Severity = {}));
    var Type;
    (function(Type2) {
      Type2[Type2["MISSING_SEMICOLON"] = 100] = "MISSING_SEMICOLON";
      Type2[Type2["UNKNOWN_DIRECTIVE"] = 101] = "UNKNOWN_DIRECTIVE";
      Type2[Type2["INVALID_KEYWORD"] = 102] = "INVALID_KEYWORD";
      Type2[Type2["NONCE_CHARSET"] = 106] = "NONCE_CHARSET";
      Type2[Type2["MISSING_DIRECTIVES"] = 300] = "MISSING_DIRECTIVES";
      Type2[Type2["SCRIPT_UNSAFE_INLINE"] = 301] = "SCRIPT_UNSAFE_INLINE";
      Type2[Type2["SCRIPT_UNSAFE_EVAL"] = 302] = "SCRIPT_UNSAFE_EVAL";
      Type2[Type2["PLAIN_URL_SCHEMES"] = 303] = "PLAIN_URL_SCHEMES";
      Type2[Type2["PLAIN_WILDCARD"] = 304] = "PLAIN_WILDCARD";
      Type2[Type2["SCRIPT_ALLOWLIST_BYPASS"] = 305] = "SCRIPT_ALLOWLIST_BYPASS";
      Type2[Type2["OBJECT_ALLOWLIST_BYPASS"] = 306] = "OBJECT_ALLOWLIST_BYPASS";
      Type2[Type2["NONCE_LENGTH"] = 307] = "NONCE_LENGTH";
      Type2[Type2["IP_SOURCE"] = 308] = "IP_SOURCE";
      Type2[Type2["DEPRECATED_DIRECTIVE"] = 309] = "DEPRECATED_DIRECTIVE";
      Type2[Type2["SRC_HTTP"] = 310] = "SRC_HTTP";
      Type2[Type2["SRC_NO_PROTOCOL"] = 311] = "SRC_NO_PROTOCOL";
      Type2[Type2["EXPERIMENTAL"] = 312] = "EXPERIMENTAL";
      Type2[Type2["WILDCARD_URL"] = 313] = "WILDCARD_URL";
      Type2[Type2["X_FRAME_OPTIONS_OBSOLETED"] = 314] = "X_FRAME_OPTIONS_OBSOLETED";
      Type2[Type2["STYLE_UNSAFE_INLINE"] = 315] = "STYLE_UNSAFE_INLINE";
      Type2[Type2["STATIC_NONCE"] = 316] = "STATIC_NONCE";
      Type2[Type2["SCRIPT_UNSAFE_HASHES"] = 317] = "SCRIPT_UNSAFE_HASHES";
      Type2[Type2["STRICT_DYNAMIC"] = 400] = "STRICT_DYNAMIC";
      Type2[Type2["STRICT_DYNAMIC_NOT_STANDALONE"] = 401] = "STRICT_DYNAMIC_NOT_STANDALONE";
      Type2[Type2["NONCE_HASH"] = 402] = "NONCE_HASH";
      Type2[Type2["UNSAFE_INLINE_FALLBACK"] = 403] = "UNSAFE_INLINE_FALLBACK";
      Type2[Type2["ALLOWLIST_FALLBACK"] = 404] = "ALLOWLIST_FALLBACK";
      Type2[Type2["IGNORED"] = 405] = "IGNORED";
      Type2[Type2["REQUIRE_TRUSTED_TYPES_FOR_SCRIPTS"] = 500] = "REQUIRE_TRUSTED_TYPES_FOR_SCRIPTS";
      Type2[Type2["REPORTING_DESTINATION_MISSING"] = 600] = "REPORTING_DESTINATION_MISSING";
      Type2[Type2["REPORT_TO_ONLY"] = 601] = "REPORT_TO_ONLY";
    })(Type = exports.Type || (exports.Type = {}));
  }
});

// node_modules/csp_evaluator/dist/csp.js
var require_csp = __commonJS({
  "node_modules/csp_evaluator/dist/csp.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CspError = exports.isHash = exports.HASH_PATTERN = exports.STRICT_HASH_PATTERN = exports.isNonce = exports.NONCE_PATTERN = exports.STRICT_NONCE_PATTERN = exports.isUrlScheme = exports.isKeyword = exports.isDirective = exports.Version = exports.FETCH_DIRECTIVES = exports.Directive = exports.TrustedTypesSink = exports.Keyword = exports.Csp = void 0;
    var finding_1 = require_finding();
    var Csp = class _Csp {
      constructor(directives = {}) {
        this.directives = {};
        for (const [directive, directiveValues] of Object.entries(directives)) {
          if (directiveValues) {
            this.directives[directive] = [...directiveValues];
          }
        }
      }
      clone() {
        return new _Csp(this.directives);
      }
      convertToString() {
        let cspString = "";
        for (const [directive, directiveValues] of Object.entries(this.directives)) {
          cspString += directive;
          if (directiveValues !== void 0) {
            for (let value, i = 0; value = directiveValues[i]; i++) {
              cspString += " ";
              cspString += value;
            }
          }
          cspString += "; ";
        }
        return cspString;
      }
      getEffectiveCsp(cspVersion, optFindings) {
        const findings = optFindings || [];
        const effectiveCsp = this.clone();
        [Directive.SCRIPT_SRC, Directive.SCRIPT_SRC_ATTR, Directive.SCRIPT_SRC_ELEM].forEach((directiveToNormalize) => {
          const directive = effectiveCsp.getEffectiveDirective(directiveToNormalize);
          const values = this.directives[directive] || [];
          const effectiveCspValues = effectiveCsp.directives[directive];
          if (effectiveCspValues && (effectiveCsp.policyHasScriptNonces(directive) || effectiveCsp.policyHasScriptHashes(directive))) {
            if (cspVersion >= Version.CSP2) {
              if (values.includes(Keyword.UNSAFE_INLINE)) {
                arrayRemove(effectiveCspValues, Keyword.UNSAFE_INLINE);
                findings.push(new finding_1.Finding(finding_1.Type.IGNORED, "unsafe-inline is ignored if a nonce or a hash is present. (CSP2 and above)", finding_1.Severity.NONE, directive, Keyword.UNSAFE_INLINE));
              }
            } else {
              for (const value of values) {
                if (value.startsWith("'nonce-") || value.startsWith("'sha")) {
                  arrayRemove(effectiveCspValues, value);
                }
              }
            }
          }
          if (effectiveCspValues && this.policyHasStrictDynamic(directive)) {
            if (cspVersion >= Version.CSP3) {
              for (const value of values) {
                if (!value.startsWith("'") || value === Keyword.SELF || value === Keyword.UNSAFE_INLINE) {
                  arrayRemove(effectiveCspValues, value);
                  findings.push(new finding_1.Finding(finding_1.Type.IGNORED, "Because of strict-dynamic this entry is ignored in CSP3 and above", finding_1.Severity.NONE, directive, value));
                }
              }
            } else {
              arrayRemove(effectiveCspValues, Keyword.STRICT_DYNAMIC);
            }
          }
        });
        if (cspVersion < Version.CSP3) {
          delete effectiveCsp.directives[Directive.REPORT_TO];
          delete effectiveCsp.directives[Directive.WORKER_SRC];
          delete effectiveCsp.directives[Directive.MANIFEST_SRC];
          delete effectiveCsp.directives[Directive.TRUSTED_TYPES];
          delete effectiveCsp.directives[Directive.REQUIRE_TRUSTED_TYPES_FOR];
          delete effectiveCsp.directives[Directive.SCRIPT_SRC_ATTR];
          delete effectiveCsp.directives[Directive.SCRIPT_SRC_ELEM];
          delete effectiveCsp.directives[Directive.STYLE_SRC_ATTR];
          delete effectiveCsp.directives[Directive.STYLE_SRC_ELEM];
        }
        return effectiveCsp;
      }
      getEffectiveDirective(directive) {
        if (directive in this.directives) {
          return directive;
        }
        if ((directive === Directive.SCRIPT_SRC_ATTR || directive === Directive.SCRIPT_SRC_ELEM) && Directive.SCRIPT_SRC in this.directives) {
          return Directive.SCRIPT_SRC;
        }
        if ((directive === Directive.STYLE_SRC_ATTR || directive === Directive.STYLE_SRC_ELEM) && Directive.STYLE_SRC in this.directives) {
          return Directive.STYLE_SRC;
        }
        if (exports.FETCH_DIRECTIVES.includes(directive)) {
          return Directive.DEFAULT_SRC;
        }
        return directive;
      }
      getEffectiveDirectives(directives) {
        const effectiveDirectives = new Set(directives.map((val) => this.getEffectiveDirective(val)));
        return [...effectiveDirectives];
      }
      policyHasScriptNonces(directive) {
        const directiveName = this.getEffectiveDirective(directive || Directive.SCRIPT_SRC);
        const values = this.directives[directiveName] || [];
        return values.some((val) => isNonce(val, true));
      }
      policyHasScriptHashes(directive) {
        const directiveName = this.getEffectiveDirective(directive || Directive.SCRIPT_SRC);
        const values = this.directives[directiveName] || [];
        return values.some((val) => isHash(val, true));
      }
      policyHasStrictDynamic(directive) {
        const directiveName = this.getEffectiveDirective(directive || Directive.SCRIPT_SRC);
        const values = this.directives[directiveName] || [];
        return values.includes(Keyword.STRICT_DYNAMIC);
      }
    };
    exports.Csp = Csp;
    var Keyword;
    (function(Keyword2) {
      Keyword2["SELF"] = "'self'";
      Keyword2["NONE"] = "'none'";
      Keyword2["UNSAFE_INLINE"] = "'unsafe-inline'";
      Keyword2["UNSAFE_EVAL"] = "'unsafe-eval'";
      Keyword2["WASM_EVAL"] = "'wasm-eval'";
      Keyword2["WASM_UNSAFE_EVAL"] = "'wasm-unsafe-eval'";
      Keyword2["STRICT_DYNAMIC"] = "'strict-dynamic'";
      Keyword2["UNSAFE_HASHED_ATTRIBUTES"] = "'unsafe-hashed-attributes'";
      Keyword2["UNSAFE_HASHES"] = "'unsafe-hashes'";
      Keyword2["REPORT_SAMPLE"] = "'report-sample'";
      Keyword2["BLOCK"] = "'block'";
      Keyword2["ALLOW"] = "'allow'";
      Keyword2["INLINE_SPECULATION_RULES"] = "'inline-speculation-rules'";
    })(Keyword = exports.Keyword || (exports.Keyword = {}));
    var TrustedTypesSink;
    (function(TrustedTypesSink2) {
      TrustedTypesSink2["SCRIPT"] = "'script'";
    })(TrustedTypesSink = exports.TrustedTypesSink || (exports.TrustedTypesSink = {}));
    var Directive;
    (function(Directive2) {
      Directive2["CHILD_SRC"] = "child-src";
      Directive2["CONNECT_SRC"] = "connect-src";
      Directive2["DEFAULT_SRC"] = "default-src";
      Directive2["FONT_SRC"] = "font-src";
      Directive2["FRAME_SRC"] = "frame-src";
      Directive2["IMG_SRC"] = "img-src";
      Directive2["MEDIA_SRC"] = "media-src";
      Directive2["OBJECT_SRC"] = "object-src";
      Directive2["SCRIPT_SRC"] = "script-src";
      Directive2["SCRIPT_SRC_ATTR"] = "script-src-attr";
      Directive2["SCRIPT_SRC_ELEM"] = "script-src-elem";
      Directive2["STYLE_SRC"] = "style-src";
      Directive2["STYLE_SRC_ATTR"] = "style-src-attr";
      Directive2["STYLE_SRC_ELEM"] = "style-src-elem";
      Directive2["PREFETCH_SRC"] = "prefetch-src";
      Directive2["MANIFEST_SRC"] = "manifest-src";
      Directive2["WORKER_SRC"] = "worker-src";
      Directive2["BASE_URI"] = "base-uri";
      Directive2["PLUGIN_TYPES"] = "plugin-types";
      Directive2["SANDBOX"] = "sandbox";
      Directive2["DISOWN_OPENER"] = "disown-opener";
      Directive2["FORM_ACTION"] = "form-action";
      Directive2["FRAME_ANCESTORS"] = "frame-ancestors";
      Directive2["NAVIGATE_TO"] = "navigate-to";
      Directive2["REPORT_TO"] = "report-to";
      Directive2["REPORT_URI"] = "report-uri";
      Directive2["BLOCK_ALL_MIXED_CONTENT"] = "block-all-mixed-content";
      Directive2["UPGRADE_INSECURE_REQUESTS"] = "upgrade-insecure-requests";
      Directive2["REFLECTED_XSS"] = "reflected-xss";
      Directive2["REFERRER"] = "referrer";
      Directive2["REQUIRE_SRI_FOR"] = "require-sri-for";
      Directive2["TRUSTED_TYPES"] = "trusted-types";
      Directive2["REQUIRE_TRUSTED_TYPES_FOR"] = "require-trusted-types-for";
      Directive2["WEBRTC"] = "webrtc";
    })(Directive = exports.Directive || (exports.Directive = {}));
    exports.FETCH_DIRECTIVES = [
      Directive.CHILD_SRC,
      Directive.CONNECT_SRC,
      Directive.DEFAULT_SRC,
      Directive.FONT_SRC,
      Directive.FRAME_SRC,
      Directive.IMG_SRC,
      Directive.MANIFEST_SRC,
      Directive.MEDIA_SRC,
      Directive.OBJECT_SRC,
      Directive.SCRIPT_SRC,
      Directive.SCRIPT_SRC_ATTR,
      Directive.SCRIPT_SRC_ELEM,
      Directive.STYLE_SRC,
      Directive.STYLE_SRC_ATTR,
      Directive.STYLE_SRC_ELEM,
      Directive.WORKER_SRC
    ];
    var Version;
    (function(Version2) {
      Version2[Version2["CSP1"] = 1] = "CSP1";
      Version2[Version2["CSP2"] = 2] = "CSP2";
      Version2[Version2["CSP3"] = 3] = "CSP3";
    })(Version = exports.Version || (exports.Version = {}));
    function isDirective(directive) {
      return Object.values(Directive).includes(directive);
    }
    exports.isDirective = isDirective;
    function isKeyword(keyword) {
      return Object.values(Keyword).includes(keyword);
    }
    exports.isKeyword = isKeyword;
    function isUrlScheme(urlScheme) {
      const pattern = new RegExp("^[a-zA-Z][+a-zA-Z0-9.-]*:$");
      return pattern.test(urlScheme);
    }
    exports.isUrlScheme = isUrlScheme;
    exports.STRICT_NONCE_PATTERN = new RegExp("^'nonce-[a-zA-Z0-9+/_-]+[=]{0,2}'$");
    exports.NONCE_PATTERN = new RegExp("^'nonce-(.+)'$");
    function isNonce(nonce, strictCheck) {
      const pattern = strictCheck ? exports.STRICT_NONCE_PATTERN : exports.NONCE_PATTERN;
      return pattern.test(nonce);
    }
    exports.isNonce = isNonce;
    exports.STRICT_HASH_PATTERN = new RegExp("^'(sha256|sha384|sha512)-[a-zA-Z0-9+/_-]+[=]{0,2}'$");
    exports.HASH_PATTERN = new RegExp("^'(sha256|sha384|sha512)-(.+)'$");
    function isHash(hash, strictCheck) {
      const pattern = strictCheck ? exports.STRICT_HASH_PATTERN : exports.HASH_PATTERN;
      return pattern.test(hash);
    }
    exports.isHash = isHash;
    var CspError = class extends Error {
      constructor(message) {
        super(message);
      }
    };
    exports.CspError = CspError;
    function arrayRemove(arr, item) {
      if (arr.includes(item)) {
        const idx = arr.findIndex((elem) => item === elem);
        arr.splice(idx, 1);
      }
    }
  }
});

// node_modules/csp_evaluator/dist/checks/parser_checks.js
var require_parser_checks = __commonJS({
  "node_modules/csp_evaluator/dist/checks/parser_checks.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m[k];
      } });
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkInvalidKeyword = exports.checkMissingSemicolon = exports.checkUnknownDirective = void 0;
    var csp = __importStar(require_csp());
    var csp_1 = require_csp();
    var finding_1 = require_finding();
    function checkUnknownDirective(parsedCsp) {
      const findings = [];
      for (const directive of Object.keys(parsedCsp.directives)) {
        if (csp.isDirective(directive)) {
          continue;
        }
        if (directive.endsWith(":")) {
          findings.push(new finding_1.Finding(finding_1.Type.UNKNOWN_DIRECTIVE, "CSP directives don't end with a colon.", finding_1.Severity.SYNTAX, directive));
        } else {
          findings.push(new finding_1.Finding(finding_1.Type.UNKNOWN_DIRECTIVE, 'Directive "' + directive + '" is not a known CSP directive.', finding_1.Severity.SYNTAX, directive));
        }
      }
      return findings;
    }
    exports.checkUnknownDirective = checkUnknownDirective;
    function checkMissingSemicolon(parsedCsp) {
      const findings = [];
      for (const [directive, directiveValues] of Object.entries(parsedCsp.directives)) {
        if (directiveValues === void 0) {
          continue;
        }
        for (const value of directiveValues) {
          if (csp.isDirective(value)) {
            findings.push(new finding_1.Finding(finding_1.Type.MISSING_SEMICOLON, 'Did you forget the semicolon? "' + value + '" seems to be a directive, not a value.', finding_1.Severity.SYNTAX, directive, value));
          }
        }
      }
      return findings;
    }
    exports.checkMissingSemicolon = checkMissingSemicolon;
    function checkInvalidKeyword(parsedCsp) {
      const findings = [];
      const keywordsNoTicks = Object.values(csp_1.Keyword).map((k) => k.replace(/'/g, ""));
      for (const [directive, directiveValues] of Object.entries(parsedCsp.directives)) {
        if (directiveValues === void 0) {
          continue;
        }
        for (const value of directiveValues) {
          if (keywordsNoTicks.some((k) => k === value) || value.startsWith("nonce-") || value.match(/^(sha256|sha384|sha512)-/)) {
            findings.push(new finding_1.Finding(finding_1.Type.INVALID_KEYWORD, 'Did you forget to surround "' + value + '" with single-ticks?', finding_1.Severity.SYNTAX, directive, value));
            continue;
          }
          if (!value.startsWith("'")) {
            continue;
          }
          if (directive === csp.Directive.REQUIRE_TRUSTED_TYPES_FOR) {
            if (value === csp.TrustedTypesSink.SCRIPT) {
              continue;
            }
          } else if (directive === csp.Directive.TRUSTED_TYPES) {
            if (value === "'allow-duplicates'" || value === "'none'") {
              continue;
            }
          } else {
            if (csp.isKeyword(value) || csp.isHash(value, true) || csp.isNonce(value, true)) {
              continue;
            }
          }
          findings.push(new finding_1.Finding(finding_1.Type.INVALID_KEYWORD, value + " seems to be an invalid CSP keyword.", finding_1.Severity.SYNTAX, directive, value));
        }
      }
      return findings;
    }
    exports.checkInvalidKeyword = checkInvalidKeyword;
  }
});

// node_modules/csp_evaluator/dist/allowlist_bypasses/angular.js
var require_angular = __commonJS({
  "node_modules/csp_evaluator/dist/allowlist_bypasses/angular.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.URLS = void 0;
    exports.URLS = [
      "//gstatic.com/fsn/angular_js-bundle1.js",
      "//www.gstatic.com/fsn/angular_js-bundle1.js",
      "//www.googleadservices.com/pageadimg/imgad",
      "//yandex.st/angularjs/1.2.16/angular-cookies.min.js",
      "//yastatic.net/angularjs/1.2.23/angular.min.js",
      "//yuedust.yuedu.126.net/js/components/angular/angular.js",
      "//art.jobs.netease.com/script/angular.js",
      "//csu-c45.kxcdn.com/angular/angular.js",
      "//elysiumwebsite.s3.amazonaws.com/uploads/blog-media/rockstar/angular.min.js",
      "//inno.blob.core.windows.net/new/libs/AngularJS/1.2.1/angular.min.js",
      "//gift-talk.kakao.com/public/javascripts/angular.min.js",
      "//ajax.googleapis.com/ajax/libs/angularjs/1.2.0rc1/angular-route.min.js",
      "//master-sumok.ru/vendors/angular/angular-cookies.js",
      "//ayicommon-a.akamaihd.net/static/vendor/angular-1.4.2.min.js",
      "//pangxiehaitao.com/framework/angular-1.3.9/angular-animate.min.js",
      "//cdnjs.cloudflare.com/ajax/libs/angular.js/1.2.16/angular.min.js",
      "//96fe3ee995e96e922b6b-d10c35bd0a0de2c718b252bc575fdb73.ssl.cf1.rackcdn.com/angular.js",
      "//oss.maxcdn.com/angularjs/1.2.20/angular.min.js",
      "//reports.zemanta.com/smedia/common/angularjs/1.2.11/angular.js",
      "//cdn.shopify.com/s/files/1/0225/6463/t/1/assets/angular-animate.min.js",
      "//parademanagement.com.s3-website-ap-southeast-1.amazonaws.com/js/angular.min.js",
      "//cdn.jsdelivr.net/angularjs/1.1.2/angular.min.js",
      "//eb2883ede55c53e09fd5-9c145fb03d93709ea57875d307e2d82e.ssl.cf3.rackcdn.com/components/angular-resource.min.js",
      "//andors-trail.googlecode.com/git/AndorsTrailEdit/lib/angular.min.js",
      "//cdn.walkme.com/General/EnvironmentTests/angular/angular.min.js",
      "//laundrymail.com/angular/angular.js",
      "//s3-eu-west-1.amazonaws.com/staticancpa/js/angular-cookies.min.js",
      "//collade.demo.stswp.com/js/vendor/angular.min.js",
      "//mrfishie.github.io/sailor/bower_components/angular/angular.min.js",
      "//askgithub.com/static/js/angular.min.js",
      "//services.amazon.com/solution-providers/assets/vendor/angular-cookies.min.js",
      "//raw.githubusercontent.com/angular/code.angularjs.org/master/1.0.7/angular-resource.js",
      "//prb-resume.appspot.com/bower_components/angular-animate/angular-animate.js",
      "//dl.dropboxusercontent.com/u/30877786/angular.min.js",
      "//static.tumblr.com/x5qdx0r/nPOnngtff/angular-resource.min_1_.js",
      "//storage.googleapis.com/assets-prod.urbansitter.net/us-sym/assets/vendor/angular-sanitize/angular-sanitize.min.js",
      "//twitter.github.io/labella.js/bower_components/angular/angular.min.js",
      "//cdn2-casinoroom.global.ssl.fastly.net/js/lib/angular-animate.min.js",
      "//www.adobe.com/devnet-apps/flashshowcase/lib/angular/angular.1.1.5.min.js",
      "//eternal-sunset.herokuapp.com/bower_components/angular/angular.js",
      "//cdn.bootcss.com/angular.js/1.2.0/angular.min.js"
    ];
  }
});

// node_modules/csp_evaluator/dist/allowlist_bypasses/flash.js
var require_flash = __commonJS({
  "node_modules/csp_evaluator/dist/allowlist_bypasses/flash.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.URLS = void 0;
    exports.URLS = [
      "//vk.com/swf/video.swf",
      "//ajax.googleapis.com/ajax/libs/yui/2.8.0r4/build/charts/assets/charts.swf"
    ];
  }
});

// node_modules/csp_evaluator/dist/allowlist_bypasses/jsonp.js
var require_jsonp = __commonJS({
  "node_modules/csp_evaluator/dist/allowlist_bypasses/jsonp.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.URLS = exports.NEEDS_EVAL = void 0;
    exports.NEEDS_EVAL = [
      "googletagmanager.com",
      "www.googletagmanager.com",
      "www.googleadservices.com",
      "google-analytics.com",
      "ssl.google-analytics.com",
      "www.google-analytics.com"
    ];
    exports.URLS = [
      "//bebezoo.1688.com/fragment/index.htm",
      "//www.google-analytics.com/gtm/js",
      "//googleads.g.doubleclick.net/pagead/conversion/1036918760/wcm",
      "//www.googleadservices.com/pagead/conversion/1070110417/wcm",
      "//www.google.com/tools/feedback/escalation-options",
      "//pin.aliyun.com/check_audio",
      "//offer.alibaba.com/market/CID100002954/5/fetchKeyword.do",
      "//ccrprod.alipay.com/ccr/arriveTime.json",
      "//group.aliexpress.com/ajaxAcquireGroupbuyProduct.do",
      "//detector.alicdn.com/2.7.3/index.php",
      "//suggest.taobao.com/sug",
      "//translate.google.com/translate_a/l",
      "//count.tbcdn.cn//counter3",
      "//wb.amap.com/channel.php",
      "//translate.googleapis.com/translate_a/l",
      "//afpeng.alimama.com/ex",
      "//accounts.google.com/o/oauth2/revoke",
      "//pagead2.googlesyndication.com/relatedsearch",
      "//yandex.ru/soft/browsers/check",
      "//api.facebook.com/restserver.php",
      "//mts0.googleapis.com/maps/vt",
      "//syndication.twitter.com/widgets/timelines/765840589183213568",
      "//www.youtube.com/profile_style",
      "//googletagmanager.com/gtm/js",
      "//mc.yandex.ru/watch/24306916/1",
      "//share.yandex.net/counter/gpp/",
      "//ok.go.mail.ru/lady_on_lady_recipes_r.json",
      "//d1f69o4buvlrj5.cloudfront.net/__efa_15_1_ornpba.xekq.arg/optout_check",
      "//www.googletagmanager.com/gtm/js",
      "//api.vk.com/method/wall.get",
      "//www.sharethis.com/get-publisher-info.php",
      "//google.ru/maps/vt",
      "//pro.netrox.sc/oapi/h_checksite.ashx",
      "//vimeo.com/api/oembed.json/",
      "//de.blog.newrelic.com/wp-admin/admin-ajax.php",
      "//ajax.googleapis.com/ajax/services/search/news",
      "//ssl.google-analytics.com/gtm/js",
      "//pubsub.pubnub.com/subscribe/demo/hello_world/",
      "//pass.yandex.ua/services",
      "//id.rambler.ru/script/topline_info.js",
      "//m.addthis.com/live/red_lojson/100eng.json",
      "//passport.ngs.ru/ajax/check",
      "//catalog.api.2gis.ru/ads/search",
      "//gum.criteo.com/sync",
      "//maps.google.com/maps/vt",
      "//ynuf.alipay.com/service/um.json",
      "//securepubads.g.doubleclick.net/gampad/ads",
      "//c.tiles.mapbox.com/v3/texastribune.tx-congress-cvap/6/15/26.grid.json",
      "//rexchange.begun.ru/banners",
      "//an.yandex.ru/page/147484",
      "//links.services.disqus.com/api/ping",
      "//api.map.baidu.com/",
      "//tj.gongchang.com/api/keywordrecomm/",
      "//data.gongchang.com/livegrail/",
      "//ulogin.ru/token.php",
      "//beta.gismeteo.ru/api/informer/layout.js/120x240-3/ru/",
      "//maps.googleapis.com/maps/api/js/GeoPhotoService.GetMetadata",
      "//a.config.skype.com/config/v1/Skype/908_1.33.0.111/SkypePersonalization",
      "//maps.beeline.ru/w",
      "//target.ukr.net/",
      "//www.meteoprog.ua/data/weather/informer/Poltava.js",
      "//cdn.syndication.twimg.com/widgets/timelines/599200054310604802",
      "//wslocker.ru/client/user.chk.php",
      "//community.adobe.com/CommunityPod/getJSON",
      "//maps.google.lv/maps/vt",
      "//dev.virtualearth.net/REST/V1/Imagery/Metadata/AerialWithLabels/26.318581",
      "//awaps.yandex.ru/10/8938/02400400.",
      "//a248.e.akamai.net/h5.hulu.com/h5.mp4",
      "//nominatim.openstreetmap.org/",
      "//plugins.mozilla.org/en-us/plugins_list.json",
      "//h.cackle.me/widget/32153/bootstrap",
      "//graph.facebook.com/1/",
      "//fellowes.ugc.bazaarvoice.com/data/reviews.json",
      "//widgets.pinterest.com/v3/pidgets/boards/ciciwin/hedgehog-squirrel-crafts/pins/",
      "//se.wikipedia.org/w/api.php",
      "//cse.google.com/api/007627024705277327428/cse/r3vs7b0fcli/queries/js",
      "//relap.io/api/v2/similar_pages_jsonp.js",
      "//c1n3.hypercomments.com/stream/subscribe",
      "//maps.google.de/maps/vt",
      "//books.google.com/books",
      "//connect.mail.ru/share_count",
      "//tr.indeed.com/m/newjobs",
      "//www-onepick-opensocial.googleusercontent.com/gadgets/proxy",
      "//www.panoramio.com/map/get_panoramas.php",
      "//client.siteheart.com/streamcli/client",
      "//www.facebook.com/restserver.php",
      "//autocomplete.travelpayouts.com/avia",
      "//www.googleapis.com/freebase/v1/topic/m/0344_",
      "//mts1.googleapis.com/mapslt/ft",
      "//publish.twitter.com/oembed",
      "//fast.wistia.com/embed/medias/o75jtw7654.json",
      "//partner.googleadservices.com/gampad/ads",
      "//pass.yandex.ru/services",
      "//gupiao.baidu.com/stocks/stockbets",
      "//widget.admitad.com/widget/init",
      "//api.instagram.com/v1/tags/partykungen23328/media/recent",
      "//video.media.yql.yahoo.com/v1/video/sapi/streams/063fb76c-6c70-38c5-9bbc-04b7c384de2b",
      "//ib.adnxs.com/jpt",
      "//pass.yandex.com/services",
      "//www.google.de/maps/vt",
      "//clients1.google.com/complete/search",
      "//api.userlike.com/api/chat/slot/proactive/",
      "//www.youku.com/index_cookielist/s/jsonp",
      "//mt1.googleapis.com/mapslt/ft",
      "//api.mixpanel.com/track/",
      "//wpd.b.qq.com/cgi/get_sign.php",
      "//pipes.yahooapis.com/pipes/pipe.run",
      "//gdata.youtube.com/feeds/api/videos/WsJIHN1kNWc",
      "//9.chart.apis.google.com/chart",
      "//cdn.syndication.twitter.com/moments/709229296800440320",
      "//api.flickr.com/services/feeds/photos_friends.gne",
      "//cbks0.googleapis.com/cbk",
      "//www.blogger.com/feeds/5578653387562324002/posts/summary/4427562025302749269",
      "//query.yahooapis.com/v1/public/yql",
      "//kecngantang.blogspot.com/feeds/posts/default/-/Komik",
      "//www.travelpayouts.com/widgets/50f53ce9ada1b54bcc000031.json",
      "//i.cackle.me/widget/32586/bootstrap",
      "//translate.yandex.net/api/v1.5/tr.json/detect",
      "//a.tiles.mapbox.com/v3/zentralmedia.map-n2raeauc.jsonp",
      "//maps.google.ru/maps/vt",
      "//c1n2.hypercomments.com/stream/subscribe",
      "//rec.ydf.yandex.ru/cookie",
      "//cdn.jsdelivr.net"
    ];
  }
});

// node_modules/csp_evaluator/dist/utils.js
var require_utils = __commonJS({
  "node_modules/csp_evaluator/dist/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.applyCheckFunktionToDirectives = exports.matchWildcardUrls = exports.getHostname = exports.getSchemeFreeUrl = void 0;
    function getSchemeFreeUrl(url) {
      url = url.replace(/^\w[+\w.-]*:\/\//i, "");
      url = url.replace(/^\/\//, "");
      return url;
    }
    exports.getSchemeFreeUrl = getSchemeFreeUrl;
    function getHostname(url) {
      const hostname = new URL("https://" + getSchemeFreeUrl(url).replace(":*", "").replace("*", "wildcard_placeholder")).hostname.replace("wildcard_placeholder", "*");
      const ipv6Regex = /^\[[\d:]+\]/;
      if (getSchemeFreeUrl(url).match(ipv6Regex) && !hostname.match(ipv6Regex)) {
        return "[" + hostname + "]";
      }
      return hostname;
    }
    exports.getHostname = getHostname;
    function setScheme(u) {
      if (u.startsWith("//")) {
        return u.replace("//", "https://");
      }
      return u;
    }
    function matchWildcardUrls(cspUrlString, listOfUrlStrings) {
      const cspUrl = new URL(setScheme(cspUrlString.replace(":*", "").replace("*", "wildcard_placeholder")));
      const listOfUrls = listOfUrlStrings.map((u) => new URL(setScheme(u)));
      const host = cspUrl.hostname.toLowerCase();
      const hostHasWildcard = host.startsWith("wildcard_placeholder.");
      const wildcardFreeHost = host.replace(/^\wildcard_placeholder/i, "");
      const path = cspUrl.pathname;
      const hasPath = path !== "/";
      for (const url of listOfUrls) {
        const domain = url.hostname;
        if (!domain.endsWith(wildcardFreeHost)) {
          continue;
        }
        if (!hostHasWildcard && host !== domain) {
          continue;
        }
        if (hasPath) {
          if (path.endsWith("/")) {
            if (!url.pathname.startsWith(path)) {
              continue;
            }
          } else {
            if (url.pathname !== path) {
              continue;
            }
          }
        }
        return url;
      }
      return null;
    }
    exports.matchWildcardUrls = matchWildcardUrls;
    function applyCheckFunktionToDirectives(parsedCsp, check2) {
      const directiveNames = Object.keys(parsedCsp.directives);
      for (const directive of directiveNames) {
        const directiveValues = parsedCsp.directives[directive];
        if (directiveValues) {
          check2(directive, directiveValues);
        }
      }
    }
    exports.applyCheckFunktionToDirectives = applyCheckFunktionToDirectives;
  }
});

// node_modules/csp_evaluator/dist/checks/security_checks.js
var require_security_checks = __commonJS({
  "node_modules/csp_evaluator/dist/checks/security_checks.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m[k];
      } });
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkHasConfiguredReporting = exports.checkSrcHttp = exports.checkNonceLength = exports.checkDeprecatedDirective = exports.checkIpSource = exports.looksLikeIpAddress = exports.checkFlashObjectAllowlistBypass = exports.checkScriptAllowlistBypass = exports.checkMissingDirectives = exports.checkMultipleMissingBaseUriDirective = exports.checkMissingBaseUriDirective = exports.checkMissingScriptSrcDirective = exports.checkMissingObjectSrcDirective = exports.checkWildcards = exports.checkPlainUrlSchemes = exports.checkScriptUnsafeEval = exports.checkScriptUnsafeInline = exports.URL_SCHEMES_CAUSING_XSS = exports.DIRECTIVES_CAUSING_XSS = void 0;
    var angular = __importStar(require_angular());
    var flash = __importStar(require_flash());
    var jsonp = __importStar(require_jsonp());
    var csp = __importStar(require_csp());
    var csp_1 = require_csp();
    var finding_1 = require_finding();
    var utils = __importStar(require_utils());
    exports.DIRECTIVES_CAUSING_XSS = [
      csp_1.Directive.SCRIPT_SRC,
      csp_1.Directive.SCRIPT_SRC_ATTR,
      csp_1.Directive.SCRIPT_SRC_ELEM,
      csp_1.Directive.OBJECT_SRC,
      csp_1.Directive.BASE_URI
    ];
    exports.URL_SCHEMES_CAUSING_XSS = ["data:", "http:", "https:"];
    function checkScriptUnsafeInline(effectiveCsp) {
      const violations = [];
      const directivesToCheck = effectiveCsp.getEffectiveDirectives([
        csp_1.Directive.SCRIPT_SRC,
        csp_1.Directive.SCRIPT_SRC_ATTR,
        csp_1.Directive.SCRIPT_SRC_ELEM
      ]);
      for (const directive of directivesToCheck) {
        const values = effectiveCsp.directives[directive] || [];
        if (values.includes(csp_1.Keyword.UNSAFE_INLINE)) {
          violations.push(new finding_1.Finding(finding_1.Type.SCRIPT_UNSAFE_INLINE, `'unsafe-inline' allows the execution of unsafe in-page scripts and event handlers.`, finding_1.Severity.HIGH, directive, csp_1.Keyword.UNSAFE_INLINE));
        }
        if (values.includes(csp_1.Keyword.UNSAFE_HASHES)) {
          violations.push(new finding_1.Finding(finding_1.Type.SCRIPT_UNSAFE_HASHES, `'unsafe-hashes', while safer than 'unsafe-inline', allows the execution of unsafe in-page scripts and event handlers as long as their hashes appear in the CSP. Please refactor them to no longer use inline scripts if possible.`, finding_1.Severity.MEDIUM_MAYBE, directive, csp_1.Keyword.UNSAFE_HASHES));
        }
      }
      return violations;
    }
    exports.checkScriptUnsafeInline = checkScriptUnsafeInline;
    function checkScriptUnsafeEval(parsedCsp) {
      const violations = [];
      const directivesToCheck = parsedCsp.getEffectiveDirectives([
        csp_1.Directive.SCRIPT_SRC,
        csp_1.Directive.SCRIPT_SRC_ATTR,
        csp_1.Directive.SCRIPT_SRC_ELEM
      ]);
      for (const directive of directivesToCheck) {
        const values = parsedCsp.directives[directive] || [];
        if (values.includes(csp_1.Keyword.UNSAFE_EVAL)) {
          violations.push(new finding_1.Finding(finding_1.Type.SCRIPT_UNSAFE_EVAL, `'unsafe-eval' allows the execution of code injected into DOM APIs such as eval().`, finding_1.Severity.MEDIUM_MAYBE, directive, csp_1.Keyword.UNSAFE_EVAL));
        }
      }
      return violations;
    }
    exports.checkScriptUnsafeEval = checkScriptUnsafeEval;
    function checkPlainUrlSchemes(parsedCsp) {
      const violations = [];
      const directivesToCheck = parsedCsp.getEffectiveDirectives(exports.DIRECTIVES_CAUSING_XSS);
      for (const directive of directivesToCheck) {
        const values = parsedCsp.directives[directive] || [];
        for (const value of values) {
          if (exports.URL_SCHEMES_CAUSING_XSS.includes(value)) {
            violations.push(new finding_1.Finding(finding_1.Type.PLAIN_URL_SCHEMES, value + " URI in " + directive + " allows the execution of unsafe scripts.", finding_1.Severity.HIGH, directive, value));
          }
        }
      }
      return violations;
    }
    exports.checkPlainUrlSchemes = checkPlainUrlSchemes;
    function checkWildcards(parsedCsp) {
      const violations = [];
      const directivesToCheck = parsedCsp.getEffectiveDirectives(exports.DIRECTIVES_CAUSING_XSS);
      for (const directive of directivesToCheck) {
        const values = parsedCsp.directives[directive] || [];
        for (const value of values) {
          const url = utils.getSchemeFreeUrl(value);
          if (url === "*") {
            violations.push(new finding_1.Finding(finding_1.Type.PLAIN_WILDCARD, directive + ` should not allow '*' as source`, finding_1.Severity.HIGH, directive, value));
            continue;
          }
        }
      }
      return violations;
    }
    exports.checkWildcards = checkWildcards;
    function checkMissingObjectSrcDirective(parsedCsp) {
      let objectRestrictions = [];
      if (csp_1.Directive.OBJECT_SRC in parsedCsp.directives) {
        objectRestrictions = parsedCsp.directives[csp_1.Directive.OBJECT_SRC];
      } else if (csp_1.Directive.DEFAULT_SRC in parsedCsp.directives) {
        objectRestrictions = parsedCsp.directives[csp_1.Directive.DEFAULT_SRC];
      }
      if (objectRestrictions !== void 0 && objectRestrictions.length >= 1) {
        return [];
      }
      return [new finding_1.Finding(finding_1.Type.MISSING_DIRECTIVES, `Missing object-src allows the injection of plugins which can execute JavaScript. Can you set it to 'none'?`, finding_1.Severity.HIGH, csp_1.Directive.OBJECT_SRC)];
    }
    exports.checkMissingObjectSrcDirective = checkMissingObjectSrcDirective;
    function checkMissingScriptSrcDirective(parsedCsp) {
      if (csp_1.Directive.SCRIPT_SRC in parsedCsp.directives || csp_1.Directive.DEFAULT_SRC in parsedCsp.directives) {
        return [];
      }
      return [new finding_1.Finding(finding_1.Type.MISSING_DIRECTIVES, "script-src directive is missing.", finding_1.Severity.HIGH, csp_1.Directive.SCRIPT_SRC)];
    }
    exports.checkMissingScriptSrcDirective = checkMissingScriptSrcDirective;
    function checkMissingBaseUriDirective(parsedCsp) {
      return checkMultipleMissingBaseUriDirective([parsedCsp]);
    }
    exports.checkMissingBaseUriDirective = checkMissingBaseUriDirective;
    function checkMultipleMissingBaseUriDirective(parsedCsps) {
      const needsBaseUri = (csp2) => csp2.policyHasScriptNonces() || csp2.policyHasScriptHashes() && csp2.policyHasStrictDynamic();
      const hasBaseUri = (csp2) => csp_1.Directive.BASE_URI in csp2.directives;
      if (parsedCsps.some(needsBaseUri) && !parsedCsps.some(hasBaseUri)) {
        const description = `Missing base-uri allows the injection of base tags. They can be used to set the base URL for all relative (script) URLs to an attacker controlled domain. Can you set it to 'none' or 'self'?`;
        return [new finding_1.Finding(finding_1.Type.MISSING_DIRECTIVES, description, finding_1.Severity.HIGH, csp_1.Directive.BASE_URI)];
      }
      return [];
    }
    exports.checkMultipleMissingBaseUriDirective = checkMultipleMissingBaseUriDirective;
    function checkMissingDirectives(parsedCsp) {
      return [
        ...checkMissingObjectSrcDirective(parsedCsp),
        ...checkMissingScriptSrcDirective(parsedCsp),
        ...checkMissingBaseUriDirective(parsedCsp)
      ];
    }
    exports.checkMissingDirectives = checkMissingDirectives;
    function checkScriptAllowlistBypass(parsedCsp) {
      const violations = [];
      parsedCsp.getEffectiveDirectives([csp_1.Directive.SCRIPT_SRC, csp_1.Directive.SCRIPT_SRC_ELEM]).forEach((effectiveScriptSrcDirective) => {
        const scriptSrcValues = parsedCsp.directives[effectiveScriptSrcDirective] || [];
        if (scriptSrcValues.includes(csp_1.Keyword.NONE)) {
          return;
        }
        for (const value of scriptSrcValues) {
          if (value === csp_1.Keyword.SELF) {
            violations.push(new finding_1.Finding(finding_1.Type.SCRIPT_ALLOWLIST_BYPASS, `'self' can be problematic if you host JSONP, AngularJS or user uploaded files.`, finding_1.Severity.MEDIUM_MAYBE, effectiveScriptSrcDirective, value));
            continue;
          }
          if (value.startsWith("'")) {
            continue;
          }
          if (csp.isUrlScheme(value) || value.indexOf(".") === -1) {
            continue;
          }
          const url = "//" + utils.getSchemeFreeUrl(value);
          const angularBypass = utils.matchWildcardUrls(url, angular.URLS);
          let jsonpBypass = utils.matchWildcardUrls(url, jsonp.URLS);
          if (jsonpBypass) {
            const evalRequired = jsonp.NEEDS_EVAL.includes(jsonpBypass.hostname);
            const evalPresent = scriptSrcValues.includes(csp_1.Keyword.UNSAFE_EVAL);
            if (evalRequired && !evalPresent) {
              jsonpBypass = null;
            }
          }
          if (jsonpBypass || angularBypass) {
            let bypassDomain = "";
            let bypassTxt = "";
            if (jsonpBypass) {
              bypassDomain = jsonpBypass.hostname;
              bypassTxt = " JSONP endpoints";
            }
            if (angularBypass) {
              bypassDomain = angularBypass.hostname;
              bypassTxt += bypassTxt.trim() === "" ? "" : " and";
              bypassTxt += " Angular libraries";
            }
            violations.push(new finding_1.Finding(finding_1.Type.SCRIPT_ALLOWLIST_BYPASS, bypassDomain + " is known to host" + bypassTxt + " which allow to bypass this CSP.", finding_1.Severity.HIGH, effectiveScriptSrcDirective, value));
          } else {
            violations.push(new finding_1.Finding(finding_1.Type.SCRIPT_ALLOWLIST_BYPASS, `No bypass found; make sure that this URL doesn't serve JSONP replies or Angular libraries.`, finding_1.Severity.MEDIUM_MAYBE, effectiveScriptSrcDirective, value));
          }
        }
      });
      return violations;
    }
    exports.checkScriptAllowlistBypass = checkScriptAllowlistBypass;
    function checkFlashObjectAllowlistBypass(parsedCsp) {
      const violations = [];
      const effectiveObjectSrcDirective = parsedCsp.getEffectiveDirective(csp_1.Directive.OBJECT_SRC);
      const objectSrcValues = parsedCsp.directives[effectiveObjectSrcDirective] || [];
      const pluginTypes = parsedCsp.directives[csp_1.Directive.PLUGIN_TYPES];
      if (pluginTypes && !pluginTypes.includes("application/x-shockwave-flash")) {
        return [];
      }
      for (const value of objectSrcValues) {
        if (value === csp_1.Keyword.NONE) {
          return [];
        }
        const url = "//" + utils.getSchemeFreeUrl(value);
        const flashBypass = utils.matchWildcardUrls(url, flash.URLS);
        if (flashBypass) {
          violations.push(new finding_1.Finding(finding_1.Type.OBJECT_ALLOWLIST_BYPASS, flashBypass.hostname + " is known to host Flash files which allow to bypass this CSP.", finding_1.Severity.HIGH, effectiveObjectSrcDirective, value));
        } else if (effectiveObjectSrcDirective === csp_1.Directive.OBJECT_SRC) {
          violations.push(new finding_1.Finding(finding_1.Type.OBJECT_ALLOWLIST_BYPASS, `Can you restrict object-src to 'none' only?`, finding_1.Severity.MEDIUM_MAYBE, effectiveObjectSrcDirective, value));
        }
      }
      return violations;
    }
    exports.checkFlashObjectAllowlistBypass = checkFlashObjectAllowlistBypass;
    function looksLikeIpAddress(maybeIp) {
      if (maybeIp.startsWith("[") && maybeIp.endsWith("]")) {
        return true;
      }
      if (/^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/.test(maybeIp)) {
        return true;
      }
      return false;
    }
    exports.looksLikeIpAddress = looksLikeIpAddress;
    function checkIpSource(parsedCsp) {
      const violations = [];
      const checkIp = (directive, directiveValues) => {
        for (const value of directiveValues) {
          const host = utils.getHostname(value);
          if (looksLikeIpAddress(host)) {
            if (host === "127.0.0.1") {
              violations.push(new finding_1.Finding(finding_1.Type.IP_SOURCE, directive + " directive allows localhost as source. Please make sure to remove this in production environments.", finding_1.Severity.INFO, directive, value));
            } else {
              violations.push(new finding_1.Finding(finding_1.Type.IP_SOURCE, directive + " directive has an IP-Address as source: " + host + " (will be ignored by browsers!). ", finding_1.Severity.INFO, directive, value));
            }
          }
        }
      };
      utils.applyCheckFunktionToDirectives(parsedCsp, checkIp);
      return violations;
    }
    exports.checkIpSource = checkIpSource;
    function checkDeprecatedDirective(parsedCsp) {
      const violations = [];
      if (csp_1.Directive.REFLECTED_XSS in parsedCsp.directives) {
        violations.push(new finding_1.Finding(finding_1.Type.DEPRECATED_DIRECTIVE, "reflected-xss is deprecated since CSP2. Please, use the X-XSS-Protection header instead.", finding_1.Severity.INFO, csp_1.Directive.REFLECTED_XSS));
      }
      if (csp_1.Directive.REFERRER in parsedCsp.directives) {
        violations.push(new finding_1.Finding(finding_1.Type.DEPRECATED_DIRECTIVE, "referrer is deprecated since CSP2. Please, use the Referrer-Policy header instead.", finding_1.Severity.INFO, csp_1.Directive.REFERRER));
      }
      if (csp_1.Directive.DISOWN_OPENER in parsedCsp.directives) {
        violations.push(new finding_1.Finding(finding_1.Type.DEPRECATED_DIRECTIVE, "disown-opener is deprecated since CSP3. Please, use the Cross Origin Opener Policy header instead.", finding_1.Severity.INFO, csp_1.Directive.DISOWN_OPENER));
      }
      if (csp_1.Directive.PREFETCH_SRC in parsedCsp.directives) {
        violations.push(new finding_1.Finding(finding_1.Type.DEPRECATED_DIRECTIVE, "prefetch-src is deprecated since CSP3. Be aware that this feature may cease to work at any time.", finding_1.Severity.INFO, csp_1.Directive.PREFETCH_SRC));
      }
      return violations;
    }
    exports.checkDeprecatedDirective = checkDeprecatedDirective;
    function checkNonceLength(parsedCsp) {
      const noncePattern = new RegExp("^'nonce-(.+)'$");
      const violations = [];
      utils.applyCheckFunktionToDirectives(parsedCsp, (directive, directiveValues) => {
        for (const value of directiveValues) {
          const match = value.match(noncePattern);
          if (!match) {
            continue;
          }
          const nonceValue = match[1];
          if (nonceValue.length < 8) {
            violations.push(new finding_1.Finding(finding_1.Type.NONCE_LENGTH, "Nonces should be at least 8 characters long.", finding_1.Severity.MEDIUM, directive, value));
          }
          if (!csp.isNonce(value, true)) {
            violations.push(new finding_1.Finding(finding_1.Type.NONCE_CHARSET, "Nonces should only use the base64 charset.", finding_1.Severity.INFO, directive, value));
          }
        }
      });
      return violations;
    }
    exports.checkNonceLength = checkNonceLength;
    function checkSrcHttp(parsedCsp) {
      const violations = [];
      utils.applyCheckFunktionToDirectives(parsedCsp, (directive, directiveValues) => {
        for (const value of directiveValues) {
          const description = directive === csp_1.Directive.REPORT_URI ? "Use HTTPS to send violation reports securely." : "Allow only resources downloaded over HTTPS.";
          if (value.startsWith("http://")) {
            violations.push(new finding_1.Finding(finding_1.Type.SRC_HTTP, description, finding_1.Severity.MEDIUM, directive, value));
          }
        }
      });
      return violations;
    }
    exports.checkSrcHttp = checkSrcHttp;
    function checkHasConfiguredReporting(parsedCsp) {
      const reportUriValues = parsedCsp.directives[csp_1.Directive.REPORT_URI] || [];
      if (reportUriValues.length > 0) {
        return [];
      }
      const reportToValues = parsedCsp.directives[csp_1.Directive.REPORT_TO] || [];
      if (reportToValues.length > 0) {
        return [new finding_1.Finding(finding_1.Type.REPORT_TO_ONLY, `This CSP policy only provides a reporting destination via the 'report-to' directive. This directive is only supported in Chromium-based browsers so it is recommended to also use a 'report-uri' directive.`, finding_1.Severity.INFO, csp_1.Directive.REPORT_TO)];
      }
      return [new finding_1.Finding(finding_1.Type.REPORTING_DESTINATION_MISSING, "This CSP policy does not configure a reporting destination. This makes it difficult to maintain the CSP policy over time and monitor for any breakages.", finding_1.Severity.INFO, csp_1.Directive.REPORT_URI)];
    }
    exports.checkHasConfiguredReporting = checkHasConfiguredReporting;
  }
});

// node_modules/csp_evaluator/dist/checks/strictcsp_checks.js
var require_strictcsp_checks = __commonJS({
  "node_modules/csp_evaluator/dist/checks/strictcsp_checks.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m[k];
      } });
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkRequiresTrustedTypesForScripts = exports.checkAllowlistFallback = exports.checkUnsafeInlineFallback = exports.checkStrictDynamicNotStandalone = exports.checkStrictDynamic = void 0;
    var csp = __importStar(require_csp());
    var csp_1 = require_csp();
    var finding_1 = require_finding();
    function checkStrictDynamic(parsedCsp) {
      const directiveName = parsedCsp.getEffectiveDirective(csp.Directive.SCRIPT_SRC);
      const values = parsedCsp.directives[directiveName] || [];
      const schemeOrHostPresent = values.some((v) => !v.startsWith("'"));
      if (schemeOrHostPresent && !values.includes(csp_1.Keyword.STRICT_DYNAMIC)) {
        return [new finding_1.Finding(finding_1.Type.STRICT_DYNAMIC, "Host allowlists can frequently be bypassed. Consider using 'strict-dynamic' in combination with CSP nonces or hashes.", finding_1.Severity.STRICT_CSP, directiveName)];
      }
      return [];
    }
    exports.checkStrictDynamic = checkStrictDynamic;
    function checkStrictDynamicNotStandalone(parsedCsp) {
      const directiveName = parsedCsp.getEffectiveDirective(csp.Directive.SCRIPT_SRC);
      const values = parsedCsp.directives[directiveName] || [];
      if (values.includes(csp_1.Keyword.STRICT_DYNAMIC) && (!parsedCsp.policyHasScriptNonces() && !parsedCsp.policyHasScriptHashes())) {
        return [new finding_1.Finding(finding_1.Type.STRICT_DYNAMIC_NOT_STANDALONE, "'strict-dynamic' without a CSP nonce/hash will block all scripts.", finding_1.Severity.INFO, directiveName)];
      }
      return [];
    }
    exports.checkStrictDynamicNotStandalone = checkStrictDynamicNotStandalone;
    function checkUnsafeInlineFallback(parsedCsp) {
      if (!parsedCsp.policyHasScriptNonces() && !parsedCsp.policyHasScriptHashes()) {
        return [];
      }
      const directiveName = parsedCsp.getEffectiveDirective(csp.Directive.SCRIPT_SRC);
      const values = parsedCsp.directives[directiveName] || [];
      if (!values.includes(csp_1.Keyword.UNSAFE_INLINE)) {
        return [new finding_1.Finding(finding_1.Type.UNSAFE_INLINE_FALLBACK, "Consider adding 'unsafe-inline' (ignored by browsers supporting nonces/hashes) to be backward compatible with older browsers.", finding_1.Severity.STRICT_CSP, directiveName)];
      }
      return [];
    }
    exports.checkUnsafeInlineFallback = checkUnsafeInlineFallback;
    function checkAllowlistFallback(parsedCsp) {
      const directiveName = parsedCsp.getEffectiveDirective(csp.Directive.SCRIPT_SRC);
      const values = parsedCsp.directives[directiveName] || [];
      if (!values.includes(csp_1.Keyword.STRICT_DYNAMIC)) {
        return [];
      }
      if (!values.some((v) => ["http:", "https:", "*"].includes(v) || v.includes("."))) {
        return [new finding_1.Finding(finding_1.Type.ALLOWLIST_FALLBACK, "Consider adding https: and http: url schemes (ignored by browsers supporting 'strict-dynamic') to be backward compatible with older browsers.", finding_1.Severity.STRICT_CSP, directiveName)];
      }
      return [];
    }
    exports.checkAllowlistFallback = checkAllowlistFallback;
    function checkRequiresTrustedTypesForScripts(parsedCsp) {
      const directiveName = parsedCsp.getEffectiveDirective(csp.Directive.REQUIRE_TRUSTED_TYPES_FOR);
      const values = parsedCsp.directives[directiveName] || [];
      if (!values.includes(csp.TrustedTypesSink.SCRIPT)) {
        return [new finding_1.Finding(finding_1.Type.REQUIRE_TRUSTED_TYPES_FOR_SCRIPTS, `Consider requiring Trusted Types for scripts to lock down DOM XSS injection sinks. You can do this by adding "require-trusted-types-for 'script'" to your policy.`, finding_1.Severity.INFO, csp.Directive.REQUIRE_TRUSTED_TYPES_FOR)];
      }
      return [];
    }
    exports.checkRequiresTrustedTypesForScripts = checkRequiresTrustedTypesForScripts;
  }
});

// node_modules/csp_evaluator/dist/evaluator.js
var require_evaluator = __commonJS({
  "node_modules/csp_evaluator/dist/evaluator.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m[k];
      } });
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.STRICTCSP_CHECKS = exports.DEFAULT_CHECKS = exports.CspEvaluator = void 0;
    var parserChecks = __importStar(require_parser_checks());
    var securityChecks = __importStar(require_security_checks());
    var strictcspChecks = __importStar(require_strictcsp_checks());
    var csp = __importStar(require_csp());
    var CspEvaluator2 = class {
      constructor(parsedCsp, cspVersion, findings) {
        this.findings = [];
        this.version = cspVersion || csp.Version.CSP3;
        this.csp = parsedCsp;
        this.findings = findings || [];
      }
      evaluate(parsedCspChecks, effectiveCspChecks) {
        this.findings = [];
        const checks = effectiveCspChecks || exports.DEFAULT_CHECKS;
        const effectiveCsp = this.csp.getEffectiveCsp(this.version, this.findings);
        if (parsedCspChecks) {
          for (const check2 of parsedCspChecks) {
            this.findings = this.findings.concat(check2(this.csp));
          }
        }
        for (const check2 of checks) {
          this.findings = this.findings.concat(check2(effectiveCsp));
        }
        return this.findings;
      }
    };
    exports.CspEvaluator = CspEvaluator2;
    exports.DEFAULT_CHECKS = [
      securityChecks.checkScriptUnsafeInline,
      securityChecks.checkScriptUnsafeEval,
      securityChecks.checkPlainUrlSchemes,
      securityChecks.checkWildcards,
      securityChecks.checkMissingDirectives,
      securityChecks.checkScriptAllowlistBypass,
      securityChecks.checkFlashObjectAllowlistBypass,
      securityChecks.checkIpSource,
      securityChecks.checkNonceLength,
      securityChecks.checkSrcHttp,
      securityChecks.checkDeprecatedDirective,
      parserChecks.checkUnknownDirective,
      parserChecks.checkMissingSemicolon,
      parserChecks.checkInvalidKeyword
    ];
    exports.STRICTCSP_CHECKS = [
      strictcspChecks.checkStrictDynamic,
      strictcspChecks.checkStrictDynamicNotStandalone,
      strictcspChecks.checkUnsafeInlineFallback,
      strictcspChecks.checkAllowlistFallback,
      strictcspChecks.checkRequiresTrustedTypesForScripts
    ];
  }
});

// node_modules/csp_evaluator/dist/parser.js
var require_parser = __commonJS({
  "node_modules/csp_evaluator/dist/parser.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m[k];
      } });
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TEST_ONLY = exports.CspParser = void 0;
    var csp = __importStar(require_csp());
    var CspParser2 = class {
      constructor(unparsedCsp) {
        this.csp = new csp.Csp();
        this.parse(unparsedCsp);
      }
      parse(unparsedCsp) {
        this.csp = new csp.Csp();
        const directiveTokens = unparsedCsp.split(";");
        for (let i = 0; i < directiveTokens.length; i++) {
          const directiveToken = directiveTokens[i].trim();
          const directiveParts = directiveToken.match(/\S+/g);
          if (Array.isArray(directiveParts)) {
            const directiveName = directiveParts[0].toLowerCase();
            if (directiveName in this.csp.directives) {
              continue;
            }
            if (!csp.isDirective(directiveName)) {
            }
            const directiveValues = [];
            for (let directiveValue, j = 1; directiveValue = directiveParts[j]; j++) {
              directiveValue = normalizeDirectiveValue(directiveValue);
              if (!directiveValues.includes(directiveValue)) {
                directiveValues.push(directiveValue);
              }
            }
            this.csp.directives[directiveName] = directiveValues;
          }
        }
        return this.csp;
      }
    };
    exports.CspParser = CspParser2;
    function normalizeDirectiveValue(directiveValue) {
      directiveValue = directiveValue.trim();
      const directiveValueLower = directiveValue.toLowerCase();
      if (csp.isKeyword(directiveValueLower) || csp.isUrlScheme(directiveValue)) {
        return directiveValueLower;
      }
      return directiveValue;
    }
    exports.TEST_ONLY = { normalizeDirectiveValue };
  }
});

// src/evaluate.js
var import_evaluator = __toESM(require_evaluator(), 1);
var import_parser = __toESM(require_parser(), 1);
var import_finding = __toESM(require_finding(), 1);
var STRICT_MODE = 4;
var LEVELS = {
  [import_finding.Severity.HIGH]: "high",
  [import_finding.Severity.SYNTAX]: "syntax",
  [import_finding.Severity.MEDIUM]: "medium",
  [import_finding.Severity.HIGH_MAYBE]: "high-maybe",
  [import_finding.Severity.STRICT_CSP]: "strict",
  [import_finding.Severity.MEDIUM_MAYBE]: "medium-maybe",
  [import_finding.Severity.INFO]: "info",
  [import_finding.Severity.NONE]: "ok"
};
var IGNORED = "ignored";
var worst = (findings) => findings.reduce((s, f) => Math.min(s, f.severity), import_finding.Severity.NONE);
var toMessage = (f) => ({ severity: f.severity, text: f.description });
function evaluatePolicy(text, mode = STRICT_MODE) {
  const version = Math.min(mode, 3);
  const parsed = new import_parser.CspParser(text).csp;
  const effective = parsed.getEffectiveCsp(version);
  const findings = new import_evaluator.CspEvaluator(parsed, version).evaluate(mode === STRICT_MODE ? import_evaluator.STRICTCSP_CHECKS : [], import_evaluator.DEFAULT_CHECKS).filter((f, i, all) => all.findIndex((other) => other.equals(f)) === i);
  const names = Object.keys(parsed.directives);
  const missing = [...new Set(findings.map((f) => f.directive))].filter((d) => !names.includes(d));
  const directives = [...names, ...missing].map((name) => {
    const own = findings.filter((f) => f.directive === name);
    const kept = effective.directives[name];
    const values = (parsed.directives[name] ?? []).map((value) => {
      const hits = own.filter((f) => f.value === value);
      return {
        value,
        severity: worst(hits),
        ignored: !kept?.includes(value),
        messages: hits.map(toMessage)
      };
    });
    return {
      name,
      missing: !names.includes(name),
      ignored: names.includes(name) && !kept,
      severity: worst(own),
      messages: own.filter((f) => !f.value).map(toMessage),
      values
    };
  });
  const counts = {};
  for (const f of findings) counts[f.severity] = (counts[f.severity] ?? 0) + 1;
  return { directives, counts, severity: worst(findings) };
}

// src/messages.js
var RULES = [
  [/^unsafe-inline is ignored if a nonce or a hash is present/, () => "已有 nonce 或 hash，因此 'unsafe-inline' 會被忽略（CSP2 以上）。"],
  [/^Because of strict-dynamic this entry is ignored/, () => "因為使用了 'strict-dynamic'，此項目在 CSP3 以上會被忽略。"],
  [/^'unsafe-inline' allows/, () => "'unsafe-inline' 允許執行不安全的頁內腳本與事件處理器。"],
  [/^'unsafe-hashes', while safer/, () => "'unsafe-hashes' 雖比 'unsafe-inline' 安全，但只要雜湊值列在 CSP 中，仍可執行頁內腳本與事件處理器。可以的話請改寫，不要使用頁內腳本。"],
  [/^'unsafe-eval' allows/, () => "'unsafe-eval' 允許執行被注入 eval() 等 DOM API 的程式碼。"],
  [/^(\S+) URI in (\S+) allows the execution/, (m) => `${m[2]} 中的 ${m[1]} URI 允許執行不安全的腳本。`],
  [/^(\S+) should not allow '\*' as source/, (m) => `${m[1]} 不應允許 '*' 作為來源。`],
  [/^Missing object-src/, () => "缺少 object-src，攻擊者可注入能執行 JavaScript 的外掛。能否設為 'none'？"],
  [/^script-src directive is missing/, () => "缺少 script-src 指示詞。"],
  [/^Missing base-uri/, () => "缺少 base-uri，攻擊者可注入 base 標籤，把所有相對（腳本）網址導向自己控制的網域。能否設為 'none' 或 'self'？"],
  [/^'self' can be problematic/, () => "若網站上有 JSONP、AngularJS 或使用者上傳的檔案，'self' 可能有問題。"],
  [/^(\S+) is known to host( JSONP endpoints)?( and)?( Angular libraries)? which allow/, (m) => `已知 ${m[1]} 提供${[m[2] && " JSONP 端點", m[4] && " Angular 函式庫"].filter(Boolean).join("與")}，可用來繞過此 CSP。`],
  [/^No bypass found/, () => "未發現已知的繞過方式；請確認此網址不提供 JSONP 回應或 Angular 函式庫。"],
  [/^(\S+) is known to host Flash/, (m) => `已知 ${m[1]} 存有可用來繞過此 CSP 的 Flash 檔案。`],
  [/^Can you restrict object-src/, () => "能否將 object-src 限制為只有 'none'？"],
  [/^(\S+) directive allows localhost/, (m) => `${m[1]} 允許 localhost 作為來源，正式環境請務必移除。`],
  [/^(\S+) directive has an IP-Address as source: (\S+)/, (m) => `${m[1]} 使用 IP 位址作為來源：${m[2]}（瀏覽器會忽略）。`],
  [/^reflected-xss is deprecated/, () => "reflected-xss 自 CSP2 起已淘汰，請改用 X-XSS-Protection 標頭。"],
  [/^referrer is deprecated/, () => "referrer 自 CSP2 起已淘汰，請改用 Referrer-Policy 標頭。"],
  [/^disown-opener is deprecated/, () => "disown-opener 自 CSP3 起已淘汰，請改用 Cross-Origin-Opener-Policy 標頭。"],
  [/^prefetch-src is deprecated/, () => "prefetch-src 自 CSP3 起已淘汰，隨時可能失效。"],
  [/^Nonces should be at least/, () => "nonce 長度至少應為 8 個字元。"],
  [/^Nonces should only use/, () => "nonce 只應使用 base64 字元集。"],
  [/^Use HTTPS to send/, () => "請使用 HTTPS 傳送違規報告。"],
  [/^Allow only resources downloaded over HTTPS/, () => "請只允許透過 HTTPS 下載的資源。"],
  [/^Host allowlists can frequently/, () => "主機白名單經常可被繞過，建議改用 'strict-dynamic' 搭配 nonce 或 hash。"],
  [/^'strict-dynamic' without/, () => "只有 'strict-dynamic' 而沒有 nonce 或 hash，會封鎖所有腳本。"],
  [/^Consider adding 'unsafe-inline'/, () => "建議加上 'unsafe-inline' 以相容舊版瀏覽器（支援 nonce/hash 的瀏覽器會忽略它）。"],
  [/^Consider adding https: and http:/, () => "建議加上 https: 與 http: 以相容舊版瀏覽器（支援 'strict-dynamic' 的瀏覽器會忽略它們）。"],
  [/^Consider requiring Trusted Types/, () => "建議強制使用 Trusted Types 以防堵 DOM XSS 注入點：在政策中加入 require-trusted-types-for 'script'。"],
  [/^CSP directives don't end with a colon/, () => "CSP 指示詞結尾不應有冒號。"],
  [/^Directive "(.+)" is not a known/, (m) => `「${m[1]}」不是已知的 CSP 指示詞。`],
  [/^Did you forget the semicolon\? "(.+)" seems/, (m) => `是否漏了分號？「${m[1]}」看起來是指示詞，而不是值。`],
  [/^Did you forget to surround "(.+)" with/, (m) => `是否忘了用單引號包住「${m[1]}」？`],
  [/^(.+) seems to be an invalid CSP keyword/, (m) => `${m[1]} 似乎是無效的 CSP 關鍵字。`]
];
function translate(description) {
  for (const [pattern, render] of RULES) {
    const match = description.match(pattern);
    if (match) return render(match);
  }
  return description;
}

// src/i18n.js
var plural = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;
var STRINGS = {
  zh: {
    title: "CSP 檢測器",
    openTab: "在分頁中開啟",
    language: "語言",
    autoLanguage: "自動（系統語言）",
    policies: "偵測到的政策",
    sampleBad: "不安全範例",
    sampleGood: "安全範例",
    placeholder: "貼上 CSP，或以 http://、https:// 開頭的網址",
    version: "CSP 版本",
    mode4: "CSP 3（nonce 與向下相容檢查）",
    check: "檢查 CSP",
    copy: "複製報告",
    copied: "已複製",
    expandAll: "全部展開",
    collapseAll: "全部收合",
    reload: "重新載入頁面",
    header: "HTTP 標頭",
    reportOnly: "（Report-Only）",
    missing: "（缺少）",
    noValue: "（沒有值）",
    separator: "、",
    noFindings: "沒有發現問題",
    reportTitle: (mode) => `CSP 檢測報告（${mode}）`,
    levels: {
      high: "高風險",
      syntax: "語法錯誤",
      medium: "中風險",
      "high-maybe": "可能高風險",
      strict: "強化建議",
      "medium-maybe": "可能中風險",
      info: "資訊",
      ok: "通過",
      ignored: "此版本忽略"
    },
    multiple: "此頁有多條政策同時生效，資源必須通過每一條才會載入；以下逐條分析。",
    onlyReportOnly: "只有 Report-Only 政策：只回報違規，不會實際阻擋。",
    fetching: "正在讀取網址…",
    urlNoCsp: (status) => `此網址沒有設定 CSP（HTTP ${status}）。`,
    urlFailed: (message) => `無法讀取此網址：${message}`,
    tabClosed: "原本的分頁已關閉，仍可貼上 CSP 或網址來檢查。",
    unsupported: "此頁面無法讀取 CSP，可改為貼上 CSP 或網址。",
    needsReload: "尚未取得此頁的 HTTP 標頭，重新載入頁面後即可分析。",
    reloading: "正在重新載入…",
    noCsp: "此頁面沒有設定 CSP，無法藉此減輕 XSS 攻擊。",
    badgeNone: "無",
    tipNone: "CSP 檢測器：此頁面沒有 CSP",
    tipReportOnly: "CSP 檢測器：只有 Report-Only 政策，不會實際阻擋",
    tipHigh: (n) => `CSP 檢測器：${n} 個高風險項目`,
    tipOk: "CSP 檢測器：沒有高風險項目"
  },
  en: {
    title: "CSP Checker",
    openTab: "Open in tab",
    language: "Language",
    autoLanguage: "Auto (system)",
    policies: "Detected policies",
    sampleBad: "Unsafe sample",
    sampleGood: "Safe sample",
    placeholder: "Paste a CSP, or a URL starting with http:// or https://",
    version: "CSP version",
    mode4: "CSP 3 (nonce + backward compatibility checks)",
    check: "Check CSP",
    copy: "Copy report",
    copied: "Copied",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    reload: "Reload page",
    header: "HTTP header",
    reportOnly: " (Report-Only)",
    missing: " (missing)",
    noValue: "(no values)",
    separator: ", ",
    noFindings: "No issues found",
    reportTitle: (mode) => `CSP report: ${mode}`,
    levels: {
      high: "High",
      syntax: "Syntax error",
      medium: "Medium",
      "high-maybe": "Possible high",
      strict: "Hardening",
      "medium-maybe": "Possible medium",
      info: "Info",
      ok: "OK",
      ignored: "Ignored"
    },
    multiple: "This page enforces several policies, and a resource must pass all of them to load. Each one is evaluated separately.",
    onlyReportOnly: "Report-Only policies only: violations are reported but nothing is blocked.",
    fetching: "Fetching URL…",
    urlNoCsp: (status) => `This URL does not set a CSP (HTTP ${status}).`,
    urlFailed: (message) => `Could not fetch this URL: ${message}`,
    tabClosed: "The original tab is closed. You can still paste a CSP or a URL to check.",
    unsupported: "The CSP of this page cannot be read. Paste a CSP or a URL instead.",
    needsReload: "The HTTP headers of this page have not been captured yet. Reload the page to analyze it.",
    reloading: "Reloading…",
    noCsp: "This page does not set a CSP, so it has no CSP protection against XSS.",
    badgeNone: "–",
    tipNone: "CSP Checker: this page has no CSP",
    tipReportOnly: "CSP Checker: Report-Only policies only, nothing is blocked",
    tipHigh: (n) => `CSP Checker: ${plural(n, "high severity finding")}`,
    tipOk: "CSP Checker: no high severity findings"
  }
};
function resolveLanguage(preference, uiLanguage) {
  if (Object.hasOwn(STRINGS, preference)) return preference;
  return /^zh\b/i.test(uiLanguage) ? "zh" : "en";
}
async function getPreference() {
  const { language = "auto" } = await chrome.storage.local.get("language");
  return language;
}
var findingText = (description, lang2) => lang2 === "zh" ? translate(description) : description.trim();

// src/policies.js
var HEADERS = {
  "content-security-policy": false,
  "content-security-policy-report-only": true
};
var split = (value) => value.split(",").map((s) => s.trim()).filter(Boolean);
function policiesFromHeaders(headers) {
  return headers.flatMap(({ name, value }) => {
    const reportOnly = HEADERS[name.toLowerCase()];
    if (reportOnly === void 0 || !value) return [];
    return split(value).map((text) => ({ source: "header", reportOnly, text }));
  });
}
var policiesFromMeta = (contents) => contents.flatMap(split).map((text) => ({ source: "meta", reportOnly: false, text }));
function metaContents(doc) {
  return [...doc.querySelectorAll('head meta[http-equiv="content-security-policy" i]')].map((m) => m.getAttribute("content") ?? "");
}
async function readTabMeta(tabId) {
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId },
      // 會被序列化後注入頁面，不能引用外部變數。
      func: () => [...document.querySelectorAll('head meta[http-equiv="content-security-policy" i]')].map((m) => m.getAttribute("content") ?? "")
    });
    return policiesFromMeta(result ?? []);
  } catch {
    return [];
  }
}
var stripHeaderName = (text) => text.replace(/^\s*content-security-policy(-report-only)?\s*:\s*/i, "");
var prettify = (text) => text.split(";").map((s) => s.trim().replace(/\s+/g, " ")).filter(Boolean).map((s) => `${s};`).join("\n");

// src/popup.js
var SAMPLE_BAD = `script-src 'unsafe-inline' 'unsafe-eval' 'self' data: https://www.google.com http://www.google-analytics.com/gtm/js https://*.gstatic.com/feedback/ https://ajax.googleapis.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.google.com;
default-src 'self' * 127.0.0.1 https://[2a00:79e0:1b:2:b466:5fd9:dc72:f00e]/foobar;
img-src https: data:;
child-src data:;
foobar-src 'foobar';
report-uri http://csp.example.com;`;
var SAMPLE_GOOD = `script-src 'strict-dynamic' 'nonce-rAnd0m123' 'unsafe-inline' http: https:;
object-src 'none';
base-uri 'none';
require-trusted-types-for 'script';
report-uri https://csp.example.com;`;
var $ = (id) => document.getElementById(id);
var input = $("input");
var tab;
var lastResult;
var awaitingReload = false;
var lang;
var t;
var notice;
var shownPolicies = [];
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== void 0) node.textContent = text;
  return node;
}
function notify(render, canReload = false) {
  notice = render;
  const text = render?.(t) ?? "";
  $("notice").hidden = !text;
  $("notice").firstElementChild.textContent = text;
  $("reload").hidden = !canReload;
}
var levelOf = (item) => item.ignored && item.severity === import_finding.Severity.NONE ? IGNORED : LEVELS[item.severity];
function levelTag(item) {
  const level = levelOf(item);
  return el("span", `level ${level === IGNORED ? "is-ignored" : level}`, t.levels[level]);
}
function messageNodes(item) {
  return item.messages.map((m) => {
    const node = el("p", "message", findingText(m.text, lang));
    if (lang !== "en") node.title = m.text;
    return node;
  });
}
function renderDirective(directive) {
  const details = el("details");
  const summary = el("summary", directive.ignored ? "ignored" : "");
  const name = el("span", "name", directive.name);
  if (directive.missing) name.append(el("span", "missing", t.missing));
  summary.append(levelTag(directive), name, ...messageNodes(directive));
  details.append(summary);
  const body = el("div");
  for (const value of directive.values) {
    const row = el("div", value.ignored ? "value ignored" : "value");
    row.append(levelTag(value), el("code", "", value.value), ...messageNodes(value));
    body.append(row);
  }
  if (!directive.values.length && !directive.missing) body.append(el("div", "missing", t.noValue));
  details.append(body);
  details.open = directive.severity < import_finding.Severity.INFO;
  return details;
}
function summarize({ counts }) {
  const parts = Object.entries(LEVELS).filter(([severity]) => Number(severity) !== import_finding.Severity.NONE && counts[severity]).map(([severity, level]) => `${t.levels[level]} ${counts[severity]}`);
  return parts.length ? parts.join(t.separator) : t.noFindings;
}
function evaluateInput() {
  const text = stripHeaderName(input.value);
  $("results").hidden = !text.trim();
  if (!text.trim()) return;
  lastResult = evaluatePolicy(text, Number($("mode").value));
  renderResults();
}
function renderResults() {
  $("summary").textContent = summarize(lastResult);
  $("list").replaceChildren(...lastResult.directives.map(renderDirective));
  updateToggle();
}
var allDetails = () => [...document.querySelectorAll("#list details")];
function updateToggle() {
  $("toggle").textContent = allDetails().every((d) => d.open) ? t.collapseAll : t.expandAll;
}
function selectPolicy(button, policy) {
  for (const b of $("policies").children) b.setAttribute("aria-pressed", String(b === button));
  input.value = prettify(policy.text);
  evaluateInput();
}
function clearSelection() {
  for (const b of $("policies").children) b.setAttribute("aria-pressed", "false");
}
function labelPolicies() {
  [...$("policies").children].forEach((button, i) => {
    const { source, reportOnly } = shownPolicies[i];
    button.textContent = `${i + 1}. ${source === "meta" ? "<meta>" : t.header}${reportOnly ? t.reportOnly : ""}`;
  });
}
function showPolicies(policies) {
  shownPolicies = policies;
  const buttons = policies.map((policy) => {
    const button = el("button");
    button.type = "button";
    button.addEventListener("click", () => selectPolicy(button, policy));
    return button;
  });
  $("policies").replaceChildren(...buttons);
  labelPolicies();
  if (!policies.length) {
    input.value = "";
    evaluateInput();
    return;
  }
  const first = Math.max(0, policies.findIndex((p) => !p.reportOnly));
  selectPolicy(buttons[first], policies[first]);
  const notes = [];
  if (policies.filter((p) => !p.reportOnly).length > 1) notes.push("multiple");
  if (policies.every((p) => p.reportOnly)) notes.push("onlyReportOnly");
  notify((s) => notes.map((key) => s[key]).join(" "));
}
async function loadFromUrl(url) {
  notify((s) => s.fetching);
  try {
    const response = await fetch(url, { credentials: "omit", cache: "no-store" });
    const headers = [...response.headers].map(([name, value]) => ({ name, value }));
    const doc = new DOMParser().parseFromString(await response.text(), "text/html");
    const policies = [...policiesFromHeaders(headers), ...policiesFromMeta(metaContents(doc))];
    $("page-url").textContent = response.url;
    if (policies.length) {
      showPolicies(policies);
    } else {
      $("policies").replaceChildren();
      $("results").hidden = true;
      notify((s) => s.urlNoCsp(response.status));
    }
  } catch (error) {
    $("results").hidden = true;
    notify((s) => s.urlFailed(error.message));
  }
}
async function check() {
  const text = input.value.trim();
  if (/^https?:\/\/\S+$/i.test(text)) await loadFromUrl(text);
  else evaluateInput();
}
async function loadFromTab() {
  const tabId = Number(new URLSearchParams(location.search).get("tab"));
  document.body.classList.toggle("full", Boolean(tabId));
  try {
    tab = tabId ? await chrome.tabs.get(tabId) : (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
  } catch {
    return notify((s) => s.tabClosed);
  }
  if (!/^https?:/.test(tab?.url ?? "")) {
    return notify((s) => s.unsupported);
  }
  $("page-url").textContent = tab.url;
  const key = `page:${tab.id}`;
  const page = (await chrome.storage.session.get(key))[key];
  const meta = await readTabMeta(tab.id);
  if (!page || new URL(page.url).origin !== new URL(tab.url).origin) {
    showPolicies(meta);
    return notify((s) => s.needsReload, true);
  }
  const policies = [...page.policies, ...meta];
  showPolicies(policies);
  if (!policies.length) notify((s) => s.noCsp);
}
function reportText() {
  const lines = [t.reportTitle($("mode").selectedOptions[0].text), summarize(lastResult)];
  for (const d of lastResult.directives) {
    lines.push("", `[${t.levels[levelOf(d)]}] ${d.name}${d.missing ? t.missing : ""}`);
    for (const m of d.messages) lines.push(`  ${findingText(m.text, lang)}`);
    for (const v of d.values) {
      lines.push(`  - [${t.levels[levelOf(v)]}] ${v.value}`);
      for (const m of v.messages) lines.push(`      ${findingText(m.text, lang)}`);
    }
  }
  return lines.join("\n");
}
function useSample(text) {
  clearSelection();
  notify();
  input.value = text;
  evaluateInput();
}
$("check").addEventListener("click", check);
$("mode").addEventListener("change", evaluateIfPolicy);
function evaluateIfPolicy() {
  if (!/^\s*https?:\/\//i.test(input.value)) evaluateInput();
}
input.addEventListener("input", clearSelection);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) check();
});
$("sample-bad").addEventListener("click", () => useSample(SAMPLE_BAD));
$("sample-good").addEventListener("click", () => useSample(SAMPLE_GOOD));
$("toggle").addEventListener("click", () => {
  const open = !allDetails().every((d) => d.open);
  for (const d of allDetails()) d.open = open;
  updateToggle();
});
$("list").addEventListener("toggle", updateToggle, true);
$("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText(reportText());
  $("copy").textContent = t.copied;
  setTimeout(() => {
    $("copy").textContent = t.copy;
  }, 1500);
});
$("open-tab").addEventListener("click", () => {
  chrome.tabs.create({ url: `popup.html?tab=${tab?.id ?? ""}` });
});
$("reload").addEventListener("click", async () => {
  awaitingReload = true;
  notify((s) => s.reloading);
  await chrome.tabs.reload(tab.id);
});
chrome.storage.session.onChanged.addListener((changes) => {
  if (awaitingReload && changes[`page:${tab.id}`]?.newValue) {
    awaitingReload = false;
    loadFromTab();
  }
});
chrome.tabs.onUpdated.addListener((id, info) => {
  if (awaitingReload && id === tab.id && info.status === "complete") loadFromTab();
});
function applyLanguage(preference) {
  lang = resolveLanguage(preference, chrome.i18n.getUILanguage());
  t = STRINGS[lang];
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.title = t.title;
  $("language").value = preference;
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t[node.dataset.i18n];
  for (const attr of ["aria-label", "placeholder"]) {
    for (const node of document.querySelectorAll(`[data-i18n-${attr}]`)) {
      node.setAttribute(attr, t[node.getAttribute(`data-i18n-${attr}`)]);
    }
  }
}
$("language").addEventListener("change", async () => {
  const preference = $("language").value;
  applyLanguage(preference);
  labelPolicies();
  notify(notice, !$("reload").hidden);
  if (!$("results").hidden) {
    const open = allDetails().map((d) => d.open);
    renderResults();
    allDetails().forEach((d, i) => {
      d.open = open[i];
    });
    updateToggle();
  }
  await chrome.storage.local.set({ language: preference });
});
applyLanguage(await getPreference());
loadFromTab();

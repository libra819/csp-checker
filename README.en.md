[中文](README.md)

# CSP Checker

Checks the Content Security Policy of the current page with the same rules as [CSP Evaluator](https://csp-evaluator.withgoogle.com/), using Google's open source [`csp_evaluator`](https://github.com/google/csp-evaluator) (Apache 2.0). This is not an official Google product.

## Install (Chrome / Edge 123 or later)

1. Open `chrome://extensions` (`edge://extensions` in Edge)
2. Turn on Developer mode
3. Click "Load unpacked" and choose the `extension` folder of this project

Tabs that were already open need to be reloaded once.

## Badge

| Badge | Meaning |
| --- | --- |
| Red number | High severity findings (with several policies, the one with the fewest) |
| Green ✓ | No high severity findings |
| RO | Report-Only policies only |
| – (無 in Chinese) | No CSP |

## Language

Chinese and English. By default it follows the browser's interface language, which is normally the system language; anything other than Chinese shows English. You can switch in the top right corner of the popup. The name on the extensions page always follows the browser.

## Permissions and privacy

Access to all sites is needed to read the response headers and `<meta>` CSP of pages. Analysis runs locally. Results stay in memory and are cleared when the browser closes; only the language setting is saved. The extension makes a request of its own only when you enter a URL and click "Check CSP", and it sends no cookies.

## Development

```
npm install
npm test
npm run build
```

Source is in `src/`, build output in `extension/`.

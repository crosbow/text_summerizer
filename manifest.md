```JSON
{
// The manifest version your extension uses.
// Chrome currently requires version 3 for new extensions.
"manifest_version": 3,

// The name of your extension shown in Chrome extensions list.
"name": "AI Article Summarizer",

// The version number of your extension.
// Update this when you make major changes or publish updates.
"version": "1.0",

// Permissions allow your extension to use certain Chrome APIs.
// - scripting: lets you inject JavaScript/CSS into web pages.
// - activeTab: allows access to the currently active tab.
// - storage: allows saving and retrieving data (like user settings).
"permissions": ["scripting", "activeTab", "storage"],

// Controls the extension’s popup and icon behavior (the top-right Chrome icon).
"action": {
// The HTML file that loads when the user clicks the extension icon.
"default_popup": "index.html",

    // The icons for different display sizes in Chrome (toolbar, menu, etc.).
    "default_icon": {
      "16": "icon16.png",
      "48": "icon48.png",
      "128": "icon128.png"
    }

},

// Defines JavaScript files that will automatically run on specific web pages.
// - matches: specifies which pages to inject into ("<all_urls>" means every page).
// - js: lists the JavaScript files to be injected.
"content_scripts": [
{
"matches": ["<all_urls>"],
"js": ["content.js"]
}
],

// Background scripts run independently of web pages.
// They handle tasks like listening for events or API calls.
// In Manifest V3, this must be a "service_worker".
"background": {
"service_worker": "background.js"
},

// Optional: a settings page users can open from Chrome’s extension settings.
"options_page": "option.html",

// Specifies which sites your extension is allowed to interact with.
// "<all_urls>" means every website.
"host_permissions": ["<all_urls>"]
}
```

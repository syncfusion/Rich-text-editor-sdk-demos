"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.richtexteditoruiCategory = exports.richtexteditoruiRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var basic_editing_functional_1 = require("./basic-editing-functional");
var full_featured_editing_functional_1 = require("./full-featured-editing-functional");
var inline_editing_functional_1 = require("./inline-editing-functional");
var toolbar_functional_1 = require("./toolbar-functional");
var slash_commands_1 = require("./slash-commands");
var properties_functional_1 = require("./properties-functional");
var methods_functional_1 = require("./methods-functional");
var events_functional_1 = require("./events-functional");
var email_composer_functional_1 = require("./email-composer-functional");
var forum_discussion_functional_1 = require("./forum-discussion-functional");
var html_preview_functional_1 = require("./html-preview-functional");
var editing_in_dialog_functional_1 = require("./editing-in-dialog-functional");
var chat_ui_functional_1 = require("./chat-ui-functional");
var tab_functional_1 = require("./tab-functional");
exports.richtexteditoruiRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/basic-editing', Component: basic_editing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/full-featured-editing', Component: full_featured_editing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/inline-editing', Component: inline_editing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/toolbar', Component: toolbar_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/slash-commands', Component: slash_commands_1.SlashCommandSample }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/properties', Component: properties_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/methods', Component: methods_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/events', Component: events_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/email-composer', Component: email_composer_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/forum-discussion', Component: forum_discussion_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/html-preview', Component: html_preview_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/editing-in-dialog', Component: editing_in_dialog_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/chat-ui', Component: chat_ui_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/rich-text-editor-ui/tab', Component: tab_functional_1.default })));
exports.richtexteditoruiCategory = { "basic-editing": { "name": "Basic Editing", "category": "Editor" }, "full-featured-editing": { "name": "Full-Featured Editing", "category": "Editor" }, "inline-editing": { "name": "Inline Editing", "category": "Editor" }, "toolbar": { "name": "Toolbar", "category": "Features" }, "slash-commands": { "name": "Slash Commands", "category": "Features" }, "properties": { "name": "Properties", "category": "API" }, "methods": { "name": "Methods", "category": "API" }, "events": { "name": "Events", "category": "API" }, "email-composer": { "name": "Email Composer", "category": "Use Cases" }, "forum-discussion": { "name": "Forum Post Editor", "category": "Use Cases" }, "html-preview": { "name": "HTML Preview", "category": "Use Cases" }, "editing-in-dialog": { "name": "Editor in Dialog", "category": "Integration" }, "chat-ui": { "name": "Chat UI", "category": "Integration" }, "tab": { "name": "Tab", "category": "Integration" }, "defaultSample": "rich-text-editor-ui/basic-editing" };

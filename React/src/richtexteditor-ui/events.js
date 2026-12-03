"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Events = void 0;
var React = require("react");
require("./events.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
var Events = /** @class */ (function (_super) {
    __extends(Events, _super);
    function Events() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.rteObj = null;
        _this.setRteObj = function (obj) {
            _this.rteObj = obj;
        };
        _this.appendElement = function (html) {
            if (typeof document === 'undefined') {
                return;
            }
            var log = document.getElementById('EventLog');
            if (!log) {
                return;
            }
            var span = document.createElement('span');
            span.innerHTML = html;
            log.insertBefore(span, log.firstChild);
        };
        _this.onCreated = function () {
            _this.appendElement('Rich Text Editor UI <b>create</b> event called<hr>');
        };
        _this.onDestroyed = function () {
            _this.appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>');
        };
        _this.onFocus = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>focus</b> event called<hr>');
        };
        _this.onBlur = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>blur</b> event called<hr>');
        };
        _this.onActionBegin = function (args) {
            _this.appendElement('<b>' + (args.action || '') + '</b> action is called<hr>');
        };
        _this.onActionComplete = function (args) {
            _this.appendElement('<b>' + (args.action || '') + '</b> action is completed<hr>');
        };
        _this.onChange = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>change</b> event called<hr>');
        };
        _this.onItemClick = function (args) {
            var _a;
            _this.appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + (((_a = args.item) === null || _a === void 0 ? void 0 : _a.id) || '') + ')<hr>');
        };
        _this.onBeforeDialogOpen = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called <hr>');
        };
        _this.onBeforeDialogClose = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called <hr>');
        };
        _this.onBeforePopupOpen = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>beforePopupOpen</b> event called <hr>');
        };
        _this.onBeforePopupClose = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>beforePopupClose</b> event called <hr>');
        };
        _this.onBeforeFileUpload = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>');
        };
        _this.onBeforeFileDrop = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>');
        };
        _this.onSlashCommandItemSelect = function (_args) {
            _this.appendElement('Rich Text Editor UI <b>slashCommanditemSelect</b> event called<hr>');
        };
        _this.onClearClick = function () {
            var log = document.getElementById('EventLog');
            if (log) {
                log.innerHTML = '';
            }
        };
        return _this;
    }
    Events.prototype.render = function () {
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "col-lg-9" },
                    React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { id: "defaultRTE", ref: this.setRteObj, toolbarSettings: {
                            items: [
                                'Bold', 'Italic', 'Underline', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'FontName', 'FontSize', '|',
                                'Table', 'Image', 'Link', '|',
                                'Formats', 'Alignment',
                                'NumberFormatList', 'BulletFormatList', '|',
                                'Undo', 'Redo'
                            ],
                            itemClicked: this.onItemClick
                        }, slashCommandSettings: { enable: true, itemSelect: this.onSlashCommandItemSelect }, created: this.onCreated, destroyed: this.onDestroyed, focus: this.onFocus, blur: this.onBlur, actionBegin: this.onActionBegin, actionComplete: this.onActionComplete, change: this.onChange, beforeDialogOpen: this.onBeforeDialogOpen, beforeDialogClose: this.onBeforeDialogClose, beforePopupOpen: this.onBeforePopupOpen, beforePopupClose: this.onBeforePopupClose, beforeFileUpload: this.onBeforeFileUpload, beforeFileDrop: this.onBeforeFileDrop },
                        React.createElement(ej2_react_richtexteditor_ui_1.Inject, { services: [ej2_react_richtexteditor_ui_1.SlashCommand] })))),
            React.createElement("div", { className: "col-lg-3 property-section" },
                React.createElement(property_pane_1.PropertyPane, { title: "Event Trace" },
                    React.createElement("table", { id: "property", title: "Event Trace", style: {
                            width: '100%',
                            margin: '10px'
                        } },
                        React.createElement("tbody", null,
                            React.createElement("tr", null,
                                React.createElement("td", null,
                                    React.createElement("div", { className: "eventarea", style: {
                                            height: '245px',
                                            overflow: 'auto'
                                        } },
                                        React.createElement("span", { className: "EventLog", id: "EventLog", style: {
                                                wordBreak: 'normal'
                                            } })))),
                            React.createElement("tr", null,
                                React.createElement("td", null,
                                    React.createElement("div", { className: "evtbtn" },
                                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "clear", cssClass: "e-primary", onClick: this.onClearClick }, "Clear")))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the events that trigger on every action of the Rich Text Editor. The event details are showcased in the event trace panel.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Rich Text Editor triggers the events based on its actions. The events can be used as an extension point to perform custom operations."),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "change"),
                        " - Triggers when the editor gets blurred and changes are made to the content."),
                    React.createElement("li", null,
                        React.createElement("code", null, "focus"),
                        " - Triggers when the editor is in focus."),
                    React.createElement("li", null,
                        React.createElement("code", null, "blur"),
                        " - Triggers when focused out of the editor."),
                    React.createElement("li", null,
                        React.createElement("code", null, "actionBegin"),
                        " - Triggers before the execution of command."),
                    React.createElement("li", null,
                        React.createElement("code", null, "actionComplete"),
                        " - Triggers after the execution of command."),
                    React.createElement("li", null,
                        React.createElement("code", null, "created"),
                        " - Triggers when the control is created."),
                    React.createElement("li", null,
                        React.createElement("code", null, "beforeDialogOpen"),
                        " \u2013 Event triggers when the dialog is being opened.."),
                    React.createElement("li", null,
                        React.createElement("code", null, "dialogOpen"),
                        " \u2013 Event triggers when a dialog is opened."),
                    React.createElement("li", null,
                        React.createElement("code", null, "dialogClose"),
                        " \u2013 Event triggers after the dialog has been closed."),
                    React.createElement("li", null,
                        React.createElement("code", null, "beforeQuickToolbarOpen"),
                        " \u2013 Event triggers when the quick toolbar is being opened."),
                    React.createElement("li", null,
                        React.createElement("code", null, "quickToolbarOpen"),
                        " \u2013 Event triggers when a quick toolbar is opened."),
                    React.createElement("li", null,
                        React.createElement("code", null, "quickToolbarClose"),
                        " \u2013 Event triggers after the quick toolbar has been closed."),
                    React.createElement("li", null,
                        React.createElement("code", null, "imageSelected"),
                        " \u2013 Event triggers when the image is selected or dragged into the insert image dialog"),
                    React.createElement("li", null,
                        React.createElement("code", null, "imageUploading"),
                        " \u2013 Event triggers when the selected image begins to upload in the insert image dialog"),
                    React.createElement("li", null,
                        React.createElement("code", null, "imageUploadSuccess"),
                        " \u2013 Event triggers when the image is successfully uploaded to the server side"),
                    React.createElement("li", null,
                        React.createElement("code", null, "imageUploadFailed"),
                        " \u2013 Event triggers when there is an error in the image upload"),
                    React.createElement("li", null,
                        React.createElement("code", null, "imageRemoving"),
                        " \u2013 Event triggers when the selected image is cleared from the insert image dialog"),
                    React.createElement("li", null,
                        React.createElement("code", null, "destroyed"),
                        " \u2013 Triggers when the control is destroyed."),
                    React.createElement("li", null,
                        React.createElement("code", null, "beforeSanitizeHtml"),
                        " \u2013 Event triggers before sanitize the value. It's only applicable to editorMode as `HTML`"),
                    React.createElement("li", null,
                        React.createElement("code", null, "resizing"),
                        " \u2013 Triggers only when resizing the image"),
                    React.createElement("li", null,
                        React.createElement("code", null, "resizeStart"),
                        " \u2013Triggers only when start resize the image"),
                    React.createElement("li", null,
                        React.createElement("code", null, "resizeStop"),
                        " \u2013 Triggers only when stop resize the image"),
                    React.createElement("li", null,
                        React.createElement("code", null, "selectionChanged"),
                        " \u2013 Triggers only when the selection within the editor is modified.")),
                React.createElement("p", null,
                    React.createElement("b", null, "Injecting Module")),
                React.createElement("p", null,
                    "The above features built as modules have to be included in your application. For example, to use image and link, inject the specific module using",
                    React.createElement("code", null, "RichTextEditor.Inject (Toolbar, Link, Image, HtmlEditor, QuickToolbar, Table, EmojiPicker, PasteCleanup, Audio ,Video, FormatPainter, FileManager)"),
                    "."))));
    };
    return Events;
}(sample_base_1.SampleBase));
exports.Events = Events;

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
exports.EmailComposer = void 0;
var React = require("react");
require("./email-composer.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var EmailComposer = /** @class */ (function (_super) {
    __extends(EmailComposer, _super);
    function EmailComposer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.rteObj = null;
        _this.toRecipientObj = null;
        _this.ccRecipientObj = null;
        _this.toastObj = null;
        _this.emailData = [
            { Name: 'Selma Rose', Eimg: '2', EmailId: 'selma@gmail.com' },
            { Name: 'Maria', Eimg: '1', EmailId: 'maria@gmail.com' },
            { Name: 'Russo Kay', Eimg: '8', EmailId: 'russo@gmail.com' },
            { Name: 'Robert', Eimg: 'dp', EmailId: 'robert@gmail.com' },
            { Name: 'Camden Kate', Eimg: '9', EmailId: 'camden@gmail.com' },
            { Name: 'Garth', Eimg: '7', EmailId: 'garth@gmail.com' },
            { Name: 'Andrew James', Eimg: 'pic04', EmailId: 'james@gmail.com' },
            { Name: 'Olivia', Eimg: '5', EmailId: 'olivia@gmail.com' },
            { Name: 'Sophia', Eimg: '6', EmailId: 'sophia@gmail.com' },
            { Name: 'Margaret', Eimg: '3', EmailId: 'margaret@gmail.com' },
            { Name: 'Ursula Ann', Eimg: 'dp', EmailId: 'ursula@gmail.com' },
            { Name: 'Laura Grace', Eimg: '4', EmailId: 'laura@gmail.com' },
            { Name: 'Albert', Eimg: 'pic03', EmailId: 'albert@gmail.com' },
            { Name: 'William', Eimg: '10', EmailId: 'william@gmail.com' }
        ];
        _this.itemTemplate = function (data) {
            var image = data.Eimg ? String(data.Eimg) : 'dp';
            return (React.createElement("table", { className: "mail-item" },
                React.createElement("tbody", null,
                    React.createElement("tr", null,
                        React.createElement("td", null,
                            React.createElement("img", { className: "mail-item-img", src: "src/rich-text-editor-ui/images/".concat(image, ".png"), alt: data.Name })),
                        React.createElement("td", null,
                            React.createElement("span", { className: "mail-item-name" }, data.Name),
                            React.createElement("span", { className: "mail-item-email" }, data.EmailId))))));
        };
        _this.valueTemplate = function (data) {
            if (!data) {
                return null;
            }
            var image = data.Eimg ? String(data.Eimg) : 'dp';
            return (React.createElement("div", { className: "mail-value" },
                React.createElement("img", { className: "mail-value-img", src: "src/rich-text-editor-ui/images/".concat(image, ".png"), alt: data.Name }),
                React.createElement("span", { className: "mail-value-name" }, data.Name)));
        };
        _this.fields = { text: 'Name', value: 'EmailId' };
        _this.onSendClick = function () {
            _this.clearComposer();
            if (_this.rteObj) {
                _this.rteObj.value = '';
                _this.rteObj.refresh();
            }
            _this.showToast('Mail Composer', 'Mail sent successfully.');
        };
        _this.onDiscardClick = function () {
            _this.clearComposer();
            if (_this.rteObj) {
                _this.rteObj.value = '';
                _this.rteObj.refresh();
            }
            _this.showToast('Mail Composer', 'Mail discarded. Composer cleared.');
        };
        return _this;
    }
    EmailComposer.prototype.clearComposer = function () {
        if (this.toRecipientObj) {
            this.toRecipientObj.value = [];
            this.toRecipientObj.dataBind();
        }
        if (this.ccRecipientObj) {
            this.ccRecipientObj.value = [];
            this.ccRecipientObj.dataBind();
        }
        var subjectInput = document.getElementById('subject');
        if (subjectInput) {
            subjectInput.value = '';
        }
    };
    EmailComposer.prototype.showToast = function (title, message) {
        if (this.toastObj) {
            this.toastObj.show({
                title: title,
                content: message,
                cssClass: 'e-toast-success'
            });
        }
    };
    EmailComposer.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "sample-container" },
                    React.createElement("div", { className: "mail-composer container-fluid" },
                        React.createElement("div", { className: "form-group" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "sendMail", cssClass: "e-primary", onClick: this.onSendClick }, "Send"),
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "discardMail", onClick: this.onDiscardClick }, "Discard")),
                        React.createElement("div", { className: "form-group row" },
                            React.createElement("label", { htmlFor: "toRecipient", className: "col-xs-12 col-md-2 control-label" }, "To"),
                            React.createElement("div", { className: "col-xs-12 col-md-10" },
                                React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: "toRecipient", ref: function (scope) { _this.toRecipientObj = scope; }, dataSource: this.emailData, fields: this.fields, mode: "Box", allowFiltering: true, allowCustomValue: true, placeholder: "Recipients", itemTemplate: this.itemTemplate, valueTemplate: this.valueTemplate }))),
                        React.createElement("div", { className: "form-group row" },
                            React.createElement("label", { htmlFor: "ccRecipient", className: "col-xs-12 col-md-2 control-label" }, "Cc"),
                            React.createElement("div", { className: "col-xs-12 col-md-10" },
                                React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: "ccRecipient", ref: function (scope) { _this.ccRecipientObj = scope; }, dataSource: this.emailData, fields: this.fields, mode: "Box", allowFiltering: true, allowCustomValue: true, placeholder: "Cc", itemTemplate: this.itemTemplate, valueTemplate: this.valueTemplate }))),
                        React.createElement("div", { className: "form-group row" },
                            React.createElement("label", { htmlFor: "subject", className: "col-xs-12 col-md-2 control-label" }, "Subject"),
                            React.createElement("div", { className: "col-xs-12 col-md-10" },
                                React.createElement("input", { id: "subject", type: "text", className: "e-input form-control", placeholder: "Enter subject" }))),
                        React.createElement("div", { className: "form-group" },
                            React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: function (scope) { _this.rteObj = scope; }, placeholder: "Compose your email...", slashCommandSettings: { enable: true }, toolbarSettings: {
                                    items: [
                                        'Undo', 'Redo', '|',
                                        'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                        'FontColor', 'BackgroundColor', '|',
                                        'Formats', 'Alignment', '|',
                                        'FontName', 'FontSize', '|',
                                        'NumberFormatList', 'BulletFormatList', '|',
                                        'Table', 'Image', 'Link', '|',
                                        'Subscript', 'Superscript'
                                    ]
                                } },
                                React.createElement(ej2_react_richtexteditor_ui_1.Inject, { services: [ej2_react_richtexteditor_ui_1.SlashCommand] })))))),
            React.createElement(ej2_react_notifications_1.ToastComponent, { id: "mailToast", ref: function (scope) { _this.toastObj = scope; }, position: { X: 'Right', Y: 'Top' }, showProgressBar: false, newestOnTop: true, timeOut: 2500, showCloseButton: true }),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates a Mail Composer application built using Rich Text Editor UI and the Bootstrap 3 grid. Users can select recipients using MultiSelect components, enter a subject, compose rich email content, insert links, images, tables, and use Slash Commands to quickly create and format content before sending or discarding the email. A Toast notification confirms the action and the composer is cleared afterwards.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample showcases Rich Text Editor UI as a modern email composing experience. It combines recipient selection, subject entry, rich text editing, image insertion, table creation, links, lists, and slash command functionality to provide a complete email authoring interface."),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "Recipients"),
                        " - Select one or more recipients using the MultiSelect component in the To and Cc fields."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Subject"),
                        " - Specify the subject of the email message."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Links"),
                        " - Insert hyperlinks into the email content."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Images"),
                        " - Insert and manage images within the email body."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Tables"),
                        " - Create and edit tables for structured content."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Lists"),
                        " - Create ordered and unordered lists using NumberFormatList and BulletFormatList tools."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Formatting"),
                        " - Apply font family, font size, font color, background color, and heading formats."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Alignment"),
                        " - Align content using left, center, right, and justified alignment options."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Undo/Redo"),
                        " - Revert or reapply editing operations."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Subscript/Superscript"),
                        " - Format selected text as subscript or superscript."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Slash Command"),
                        " - Type ",
                        React.createElement("code", null, "/"),
                        " within the editor to quickly access content insertion and formatting commands."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Send Mail"),
                        " - Collect recipient information, subject, and editor content, display a success toast, and clear the composer."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Discard"),
                        " - Clear the recipients, subject, and editor content without sending the email.")))));
    };
    return EmailComposer;
}(sample_base_1.SampleBase));
exports.EmailComposer = EmailComposer;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
require("./email-composer.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var EmailComposer = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var rteRef = React.useRef(null);
    var toRecipientRef = React.useRef(null);
    var ccRecipientRef = React.useRef(null);
    var toastRef = React.useRef(null);
    var subjectRef = React.useRef(null);
    var emailData = [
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
    var fields = { text: 'Name', value: 'EmailId' };
    // Templates for the MultiSelect
    var itemTemplate = function (data) {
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
    var valueTemplate = function (data) {
        if (!data) {
            return null;
        }
        var image = data.Eimg ? String(data.Eimg) : 'dp';
        return (React.createElement("div", { className: "mail-value" },
            React.createElement("img", { className: "mail-value-img", src: "src/rich-text-editor-ui/images/".concat(image, ".png"), alt: data.Name }),
            React.createElement("span", { className: "mail-value-name" }, data.Name)));
    };
    var showToast = function (title, message) {
        if (toastRef.current) {
            toastRef.current.show({
                title: title,
                content: message,
                cssClass: 'e-toast-success'
            });
        }
    };
    var clearComposer = function () {
        if (toRecipientRef.current) {
            toRecipientRef.current.value = [];
            toRecipientRef.current.dataBind();
        }
        if (ccRecipientRef.current) {
            ccRecipientRef.current.value = [];
            ccRecipientRef.current.dataBind();
        }
        if (subjectRef.current) {
            subjectRef.current.value = '';
        }
    };
    var onSendClick = function () {
        clearComposer();
        if (rteRef.current) {
            rteRef.current.value = '';
            rteRef.current.refresh();
        }
        showToast('Mail Composer', 'Mail sent successfully.');
    };
    var onDiscardClick = function () {
        clearComposer();
        if (rteRef.current) {
            rteRef.current.value = '';
            rteRef.current.refresh();
        }
        showToast('Mail Composer', 'Mail discarded. Composer cleared.');
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "sample-container" },
                React.createElement("div", { className: "mail-composer container-fluid" },
                    React.createElement("div", { className: "form-group" },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "sendMail", cssClass: "e-primary", onClick: onSendClick }, "Send"),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "discardMail", onClick: onDiscardClick }, "Discard")),
                    React.createElement("div", { className: "form-group row" },
                        React.createElement("label", { htmlFor: "toRecipient", className: "col-xs-12 col-md-2 control-label" }, "To"),
                        React.createElement("div", { className: "col-xs-12 col-md-10" },
                            React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: "toRecipient", ref: toRecipientRef, dataSource: emailData, fields: fields, mode: "Box", allowFiltering: true, allowCustomValue: true, placeholder: "Recipients", itemTemplate: itemTemplate, valueTemplate: valueTemplate }))),
                    React.createElement("div", { className: "form-group row" },
                        React.createElement("label", { htmlFor: "ccRecipient", className: "col-xs-12 col-md-2 control-label" }, "Cc"),
                        React.createElement("div", { className: "col-xs-12 col-md-10" },
                            React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: "ccRecipient", ref: ccRecipientRef, dataSource: emailData, fields: fields, mode: "Box", allowFiltering: true, allowCustomValue: true, placeholder: "Cc", itemTemplate: itemTemplate, valueTemplate: valueTemplate }))),
                    React.createElement("div", { className: "form-group row" },
                        React.createElement("label", { htmlFor: "subject", className: "col-xs-12 col-md-2 control-label" }, "Subject"),
                        React.createElement("div", { className: "col-xs-12 col-md-10" },
                            React.createElement("input", { id: "subject", ref: subjectRef, type: "text", className: "e-input form-control", placeholder: "Enter subject" }))),
                    React.createElement("div", { className: "form-group" },
                        React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: rteRef, placeholder: "Compose your email...", slashCommandSettings: { enable: true }, toolbarSettings: {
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
        React.createElement(ej2_react_notifications_1.ToastComponent, { id: "mailToast", ref: toastRef, position: { X: 'Right', Y: 'Top' }, showProgressBar: false, newestOnTop: true, timeOut: 2500, showCloseButton: true }),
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
exports.default = EmailComposer;

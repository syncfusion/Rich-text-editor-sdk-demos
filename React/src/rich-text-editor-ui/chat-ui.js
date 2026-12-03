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
exports.ChatUi = void 0;
var React = require("react");
require("./chat-ui.css");
var ej2_react_interactive_chat_1 = require("@syncfusion/ej2-react-interactive-chat");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var currentUserModel = { id: 'user1', user: 'Albert' };
var michaleUserModel = {
    id: 'user2',
    user: 'Michale Suyama',
    avatarUrl: 'src/rich-text-editor-ui/images/2.png'
};
var chatMessages = [
    { id: 'chat-message-1', author: currentUserModel, text: 'Hi Michale, are we on track for the deadline?' },
    { id: 'chat-message-2', author: michaleUserModel, text: 'Yes, the design phase is complete.' },
    { id: 'chat-message-3', author: currentUserModel, text: 'I will review it and send feedback by today.' },
    { id: 'chat-message-4', author: michaleUserModel, text: 'Okay.' }
];
var ChatUi = /** @class */ (function (_super) {
    __extends(ChatUi, _super);
    function ChatUi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.editorObj = null;
        _this.messageCount = chatMessages.length;
        _this.selectedReplyMessage = null;
        _this.setEditorObj = function (scope) {
            _this.editorObj = scope;
        };
        _this.onRteCreated = function () {
            var _a, _b;
            var sendBtn = ((_b = (_a = _this.editorObj) === null || _a === void 0 ? void 0 : _a.element) === null || _b === void 0 ? void 0 : _b.querySelector)
                ? _this.editorObj.element.querySelector('#editor_toolbar_send_tbar')
                : null;
            if (!sendBtn) {
                return;
            }
            sendBtn.classList.remove('e-tbar-btn');
            sendBtn.classList.add('e-primary');
            sendBtn.onclick = function () {
                var _a, _b, _c, _d, _e;
                var rte = _this.editorObj;
                if (!rte) {
                    return;
                }
                var html = rte.getHtml();
                var plainText = _this.stripHtml(html);
                if (!plainText) {
                    return;
                }
                var newMessage = {
                    id: "chat-message-".concat(++_this.messageCount),
                    author: currentUserModel,
                    text: html
                };
                if (_this.selectedReplyMessage) {
                    newMessage.replyTo = {
                        user: _this.selectedReplyMessage.author,
                        text: _this.selectedReplyMessage.text,
                        messageID: _this.selectedReplyMessage.id
                    };
                }
                if (rte && rte.element) {
                    var chatEl_1 = rte.element.closest('#chatContainer');
                    var chatUIInstance = (_b = (_a = chatEl_1) === null || _a === void 0 ? void 0 : _a.ej2_instances) === null || _b === void 0 ? void 0 : _b[0];
                    if (chatUIInstance && typeof chatUIInstance.addMessage === 'function') {
                        chatUIInstance.addMessage(newMessage);
                    }
                }
                var chatEl = (_e = (_d = (_c = _this.editorObj) === null || _c === void 0 ? void 0 : _c.element) === null || _d === void 0 ? void 0 : _d.closest) === null || _e === void 0 ? void 0 : _e.call(_d, '#chatContainer');
                var replyPreview = (chatEl === null || chatEl === void 0 ? void 0 : chatEl.querySelector('.e-footer .e-reply-wrapper')) || null;
                if (replyPreview) {
                    replyPreview.remove();
                }
                _this.selectedReplyMessage = null;
                rte.value = '';
                rte.dataBind();
                rte.focusIn();
            };
        };
        _this.onMessageToolbarItemClicked = function (args) {
            var item = args.item.properties || args.item;
            if (item && item.tooltipText === 'Reply') {
                _this.selectedReplyMessage = (args.message.properties || args.message);
            }
        };
        _this.footerTemplate = function () { return (React.createElement("div", { className: "custom-footer" },
            React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { id: "editor", ref: _this.setEditorObj, placeholder: "Type a message...", valueFormat: "html", created: _this.onRteCreated, slashCommandSettings: { enable: true }, toolbarSettings: {
                    position: 'Bottom',
                    items: [
                        'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                        'BulletFormatList', 'NumberFormatList', '|',
                        'Formats', 'FontColor', 'FontSize', 'BackgroundColor', '|',
                        'Quote', 'Link', 'CodeBlock', 'Image', '|',
                        {
                            align: 'Right',
                            id: 'send_tbar',
                            tooltipText: 'Send Message',
                            actionId: 'sendMessage',
                            prefixIcon: 'e-icons e-send'
                        }
                    ]
                } }))); };
        return _this;
    }
    ChatUi.prototype.stripHtml = function (html) {
        return html.replace(/<[^>]*>/g, '').trim();
    };
    ChatUi.prototype.render = function () {
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "sample-container" },
                    React.createElement("div", { className: "chat-section" },
                        React.createElement(ej2_react_interactive_chat_1.ChatUIComponent, { id: "chatContainer", headerText: "Michale Suyama", headerIconCss: "chat_user2_avatar", messages: chatMessages, user: currentUserModel, showTimeBreak: true, loadOnDemand: true, footerTemplate: this.footerTemplate, messageToolbarSettings: {
                                itemClicked: this.onMessageToolbarItemClicked
                            } })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates how the Chat UI component can be paired with the Rich Text Editor UI to compose rich messages. Type into the composer at the bottom of the chat and press the",
                    ' ',
                    React.createElement("b", null, "Send"),
                    " toolbar button to append a formatted message to the conversation. Use the per-message",
                    ' ',
                    React.createElement("b", null, "Reply"),
                    " action to attach a context reply to your next composed message.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The ",
                    React.createElement("code", null, "ChatUIComponent"),
                    " exposes a",
                    ' ',
                    React.createElement("code", null, "footerTemplate"),
                    " slot that renders custom content beneath the message list. In this sample we mount an instance of",
                    ' ',
                    React.createElement("code", null, "RichTextEditorUIComponent"),
                    " into the footer so users can format their outgoing messages with bold, italics, lists, and color before sending."),
                React.createElement("p", null,
                    "The send handler reads HTML from the editor via",
                    ' ',
                    React.createElement("code", null, "getHtml()"),
                    ", builds a",
                    ' ',
                    React.createElement("code", null, "MessageModel"),
                    ", and calls",
                    ' ',
                    React.createElement("code", null, "addMessage()"),
                    " on the chat instance so the message appears in the conversation with the correct author, timestamp, and (optional) reply context."))));
    };
    return ChatUi;
}(sample_base_1.SampleBase));
exports.ChatUi = ChatUi;

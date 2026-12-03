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
exports.Tab = void 0;
var React = require("react");
require("./tab.css");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var ej2_richtexteditor_ui_1 = require("@syncfusion/ej2-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var Tab = /** @class */ (function (_super) {
    __extends(Tab, _super);
    function Tab() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.rteObj = null;
        _this.onTabCreated = function () {
            if (_this.rteObj) {
                _this.rteObj.destroy();
                _this.rteObj = null;
            }
            _this.rteObj = new ej2_richtexteditor_ui_1.RichTextEditorUI({ placeholder: 'Type something' });
            _this.rteObj.appendTo('#rte-container');
        };
        _this.onTabSelecting = function () {
            setTimeout(function () {
                var _a, _b;
                if (_this.rteObj) {
                    (_b = (_a = _this.rteObj).refresh) === null || _b === void 0 ? void 0 : _b.call(_a);
                }
            }, 100);
        };
        return _this;
    }
    Tab.prototype.componentWillUnmount = function () {
        if (this.rteObj) {
            this.rteObj.destroy();
            this.rteObj = null;
        }
    };
    Tab.prototype.render = function () {
        return (React.createElement("div", { className: "tab-sample control-pane" },
            React.createElement("div", { className: "control-section tab-control-section" },
                React.createElement("div", { className: "sample-container" },
                    React.createElement("div", { id: "tab-default" },
                        React.createElement(ej2_react_navigations_1.TabComponent, { selectedItem: 0, created: this.onTabCreated, selecting: this.onTabSelecting },
                            React.createElement(ej2_react_navigations_1.TabItemsDirective, null,
                                React.createElement(ej2_react_navigations_1.TabItemDirective, { header: { text: 'Summary', iconCss: 'e-icons e-description' }, content: '<div id="rte-container"></div>' }),
                                React.createElement(ej2_react_navigations_1.TabItemDirective, { header: { text: 'Remedies', iconCss: 'e-icons e-description' }, content: '<div style="padding:16px">Remedies Content</div>' }),
                                React.createElement(ej2_react_navigations_1.TabItemDirective, { header: { text: 'Notes', iconCss: 'e-icons e-description' }, content: '<div style="padding:16px">Notes Content</div>' })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Rich Text Editor UI component rendered within different Syncfusion Tab items, where each tab is configured with a purpose-specific editor.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Rich Text Editor UI is a WYSIWYG (\"what you see is what you get\") editor used to create and edit content, and return valid HTML markup. In this sample the editor is hosted inside a Tab control so that related sections such as ",
                    React.createElement("strong", null, "Summary"),
                    ",",
                    ' ',
                    React.createElement("strong", null, "Remedies"),
                    ", and",
                    ' ',
                    React.createElement("strong", null, "Notes"),
                    " can be edited independently using context-appropriate initial content and toolbar configuration."),
                React.createElement("p", null, "The Tab control handles pane activation and ensures each embedded Rich Text Editor UI is refreshed when its corresponding tab becomes active."))));
    };
    return Tab;
}(sample_base_1.SampleBase));
exports.Tab = Tab;

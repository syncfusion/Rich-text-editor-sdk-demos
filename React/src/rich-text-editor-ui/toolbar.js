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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarConfiguration = void 0;
var React = require("react");
require("./toolbar.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
var toolbar_content_1 = require("./toolbar-content");
var ToolbarConfiguration = /** @class */ (function (_super) {
    __extends(ToolbarConfiguration, _super);
    function ToolbarConfiguration() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.rteObj = null;
        _this.toolbarTypes = [
            { text: 'Expanded', value: 'Expanded' },
            { text: 'MultiRow', value: 'MultiRow' },
            { text: 'Scrollable', value: 'Scrollable' }
        ];
        _this.toolbarPositions = [
            { text: 'Top', value: 'Top' },
            { text: 'Bottom', value: 'Bottom' }
        ];
        return _this;
    }
    ToolbarConfiguration.prototype.onToolbarTypeChange = function (args) {
        if (this.rteObj) {
            this.rteObj.toolbarSettings = __assign(__assign({}, this.rteObj.toolbarSettings), { type: args.value });
        }
    };
    ToolbarConfiguration.prototype.onToolbarPositionChange = function (args) {
        if (this.rteObj) {
            this.rteObj.toolbarSettings = __assign(__assign({}, this.rteObj.toolbarSettings), { position: args.value });
        }
    };
    ToolbarConfiguration.prototype.onFloatingChange = function (args) {
        if (this.rteObj) {
            this.rteObj.toolbarSettings = __assign(__assign({}, this.rteObj.toolbarSettings), { enableFloating: args.checked });
        }
    };
    ToolbarConfiguration.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'col-lg-8 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement("div", { className: 'sample-container' },
                        React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: function (scope) { return (_this.rteObj = scope); }, value: toolbar_content_1.TOOLBAR_CONTENT, toolbarSettings: {
                                items: [
                                    'Undo', 'Redo', '|',
                                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                    'FontColor', 'BackgroundColor', '|',
                                    'Formats', 'Alignment', '|',
                                    'Table', 'Image', 'Link', '|',
                                    'FontName', 'FontSize', '|',
                                    'NumberFormatList', 'BulletFormatList', '|',
                                    'Subscript', 'Superscript', '|',
                                    'ClearFormat'
                                ],
                                type: 'Expanded',
                                position: 'Top'
                            } })))),
            React.createElement("div", { className: 'col-lg-4 property-section' },
                React.createElement(property_pane_1.PropertyPane, { title: 'Toolbar Properties' },
                    React.createElement("table", { id: 'property', title: 'Properties', style: { width: '100%', margin: '10px' } },
                        React.createElement("tbody", null,
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Toolbar Type")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: 'toolbarType', dataSource: this.toolbarTypes, fields: { text: 'text', value: 'value' }, value: 'Expanded', popupHeight: '200px', change: this.onToolbarTypeChange.bind(this) })))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Toolbar Position")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: 'toolbarPosition', dataSource: this.toolbarPositions, fields: { text: 'text', value: 'value' }, value: 'Top', popupHeight: '150px', change: this.onToolbarPositionChange.bind(this) })))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Enable Floating")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: 'enableFloating', checked: true, change: this.onFloatingChange.bind(this) })))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the different toolbar configurations of the Rich Text Editor UI component.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Rich Text Editor UI toolbar can be configured using the",
                    React.createElement("code", null, " toolbarSettings "),
                    " property. The toolbar supports different types and positions:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "Toolbar Type"),
                        " - Controls how toolbar items are displayed:",
                        React.createElement("ul", null,
                            React.createElement("li", null,
                                React.createElement("code", null, "Expanded"),
                                ": hides overflowing items in the next row, with an expand arrow to view them."),
                            React.createElement("li", null,
                                React.createElement("code", null, "MultiRow"),
                                ": automatically wraps items to the next row."),
                            React.createElement("li", null,
                                React.createElement("code", null, "Scrollable"),
                                ": displays all items in a single row with horizontal scrolling."))),
                    React.createElement("li", null,
                        React.createElement("code", null, "Toolbar Position"),
                        " - Controls where the toolbar is placed:",
                        React.createElement("ul", null,
                            React.createElement("li", null,
                                React.createElement("code", null, "Top"),
                                ": toolbar appears above the editor (default)."),
                            React.createElement("li", null,
                                React.createElement("code", null, "Bottom"),
                                ": toolbar appears below the editor."))),
                    React.createElement("li", null,
                        React.createElement("code", null, "Enable Floating"),
                        " - The ",
                        React.createElement("code", null, "enableFloating"),
                        " property enables floating mode for the toolbar, allowing the toolbar to remain accessible while scrolling through the editor content.")))));
    };
    return ToolbarConfiguration;
}(sample_base_1.SampleBase));
exports.ToolbarConfiguration = ToolbarConfiguration;

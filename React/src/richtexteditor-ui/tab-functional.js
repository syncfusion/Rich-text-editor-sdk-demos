"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
require("./tab.css");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var ej2_richtexteditor_ui_1 = require("@syncfusion/ej2-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
function Tab() {
    var rteRef = React.useRef(null);
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
        return function () {
            if (rteRef.current) {
                rteRef.current.destroy();
                rteRef.current = null;
            }
        };
    }, []);
    var onTabCreated = function () {
        if (rteRef.current) {
            rteRef.current.destroy();
            rteRef.current = null;
        }
        rteRef.current = new ej2_richtexteditor_ui_1.RichTextEditorUI({ placeholder: 'Type something' });
        rteRef.current.appendTo('#rte-container');
    };
    var onTabSelecting = function () {
        setTimeout(function () {
            var _a, _b;
            if (rteRef.current) {
                (_b = (_a = rteRef.current).refresh) === null || _b === void 0 ? void 0 : _b.call(_a);
            }
        }, 100);
    };
    return (React.createElement("div", { className: "tab-sample control-pane" },
        React.createElement("div", { className: "control-section tab-control-section" },
            React.createElement("div", { className: "sample-container" },
                React.createElement("div", { id: "tab-default" },
                    React.createElement(ej2_react_navigations_1.TabComponent, { selectedItem: 0, created: onTabCreated, selecting: onTabSelecting },
                        React.createElement(ej2_react_navigations_1.TabItemsDirective, null,
                            React.createElement(ej2_react_navigations_1.TabItemDirective, { header: { text: 'Summary', iconCss: 'e-icons e-description' }, content: '<div id="rte-container"></div>' }),
                            React.createElement(ej2_react_navigations_1.TabItemDirective, { header: { text: 'Remedies', iconCss: 'e-icons e-description' }, content: '<div style="padding:16px">Remedies Content</div>' }),
                            React.createElement(ej2_react_navigations_1.TabItemDirective, { header: { text: 'Notes', iconCss: 'e-icons e-description' }, content: '<div style="padding:16px">Notes Content</div>' })))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the Rich Text Editor UI component rendered within different Syncfusion Tab items, where each tab is configured with a purpose-specific editor.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The Rich Text Editor UI is a WYSIWYG (\"what you see is what you get\") editor used to create and edit content, and return valid HTML markup. In this sample the editor is hosted inside a Tab control so that related sections such as",
                ' ',
                React.createElement("strong", null, "Summary"),
                ", ",
                React.createElement("strong", null, "Remedies"),
                ", and ",
                React.createElement("strong", null, "Notes"),
                " can be edited independently using context-appropriate initial content and toolbar configuration."),
            React.createElement("p", null, "The Tab control handles pane activation and ensures each embedded Rich Text Editor UI is refreshed when its corresponding tab becomes active."))));
}
exports.default = Tab;

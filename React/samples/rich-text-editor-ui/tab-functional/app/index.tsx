import { createRoot } from 'react-dom/client';
import * as React from 'react';

import { TabComponent, TabItemsDirective, TabItemDirective } from '@syncfusion/ej2-react-navigations';
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';
import { updateSampleSection } from './sample-base';

function Tab() {
    const rteRef = React.useRef<RichTextEditorUI | null>(null);

    React.useEffect(() => {
        updateSampleSection();
        return () => {
            if (rteRef.current) {
                rteRef.current.destroy();
                rteRef.current = null;
            }
        };
    }, []);
    const onTabCreated = (): void => {
        if (rteRef.current) {
            rteRef.current.destroy();
            rteRef.current = null;
        }
        rteRef.current = new RichTextEditorUI({ placeholder: 'Type something' });
        rteRef.current.appendTo('#rte-container');
    };
    const onTabSelecting = (): void => {
        setTimeout(() => {
            if (rteRef.current) {
                (rteRef.current as any).refresh?.();
            }
        }, 100);
    };

    return (
        <div className="tab-sample control-pane">
            <div className="control-section tab-control-section">
                <div className="sample-container">
                    <div id="tab-default">
                        <TabComponent
                            selectedItem={0}
                            created={onTabCreated as any}
                            selecting={onTabSelecting as any}
                        >
                            <TabItemsDirective>
                                <TabItemDirective
                                    header={{ text: 'Summary', iconCss: 'e-icons e-description' } as any}
                                    content={'<div id="rte-container"></div>' as any}
                                />
                                <TabItemDirective
                                    header={{ text: 'Remedies', iconCss: 'e-icons e-description' } as any}
                                    content={'<div style="padding:16px">Remedies Content</div>' as any}
                                />
                                <TabItemDirective
                                    header={{ text: 'Notes', iconCss: 'e-icons e-description' } as any}
                                    content={'<div style="padding:16px">Notes Content</div>' as any}
                                />
                            </TabItemsDirective>
                        </TabComponent>
                    </div>
                </div>
            </div>


        </div>
    );
}

export default Tab;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Tab />);
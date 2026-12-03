import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { BlockEditorComponent, InlineToolbarSettingsModel } from '@syncfusion/ej2-react-blockeditor';

import * as data from './data/overview.json';

const Overview = () => {

  useEffect(() => {
    updateSampleSection();
  }, []);

    const customToolbarItems: string[] = [
      'Transform' ,'Bold', 'Italic', 'Underline', 'Strikethrough', 'Uppercase', 'Lowercase', 'Subscript', 'Superscript', 'InlineCode', 'Link', 'Color', 'Backgroundcolor'
    ];
    const inlineToolbar: InlineToolbarSettingsModel = {
      items: customToolbarItems,
    };
    const imageBlockSettings: any = {
        saveUrl: 'https://services.syncfusion.com/react/production/api/RichTextEditor/SaveFile',
        path: 'https://services.syncfusion.com/react/production/RichTextEditor/'
    };

  return (
     <div className='control-pane'>
        <div className="control-section overview-blockeditor">
            <BlockEditorComponent id='block-editor' blocks={data["blockDataOverview"]} users={data["users"]}  inlineToolbarSettings={inlineToolbar} imageBlockSettings={imageBlockSettings}></BlockEditorComponent>
        </div>

    </div>
  );
}

export default Overview;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Overview />);
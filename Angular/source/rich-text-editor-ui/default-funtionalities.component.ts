import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { ToolbarModule } from '@syncfusion/ej2-angular-navigations';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'default-funtionalities.html',
    styleUrls: ['default-funtionalities.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class DefaultFuntionalitiesComponent {

    @ViewChild('editor')
    public rteObj: RichTextEditorUIComponent;

    public tools: ToolbarModule = {
        items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|', 'FontColor', 'BackgroundColor', '|', 'Formats', 'Alignment', '|', 'NumberedList', 'BulletList']
    };
}

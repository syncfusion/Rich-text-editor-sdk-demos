import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ValueFormat } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { DropDownListComponent, DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'properties.html',
    styleUrls: ['properties.css'],
    standalone: true,
    imports: [RichTextEditorUIModule, DropDownListModule, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class PropertiesComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public value: string = '<p>Welcome to Rich Text Editor</p>';
    public valueFormat: ValueFormat = 'html';

    public valueFormatData: { [key: string]: Object }[] = [
        { text: 'HTML', value: 'html' },
        { text: 'JSON', value: 'json' }
    ];

    public onValueFormatChange(args: any): void {
        const currentValue: string = this.editor.value as string;
        this.valueFormat = args.value;
        this.editor.valueFormat = this.valueFormat;
        this.editor.value = currentValue;
        this.editor.dataBind();
    }

    public tools = {
        items: ["Bold", "Italic", "Underline", "Strikethrough", "|", "Formats", "Alignment", "|", "NumberFormatList", "BulletFormatList", "|", "Link", "Image", "Table", "|", "Undo", "Redo"]
    }
    public onEnableChange(args: any): void {
        this.editor.enable = args.checked;
    }

    public onReadOnlyChange(args: any): void {
        this.editor.readonly = args.checked;
    }

    public onEnableRtlChange(args: any): void {
        this.editor.enableRtl = args.checked;
    }

    public onEnablePersistenceChange(args: any): void {
        this.editor.enablePersistence = args.checked;
    }
}

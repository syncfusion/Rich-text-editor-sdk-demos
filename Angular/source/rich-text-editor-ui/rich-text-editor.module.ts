import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DefaultFuntionalitiesComponent } from './default-funtionalities.component';

export const rteUIAppRoutes: Object[] = [
    { path: ':theme/rich-text-editor-ui/default-functionalities', component: DefaultFuntionalitiesComponent, name: 'Default Functionalities', type: 'new', description: 'This demo describes basic features of the angular rich text editor UI component (WYSIWYG Editor) with all its tools and functionalities.', order: '01', category: 'Rich Text Editor UI' },
    
];

export const RTESampleModule: ModuleWithProviders<any> = RouterModule.forChild(rteUIAppRoutes);



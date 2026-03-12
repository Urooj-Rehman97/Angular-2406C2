import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Basic } from './MyComponents/basic/basic';
import { DataBinding } from './MyComponents/data-binding/data-binding';
import { Signal } from './MyComponents/signal/signal';
import { StrutureDirective } from './MyComponents/struture-directive/struture-directive';
import { AttributeDirective } from './MyComponents/attribute-directive/attribute-directive';
import { ConditionalflowStatement } from './MyComponents/conditionalflow-statement/conditionalflow-statement';
import { Pipes } from './MyComponents/pipes/pipes';
import { TemplateForm } from './MyComponents/template-form/template-form';
import { MaterialUI } from './MyComponents/material-ui/material-ui';
import { Login } from './MyComponents/login/login';
import { Layout } from './MyComponents/layout/layout';
import { Crud } from './MyComponents/crud/crud';

export const routes: Routes = [
    {
        path:"",
        component: Login,
        pathMatch: "full"
    },
    {
        path: "login",
        component: Login
    },
    {
        path: "",
        component: Layout,
        children:[
            {
                path: "basic",
                component: Basic
            },
            {
                path: "binding",
                component: DataBinding
            },
            {
                path: "signal",
                component: Signal
            },
            {
                path: "structure",
                component: StrutureDirective
            },
            {
                path: "attribute",
                component: AttributeDirective
            },
            {
                path: "conditional",
                component: ConditionalflowStatement
            },
            {
                path: "pipes",
                component: Pipes
            },
            {
                path: "form",
                component: TemplateForm
            },
            {
                path: "material",
                component: MaterialUI
            }, 
            {
                path: "crud",
                component: Crud
            }, 
           
        ]
    }
   
]

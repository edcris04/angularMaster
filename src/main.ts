import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import {HeaderComponet} from "./app/header.componet";

bootstrapApplication(AppComponent).catch((err) => console.error(err));
bootstrapApplication(HeaderComponet);

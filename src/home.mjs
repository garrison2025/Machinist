import './shell.mjs';
import {initPreferences} from './preferences.mjs';
initPreferences();

document.documentElement.dataset.appReady='true';

import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
//import App from './lib/components/display.svelte'

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app

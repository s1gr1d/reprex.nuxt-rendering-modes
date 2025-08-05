import type {H3Event} from 'h3';
import {defineNitroPlugin} from 'nitropack/runtime';
import type {NuxtRenderHTMLContext} from 'nuxt/app';

export default defineNitroPlugin(nitroApp => {
    nitroApp.hooks.hook('render:html', (html: NuxtRenderHTMLContext, {event}: { event: H3Event }) => {
        const randomValue = Math.random();

        const headers = event.node.res?.getHeaders() || {};

        console.log('------ "render:html" hook triggered with random value: ', randomValue, " ------");
        console.log('event.path: ', event.path);
        console.log('event.node.res.getHeaders(): ', headers)
        // console.log('headers includes "x-nitro-prerender":', Object.keys(headers).includes('x-nitro-prerender'))
        console.log('event.context.cache.options: ', event.context?.cache?.options)

        html.head.push(`<meta name="random-value" content="${randomValue}">`);
    });

    nitroApp.hooks.hook('beforeResponse', (event) => {
        console.log('----- "beforeResponse" hook triggered -----');
        console.log('event.path: ', event.path);
        console.log('event.node.res?.getHeaders(): ', event.node.res?.getHeaders())
        console.log('event.context.cache.options: ', event.context?.cache?.options)

    });
});


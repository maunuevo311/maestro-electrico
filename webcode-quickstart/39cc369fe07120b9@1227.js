import define1 from "./509d6b5d1aebf2a1@236.js";
import define2 from "./58f3eb7334551ae6@215.js";

function _1(html){return(
html`<a href="https://webcode.run"><span style="font-family: Tahoma; font-size: 9vw; font-weight: 700"><span style="color: #E78AAE">WEB</span><span style="color: #626262">code</span><span style="color: #9DE2BF">.</span><span style="color: #4A44C4">run</span><h1 style="font-family: Arial; color: #626262; font-size: 1em">Quickstart</h1></span></a>

`
)}

function _2(md){return(
md`**prerequisites**: You need an [Observablehq.com](https://observablehq.com) account. [Observablehq.com](https://observablehq.com) provides hosting and IDE, while WEBCode.run adds the serverless. Together you can build **forkable shared userspace internet services** with nothing other than a web browser. 

*⚠️ If you have never used [Observablehq.com](https://observablehq.com) before, you will need to signup first.*`
)}

function _cb1(md){return(
md`**Step 1:**

create a <a target="_blank" href="https://observablehq.com/new">**new blank notebook**</a>. For its title cell, call it 

\`\`\`
# Learning *WEBcode.run*
\`\`\`

run the cell with SHIFT + ENTER or the ▶️ button. `
)}

function _4(md){return(
md`**Step 2:**

create a second cell using the﹢icon`
)}

async function _5(FileAttachment,htl){return(
htl.html`<figure>
  <img style="border: solid; border-radius: 10px" src=${await FileAttachment("insertcell.png").url()} />
  <figcaption>💡The new cell button is at the left</figcaption>
</figure>
    `
)}

function _cb2(md){return(
md`**Step 3:**

Import the webcode SDK in the new cell, then run the cell with SHIFT + ENTER or the ▶️ button

~~~js
    import {endpoint, getContext} from '@endpointservices/webcode'
~~~
`
)}

function _cb3(md){return(
md`**Step 3**: Create another cell like before. We will call the *endpoint* method of the *webcode* SDK to create a live HTTP endpoint *instantly* 

~~~js
myEndpoint = endpoint("info", async (request, response) => {  
    response.send("hello world");
})
~~~

*💡 the handler API follows the <a target="_blank" href="http://expressjs.com/en/api.html">Express 4.0</a> API, so express 4.0 examples are often applicable. WEBCode.run's own reference documentation can be found in the docs <a href="https://observablehq.com/@endpointservices/webcode-docs" target="_blank">collection</a>.*

`
)}

function _8(md){return(
md`

When you run the cell with SHIFT + ENTER or the ▶️ button the *endpoint* expression evaluates to the endpoint management UI. As you are new to WEBcode.run, it will be logged out.`
)}

async function _9(FileAttachment,htl){return(
htl.html`<figure>
  <img style="border: solid; border-radius: 10px" src=${await FileAttachment("image@10.png").url()} />
</figure>`
)}

function _10(md){return(
md`💡 WEBcode is the kind of complex service you can build inside Observable programmable notebooks.`
)}

async function _11(FileAttachment,md){return(
md`**Step 4: **

Due to a technical limitation, login does not work against private notebooks. So, before we proceed, you must first **publish** your notebook.

<figure>
  <img style="border: solid; border-radius: 10px" width="400px" src="${await FileAttachment("publish.png").url()}"></img>
  <figcaption>💡Publish button is on the <i>top right</i> of the page</figcaption>
</figure>

You can set your notebook to unlisted.

<figure>
<img style="border: solid; border-radius: 10px"  width="400px" src="${await FileAttachment("image@5.png").url()}"></img>
</figure>`
)}

function _12(md){return(
md`
**Step 5**. To enjoy WEBCode.run's developer experience you need to login to the admin panel.

⚠️ The process is strange because we need observablehq.com servers to show you the owner of the notebook.`
)}

async function _13(FileAttachment,htl){return(
htl.html`<figure>
  <img style="border: solid; border-radius: 10px" src=${await FileAttachment("login.png").url()} />
    <figcaption>💡Login is tricky but you only have to do it once!</figcaption>
</figure>
    `
)}

async function _14(FileAttachment,md){return(
md`Use the <img width="100px" src=${await FileAttachment("image@8.png").url()}></img> button and follow the instructions. 

You will need to comment a code in a cell. *Add comment* button is in the cell burger menu on the left.


<figure>
<img style="border: solid; border-radius: 10px"  width="400px" src="${await FileAttachment("addcomment.png").url()}"></img>
</figure>

*💡 the login code is a public key, it doesn't matter if someone sees it*

After adding the login code in a comment (and clicking comment), click Login. If login is successful, the admin panel will open allowing you to access administrative features.
`
)}

async function _cb4(FileAttachment,md){return(
md`** Step 6: **

Test live coding works! Clicking the URL slug will open the URL in a seperate tab.


<figure>
<img style="border: solid; border-radius: 10px"  width="400px" src="${await FileAttachment("link.png").url()}"></img>
</figure>


💡 When you are logged in with **live coding** enabled, production traffic is routed to your browser session! Public traffic will be served instantly by your own browser using your latest code. 

Try changing the handler and refresh the endpoint tab! Try using *curl* (quote the URL). Notice the results are *instant* and really live on the internet!`
)}

async function _cb8(FileAttachment,md){return(
md`**Step 7:** 

In another cell, render your endpoint to an embedded iframe.

\`\`\`js
<iframe width=\${width} height="300" src=\${myEndpoint.href}>
\`\`\`

You will need to change the cell type to HTML using the cell burger menu

<figure>
<img style="border: solid; border-radius: 10px"  width="400px" src="${await FileAttachment("iframe_html.png").url()}"></img>
</figure>



Because of Observable's dataflow, if you change the HTTP handler, dependent cells will re-evaluate. The iframe is dependant because it references *myHandler* variable. Try a changing what the endpoint returns (make sure you hit SHIFT + ENTER after changes).


💡 Because webcode.run has zero latency deploys, during development your client will track server code changes. You can iteratively develop end-to-end with hot code reload throughout! Learn how to get the most out of livecoding [here](https://observablehq.com/@endpointservices/livecode)

`
)}

function _17(md){return(
md`
## Next steps

**Learn Observable**

Observable notebooks are Javascript with functional reactive dataflow and literate programming. Read more about Observable the programming environment at [observables-not-javascript](https://observablehq.com/@observablehq/observables-not-javascript)

**Learn WEBCode.run**

WEBCode.run provides a serverless runtime to Observable notebooks, allowing notebooks to be end-to-end digital services. You can learn a lot from [livecoding a webserver in a browser](https://observablehq.com/@endpointservices/livecode) which teaches the basics of HTTP and how to get the most out of the livecoding workflow.


If you are interested in building secure services, you might be interested in the [secrets tutorial](https://observablehq.com/@endpointservices/public-api-keys).
`
)}

function _18(md){return(
md`### Supporting libraries

This quickstart is a notebook and requires customization, which is done through other libraries imported below.`
)}

function _19(htl){return(
htl.html`<style>
  code {
    white-space: pre-wrap;
    border: solid;
    background-color: lightyellow;
    border-width: 3px;
    border-radius: 10px;
    padding: 10px;
    display: block;
  }

  .observablehq {
    background: #FFFFFF
  }
  
  .observablehq h1 {
    font-family: "Impact";
  }
</stlye>`
)}

function _20(cb1,cb2,cb3,cb4,cb8,installCopyCode,invalidation){return(
cb1,
cb2,
cb3,
cb4,
cb8,
[...document.querySelectorAll("pre")].forEach((el) =>
  installCopyCode(el, { invalidation })
)
)}

function _23(footer){return(
footer
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["image@8.png", {url: new URL("./files/f20204398e51f5145e21850e35416f220b0d6d1d20bc9b2c8fce35891f53995aebc047e202e6b1ca92c72ef0eb136732286c5d9c9381bf03f436d00d4b24da0d.png", import.meta.url), mimeType: "image/png", toString}],
    ["image@5.png", {url: new URL("./files/0f690b5898c34189acda54529c35d2f72ea8b35b0ac4733cfbf5e376b6963087cb84bc78f0af3b5bc1d17621ad28d378343847a03b0a26d4a1455a5ff4176c89.png", import.meta.url), mimeType: "image/png", toString}],
    ["insertcell.png", {url: new URL("./files/d8504aae3acbfe7476207f9d0cfa16634d25dc14cb69264988c2e3f61ed2484b5dcad72511a76de5a1663513746e72167a9683f87368763ef9bb3788a012dbba.png", import.meta.url), mimeType: "image/png", toString}],
    ["login.png", {url: new URL("./files/0f83719bb703561e977addec4d2a18d6a53d8974251f0bdfade0dae84fabadd70455802dc61c10a03081faaaed7e1bf63d2fa6e675cdc1428f8a2a6d4e87447e.png", import.meta.url), mimeType: "image/png", toString}],
    ["publish.png", {url: new URL("./files/4b5ee6d22024d4a8c7427eeeae7199a54f833c2c497773dcce05f2a34aa3fb325a02deabd09062d91df3523e4df39287b1ced979b272612e5f180abc8214170c.png", import.meta.url), mimeType: "image/png", toString}],
    ["addcomment.png", {url: new URL("./files/9c3f609da93709b86b66e9b5ae1a57c61443114a17b03af3d35931550a31ec9b973863eea2f0fa6e98fdec076f4e88937698d72585aeb53140f1bd430e5e4081.png", import.meta.url), mimeType: "image/png", toString}],
    ["link.png", {url: new URL("./files/e163db9a74c964dfa466900608dc51edfd4f4d451f5932fc57a4547c1e6c38b1e9b6dcc39e676f97d5afcaf0b81f88dbbec732cda5567be2644ea0529c68d85e.png", import.meta.url), mimeType: "image/png", toString}],
    ["image@10.png", {url: new URL("./files/28badcd8fcd2e4e5b1cf7aa17ee9d1c81dd1d74cdf3ef42f8e708b3a31c3c9ad23a22b44cf4b8508553fe7359628b4dac78361c79e7cb02872e5ec057c02d21d.png", import.meta.url), mimeType: "image/png", toString}],
    ["iframe_html.png", {url: new URL("./files/a7042c2b80f18e04c4425147f7a7ec940369c5f8f4056e38dfaeb2ffd23b196b9de396a1b8e91a79dd4a29095553e1202798a6f3fc8cab44ab2311dc6521a43e.png", import.meta.url), mimeType: "image/png", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["html"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer("cb1")).define("cb1", ["md"], _cb1);
  main.variable(observer()).define(["md"], _4);
  main.variable(observer()).define(["FileAttachment","htl"], _5);
  main.variable(observer("cb2")).define("cb2", ["md"], _cb2);
  main.variable(observer("cb3")).define("cb3", ["md"], _cb3);
  main.variable(observer()).define(["md"], _8);
  main.variable(observer()).define(["FileAttachment","htl"], _9);
  main.variable(observer()).define(["md"], _10);
  main.variable(observer()).define(["FileAttachment","md"], _11);
  main.variable(observer()).define(["md"], _12);
  main.variable(observer()).define(["FileAttachment","htl"], _13);
  main.variable(observer()).define(["FileAttachment","md"], _14);
  main.variable(observer("cb4")).define("cb4", ["FileAttachment","md"], _cb4);
  main.variable(observer("cb8")).define("cb8", ["FileAttachment","md"], _cb8);
  main.variable(observer()).define(["md"], _17);
  main.variable(observer()).define(["md"], _18);
  main.variable(observer()).define(["htl"], _19);
  main.variable(observer()).define(["cb1","cb2","cb3","cb4","cb8","installCopyCode","invalidation"], _20);
  const child1 = runtime.module(define1);
  main.import("installCopyCode", child1);
  const child2 = runtime.module(define2);
  main.import("footer", child2);
  main.variable(observer()).define(["footer"], _23);
  return main;
}

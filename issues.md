

The CJS build of Vite's Node API is deprecated. See https://vite.dev/guide/troubleshooting.html#vite-cjs-node-api-deprecated for more details.

  VITE v5.4.20  ready in 2755 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
✘ [ERROR] Could not resolve "@wallet-standard/core"

    node_modules/@aptos-labs/wallet-standard/dist/esm/index.mjs:1:829:
      1 │ ...chunk-4PSZV2RG.mjs";export*from"@wallet-standard/core";export{p as APTOS_CHAINS,r as...
        ╵                                   ~~~~~~~~~~~~~~~~~~~~~~~

  You can mark the path "@wallet-standard/core" as external to exclude it from the bundle, which
  will remove this error and leave the unresolved path in the bundle.

✘ [ERROR] Could not resolve "@wallet-standard/core"

    node_modules/@aptos-labs/wallet-standard/dist/esm/chunk-7OMCNXQ7.mjs:1:27:
      1 │ import{getWallets as o}from"@wallet-standard/core";var n=["aptos:account","aptos:connec...
        ╵                            ~~~~~~~~~~~~~~~~~~~~~~~

  You can mark the path "@wallet-standard/core" as external to exclude it from the bundle, which
  will remove this error and leave the unresolved path in the bundle.

✘ [ERROR] Could not resolve "aptos"

    node_modules/@identity-connect/wallet-api/dist/index.mjs:3:20:
      3 │ import { BCS } from "aptos";
        ╵                     ~~~~~~~

  You can mark the path "aptos" as external to exclude it from the bundle, which will remove this
  error and leave the unresolved path in the bundle.

/Users/macbookair/kanarbsuite/node_modules/vite/node_modules/esbuild/lib/main.js:1472
  let error = new Error(text);
              ^

Error: Build failed with 3 errors:
node_modules/@aptos-labs/wallet-standard/dist/esm/chunk-7OMCNXQ7.mjs:1:27: ERROR: Could not resolve "@wallet-standard/core"
node_modules/@aptos-labs/wallet-standard/dist/esm/index.mjs:1:829: ERROR: Could not resolve "@wallet-standard/core"
node_modules/@identity-connect/wallet-api/dist/index.mjs:3:20: ERROR: Could not resolve "aptos"
    at failureErrorWithLog (/Users/macbookair/kanarbsuite/node_modules/vite/node_modules/esbuild/lib/main.js:1472:15)
    at /Users/macbookair/kanarbsuite/node_modules/vite/node_modules/esbuild/lib/main.js:945:25
    at /Users/macbookair/kanarbsuite/node_modules/vite/node_modules/esbuild/lib/main.js:1353:9
    at process.processTicksAndRejections (node:internal/process/task_queues:95:5) {
  errors: [Getter/Setter],
  warnings: [Getter/Setter]
}

Node.js v20.17.0

chunk-XQLYTHWV.js?v=d220a25e:14032 The above error occurred in the <div> component:

    at div
    at http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:217:13
    at http://localhost:5173/node_modules/.vite/deps/@radix-ui_react-toast.js?v=a0658c5c:555:13
    at _c1 (http://localhost:5173/frontend/components/ui/toast.tsx:153:12)
    at div
    at li
    at http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:217:13
    at http://localhost:5173/node_modules/.vite/deps/chunk-YV4IRIDX.js?v=d220a25e:79:13
    at http://localhost:5173/node_modules/.vite/deps/chunk-YV4IRIDX.js?v=d220a25e:56:13
    at http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:217:13
    at http://localhost:5173/node_modules/.vite/deps/chunk-3RYZ7JCI.js?v=d220a25e:69:7
    at http://localhost:5173/node_modules/.vite/deps/chunk-YV4IRIDX.js?v=d220a25e:79:13
    at http://localhost:5173/node_modules/.vite/deps/chunk-YV4IRIDX.js?v=d220a25e:56:13
    at http://localhost:5173/node_modules/.vite/deps/chunk-UQSCFLN2.js?v=d220a25e:53:15
    at Provider (http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:56:15)
    at http://localhost:5173/node_modules/.vite/deps/@radix-ui_react-toast.js?v=a0658c5c:351:7
    at Presence (http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:241:11)
    at http://localhost:5173/node_modules/.vite/deps/@radix-ui_react-toast.js?v=a0658c5c:298:13
    at _c3 (http://localhost:5173/frontend/components/ui/toast.tsx:60:41)
    at Provider (http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:56:15)
    at Provider (http://localhost:5173/node_modules/.vite/deps/chunk-GVBXIGPD.js?v=d220a25e:56:15)
    at CollectionProvider (http://localhost:5173/node_modules/.vite/deps/chunk-UQSCFLN2.js?v=d220a25e:31:13)
    at ToastProvider (http://localhost:5173/node_modules/.vite/deps/@radix-ui_react-toast.js?v=a0658c5c:79:5)
    at Toaster (http://localhost:5173/frontend/components/ui/toaster.tsx:29:22)
    at QueryClientProvider (http://localhost:5173/node_modules/.vite/deps/@tanstack_react-query.js?v=3c5c9ba2:3081:3)
    at AptosWalletAdapterProvider (http://localhost:5173/node_modules/.vite/deps/chunk-LETHQ3SD.js?v=d220a25e:18588:3)
    at WalletProvider (http://localhost:5173/frontend/components/WalletProvider.tsx:21:34)

Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.
chunk-XQLYTHWV.js?v=d220a25e:9934 Uncaught Error: Objects are not valid as a React child (found: [object Error]). If you meant to render a collection of children, use an array instead.
    at throwOnInvalidObjectType (chunk-XQLYTHWV.js?v=d220a25e:9934:17)
    at reconcileChildFibers2 (chunk-XQLYTHWV.js?v=d220a25e:10564:15)
    at reconcileChildren (chunk-XQLYTHWV.js?v=d220a25e:14290:37)
    at updateHostComponent (chunk-XQLYTHWV.js?v=d220a25e:14807:11)
    at beginWork (chunk-XQLYTHWV.js?v=d220a25e:15935:22)
    at beginWork$1 (chunk-XQLYTHWV.js?v=d220a25e:19753:22)
    at performUnitOfWork (chunk-XQLYTHWV.js?v=d220a25e:19198:20)
    at workLoopSync (chunk-XQLYTHWV.js?v=d220a25e:19137:13)
    at renderRootSync (chunk-XQLYTHWV.js?v=d220a25e:19116:15)
    at recoverFromConcurrentError (chunk-XQLYTHWV.js?v=d220a25e:18736:28)
﻿
No .env in the project folder frontend but in the main root which causes errors
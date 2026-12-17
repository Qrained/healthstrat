# Personal deployment
Only publish demo/site from the demo-personal branch. Pages root: demo. Output: site. No build command. Disable preview builds from other branches. This static page uses fictional content and no external assets. It does not connect to the CMS yet.

Keep this branch separate from main. Never deploy the legacy root build or seed scripts. The CMS configuration targets personal bindings only. Before enabling a CMS deployment, check the actual Pages URL, inspect migrations for legacy content, confirm the Worker fits the Free plan, provision a new PAYLOAD_SECRET and protect first-admin setup. Keep R2 private. No production credentials or hooks should be reused.

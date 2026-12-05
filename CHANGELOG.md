# Changelog

## [0.15.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.14.1-beta.10...v0.15.0-beta.10) (2026-12-05)


### Features

* **api:** identify ZeroBudget in the health check ([#162](https://github.com/scevola44/ZeroBudget/issues/162)) ([478e962](https://github.com/scevola44/ZeroBudget/commit/478e9629c6aef1a2d5279f2b4253f068c2f1e491))
* select a whole day of transactions by tapping its header ([#165](https://github.com/scevola44/ZeroBudget/issues/165)) ([835d944](https://github.com/scevola44/ZeroBudget/commit/835d94422292a046a4feabb204eb1bd03739d606))

## [0.14.1-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.14.0-beta.10...v0.14.1-beta.10) (2026-10-01)


### Bug Fixes

* let the category picker search find "Transfer" options ([#159](https://github.com/scevola44/ZeroBudget/issues/159)) ([2ffc230](https://github.com/scevola44/ZeroBudget/commit/2ffc2305934955809277f3bbc515cb3dbccb330c))

## [0.14.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.13.1-beta.10...v0.14.0-beta.10) (2026-10-01)


### Features

* add selectable data reset (transactions, assignments) ([#156](https://github.com/scevola44/ZeroBudget/issues/156)) ([59f7c40](https://github.com/scevola44/ZeroBudget/commit/59f7c40f0879526b77d065d13120c92181e7af9e))
* **auth:** add rotating refresh tokens ([#158](https://github.com/scevola44/ZeroBudget/issues/158)) ([1a741f7](https://github.com/scevola44/ZeroBudget/commit/1a741f73c9a8130558111609527669f88794adf3))

## [0.13.1-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.13.0-beta.10...v0.13.1-beta.10) (2026-09-29)


### Bug Fixes

* **transfers:** stop bank-imported legs drifting from the bank ([#154](https://github.com/scevola44/ZeroBudget/issues/154)) ([041b1ca](https://github.com/scevola44/ZeroBudget/commit/041b1caa78246c111add60526858dd1f9f199e9f))

## [0.13.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.12.0-beta.10...v0.13.0-beta.10) (2026-09-28)


### Features

* suggest categories from payee history on import and bank sync ([#153](https://github.com/scevola44/ZeroBudget/issues/153)) ([210d8ce](https://github.com/scevola44/ZeroBudget/commit/210d8ce3472d780e55c279603e2737886ac0a18e))
* **transactions:** add a cleared flag to distinguish reviewed transactions ([#151](https://github.com/scevola44/ZeroBudget/issues/151)) ([d42fc9f](https://github.com/scevola44/ZeroBudget/commit/d42fc9fdd0661cec855e13a9c7852cea222804ae))

## [0.12.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.11.1-beta.10...v0.12.0-beta.10) (2026-08-16)


### Features

* **budget:** add per-scope overspent-categories pill and cover-overspending flow ([#149](https://github.com/scevola44/ZeroBudget/issues/149)) ([32170e7](https://github.com/scevola44/ZeroBudget/commit/32170e70fcab4dd469edb74c5d88e47041ebcee7))

## [0.11.1-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.11.0-beta.10...v0.11.1-beta.10) (2026-08-14)


### Bug Fixes

* exclude Ready to Assign transactions from the Unassigned filter ([#146](https://github.com/scevola44/ZeroBudget/issues/146)) ([0c02cda](https://github.com/scevola44/ZeroBudget/commit/0c02cdaaf9ba5b93872b008c138387bc73384b32))

## [0.11.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.10.0-beta.10...v0.11.0-beta.10) (2026-08-14)


### Features

* **transactions:** persist transfer-match candidates instead of recomputing on every call ([#144](https://github.com/scevola44/ZeroBudget/issues/144)) ([db51d4b](https://github.com/scevola44/ZeroBudget/commit/db51d4bd35fb99b038e88dce66d25e7041e4f338))


### Bug Fixes

* don't miss transfer suggestions whose legs straddle the queried date range ([#142](https://github.com/scevola44/ZeroBudget/issues/142)) ([00aa16d](https://github.com/scevola44/ZeroBudget/commit/00aa16d3e8683282864cebac8fa9f4d5d8ea3cfb))
* exclude transfer legs from the Unassigned transactions filter ([#145](https://github.com/scevola44/ZeroBudget/issues/145)) ([ad0ee7c](https://github.com/scevola44/ZeroBudget/commit/ad0ee7cfacd168420231f0877f1c03cd3b9cf664))

## [0.10.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.9.0-beta.10...v0.10.0-beta.10) (2026-08-14)


### Features

* per-scope Fund goals auto-assign with preview ([#140](https://github.com/scevola44/ZeroBudget/issues/140)) ([269ac96](https://github.com/scevola44/ZeroBudget/commit/269ac96fcf26829bffd6ed2217f19146c15fb925))

## [0.9.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.8.0-beta.10...v0.9.0-beta.10) (2026-08-14)


### Features

* payees, split transactions, and transactions-page search/pagination ([#137](https://github.com/scevola44/ZeroBudget/issues/137)) ([35b0062](https://github.com/scevola44/ZeroBudget/commit/35b0062c10628733854dd56cd2dbf22e7f288d10))


### Bug Fixes

* Claude/phase 2 roadmap planning j2qa5y ([#139](https://github.com/scevola44/ZeroBudget/issues/139)) ([e4dc49f](https://github.com/scevola44/ZeroBudget/commit/e4dc49f3d7b1895ad652865bc915505a41bed4db))

## [0.8.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.7.0-beta.10...v0.8.0-beta.10) (2026-08-13)


### ⚠ BREAKING CHANGES

* `scope` is replaced by `scope_id` on every account, category-group and bank-connection payload, and the budget and insights responses now return per-scope lists instead of fixed personal/shared fields.

### Features

* dynamic scope management jvf37i ([#135](https://github.com/scevola44/ZeroBudget/issues/135)) ([1dab4db](https://github.com/scevola44/ZeroBudget/commit/1dab4db6a16f326ee83294c0ef607de10ff06278))

## [0.7.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.6.2-beta.10...v0.7.0-beta.10) (2026-08-13)


### Features

* allow moving a category between groups ([#133](https://github.com/scevola44/ZeroBudget/issues/133)) ([b9d6752](https://github.com/scevola44/ZeroBudget/commit/b9d6752206df751f256ad06c7c12e3eb239c4754))

## [0.6.2-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.6.1-beta.10...v0.6.2-beta.10) (2026-08-13)


### Bug Fixes

* attach setNodeRef to sortable category rows so drag actually moves ([#131](https://github.com/scevola44/ZeroBudget/issues/131)) ([5727a41](https://github.com/scevola44/ZeroBudget/commit/5727a416e254ef71a6b4a3a5a36e9615aa989020))

## [0.6.1-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.6.0-beta.10...v0.6.1-beta.10) (2026-08-13)


### Bug Fixes

* move Today button below month selector on mobile ([#129](https://github.com/scevola44/ZeroBudget/issues/129)) ([d5f8f9b](https://github.com/scevola44/ZeroBudget/commit/d5f8f9b766da975b3f52bb96117fe8a3fa36b441))

## [0.6.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.5.1-beta.10...v0.6.0-beta.10) (2026-08-13)


### Features

* add Today button to Budget page month navigator ([#126](https://github.com/scevola44/ZeroBudget/issues/126)) ([a57c3e7](https://github.com/scevola44/ZeroBudget/commit/a57c3e7fb0ec5ca24d62779a12be2dc4cd67d2b9))
* redesign mobile Transactions page with tappable cards and quick add ([#125](https://github.com/scevola44/ZeroBudget/issues/125)) ([c74f257](https://github.com/scevola44/ZeroBudget/commit/c74f257660088f77a16b2f529d1a77cea21ebe59))
* show grouped, color-coded remaining budget in the category picker ([#127](https://github.com/scevola44/ZeroBudget/issues/127)) ([fa0aad6](https://github.com/scevola44/ZeroBudget/commit/fa0aad6a14896d22195c3c1fa1082142f38f875f))


### Bug Fixes

* stop iOS date picker from auto-opening in edit transaction modal ([#123](https://github.com/scevola44/ZeroBudget/issues/123)) ([2305276](https://github.com/scevola44/ZeroBudget/commit/23052760532f6f9a66ff176493b0c341da7cb9c0))

## [0.5.1-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.5.0-beta.10...v0.5.1-beta.10) (2026-08-13)


### Bug Fixes

* move Ready to Assign when a transfer crosses the on-budget boundary ([#121](https://github.com/scevola44/ZeroBudget/issues/121)) ([c4e1090](https://github.com/scevola44/ZeroBudget/commit/c4e1090d050ff6bc9011a1111c9bcfe1632eeb0b))

## [0.5.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.4.0-beta.10...v0.5.0-beta.10) (2026-08-13)


### Features

* allow deleting transactions from the Transactions page ([#118](https://github.com/scevola44/ZeroBudget/issues/118)) ([ad1cf78](https://github.com/scevola44/ZeroBudget/commit/ad1cf78bacd7eb08db26f69cd172fab3ea2763b1))
* mass-delete transactions with row selection and filtered select-all ([#120](https://github.com/scevola44/ZeroBudget/issues/120)) ([dd85a87](https://github.com/scevola44/ZeroBudget/commit/dd85a87c17a922b749d8327bf0c96e694ed63121))


### Bug Fixes

* reuse existing bank connection/accounts on reconnect, sync month-to-date on first link ([#117](https://github.com/scevola44/ZeroBudget/issues/117)) ([b47d841](https://github.com/scevola44/ZeroBudget/commit/b47d8419bf556dffcc26bb27758e4f37f4cd495b))

## [0.4.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.3.0-beta.10...v0.4.0-beta.10) (2026-08-12)


### Features

* set default category filter to Unassigned in Transactions page ([#114](https://github.com/scevola44/ZeroBudget/issues/114)) ([8189f89](https://github.com/scevola44/ZeroBudget/commit/8189f89c46ae665d992fb3b40d4bf5a06d4accd2))


### Bug Fixes

* never count unassigned outgoing money as an Insights expense ([#116](https://github.com/scevola44/ZeroBudget/issues/116)) ([792f7b1](https://github.com/scevola44/ZeroBudget/commit/792f7b18cfdf1c00654fb2d0ad04c558f9facb91))

## [0.3.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.2.0-beta.10...v0.3.0-beta.10) (2026-08-12)


### Features

* add unassigned-transactions notification island ([#111](https://github.com/scevola44/ZeroBudget/issues/111)) ([ecec92d](https://github.com/scevola44/ZeroBudget/commit/ecec92d759383015b8c8a1114ff54f5430ff4ee9))

## [0.2.0-beta.10](https://github.com/scevola44/ZeroBudget/compare/v0.1.1-beta.10...v0.2.0-beta.10) (2026-08-12)


### Features

* add a manual Ready to Assign flag for transactions ([#101](https://github.com/scevola44/ZeroBudget/issues/101)) ([05dce0f](https://github.com/scevola44/ZeroBudget/commit/05dce0fca8770d7707bf98f55ea49fbd3c41d9fb))
* detect and manually mark transfers to unsynced accounts ([#99](https://github.com/scevola44/ZeroBudget/issues/99)) ([37abb79](https://github.com/scevola44/ZeroBudget/commit/37abb79130efe9719f9c1afe043f985bd3dbc59a))


### Bug Fixes

* exclude linked transfers from the Unassigned category filter ([#100](https://github.com/scevola44/ZeroBudget/issues/100)) ([b217bea](https://github.com/scevola44/ZeroBudget/commit/b217bea8012c39e1cc1e3576e269fa8040eb23ed))
* monthly goal need suggestion ignores in-month spending ([#103](https://github.com/scevola44/ZeroBudget/issues/103)) ([89194a5](https://github.com/scevola44/ZeroBudget/commit/89194a5df7ab0563d06ef712a87632e4b73c1d9f))
* register root package in release-please-config.json ([#107](https://github.com/scevola44/ZeroBudget/issues/107)) ([1004cb4](https://github.com/scevola44/ZeroBudget/commit/1004cb452c79b78849522df5a61b052b352e7b9e))

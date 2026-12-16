# ImmersionKitConnect package

This fork preserves the upstream Kanji Map application and builds it as a fully
self-contained static site for use inside ImmersionKitConnect. The Anki add-on
downloads a versioned ZIP release and opens the local `index.html`; it does
not embed or navigate to the hosted Kanji Map website.

Create a package release by pushing a tag such as `ik-v6.3.1`. The workflow
installs the locked dependencies, runs TypeScript type checking, creates the
Next.js static export, and publishes `kanji-map.zip` as a GitHub release asset.

The ZIP includes the full static export, the MIT license, upstream README, and
a small `ik-kanji-map.json` package descriptor. Third-party code, data, fonts,
and artwork retain their original license terms; see the upstream README
credits and notices.

ImmersionKitConnect renders four local views: Kanji, Radical, Examples, and
Graph. Graph configuration is passed as URL parameters to the local app:
`view=graph`, `graph_style=2d|3d`, and `arrow_particles=0|1`.

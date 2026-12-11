The top of a page: logo, three to five links and one primary button. Sticky by default; links wrap under the logo on a phone.

```jsx
<SiteHeader logoSrc={logo} links={[{ label: "Workshops", href: "#workshops" }, { label: "Mentors", href: "#mentors" }]}>
  <Button size="sm">Reserve a place</Button>
</SiteHeader>
```

Pass the dark horizontal logo. For AI programme pages use `UGO_AI_Logo_clean.png` (transparent), never the version with a white box. With no `logoSrc` it writes U-GO in MD IO.

For a page about the AI programme, the transparent `UGO_AI_Logo_clean.png` may be used here.

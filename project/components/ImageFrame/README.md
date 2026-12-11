Any picture, cropped to a brand shape, with an optional caption. Shows a labelled dashed placeholder when no image is given.

```jsx
<ImageFrame src={img} alt="What the image shows" ratio="4 / 3" caption="Illustrative image" />
<ImageFrame src={img} alt="…" shape="disc" />
<ImageFrame src={portrait} alt="…" shape="silhouette" maskSrc="assets/profiles/p01.png" />
<ImageFrame alt="Speaker photo to be supplied" />
```

Always write `alt`. Images load lazily; add `eager` for the first image on a page. Use the placeholder form for real, named people whose photo has not been supplied: never generate a real person. Caption generated images of people "Illustrative image".
